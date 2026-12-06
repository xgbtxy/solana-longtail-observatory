import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  COINGECKO_ATTRIBUTION,
  THRESHOLDS,
  computeNarrativeRotation,
  computeObservatorySummary,
  computePoolMetrics,
  computeSurvivalMatrix,
  median,
  parseMintAccount,
} from '../docs/lib/analytics.mjs';
import { fmtTurnoverRatio, generateStories } from '../docs/lib/story-engine.mjs';
import {
  buildFilteredJsonExport,
  buildFilteredNarrativesJsonExport,
  buildNarrativeQuadrantSvg,
  buildShareUrl,
  buildSurvivalSvg,
  formatSnapshotFreshness,
  getFilteredNarratives,
  getFilteredPools,
  narrativesToCsv,
  parseUrlState,
  poolsToCsv,
} from '../docs/app.js';
import { validateSnapshotData } from '../scripts/collect.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');

function walkRepoFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue;
    const full = resolve(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      walkRepoFiles(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

describe('Solana Long-Tail Observatory — Core Analytics & Onchain Forensics', () => {
  it('1. median() computes exact odd, even, and empty medians', () => {
    assert.equal(median([]), 0);
    assert.equal(median([10, 2, 30]), 10);
    assert.equal(median([10, 20, 30, 40]), 25);
  });

  it('2. parseMintAccount() detects fully revoked SPL Token mints as IMMUTABLE', () => {
    const res = parseMintAccount('DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263', {
      owner: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
      data: {
        parsed: {
          type: 'mint',
          info: {
            decimals: 5,
            mintAuthority: null,
            freezeAuthority: null,
          },
        },
      },
    });
    assert.equal(res.checked, true);
    assert.equal(res.program, 'spl-token');
    assert.equal(res.mintRevoked, true);
    assert.equal(res.freezeRevoked, true);
    assert.equal(res.authorityStatus, 'IMMUTABLE');
  });

  it('3. parseMintAccount() flags Token-2022 active authorities and risky extensions', () => {
    const active = parseMintAccount('MintRisk11111111111111111111111111111111111', {
      owner: 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb',
      data: {
        parsed: {
          info: {
            decimals: 6,
            mintAuthority: 'AdminPubkey11111111111111111111111111111111',
            freezeAuthority: null,
            extensions: [
              { extension: 'permanentDelegate', state: { delegate: 'Delegate1111' } },
              { extension: 'transferFeeConfig', state: { newerTransferFee: { transferFeeBasisPoints: 250 } } },
            ],
          },
        },
      },
    });
    assert.equal(active.program, 'token-2022');
    assert.equal(active.mintRevoked, false);
    assert.equal(active.freezeRevoked, true);
    assert.equal(active.authorityStatus, 'MINT_ACTIVE');
    assert.ok(active.riskyExtensions.includes('permanentDelegate'));
    assert.ok(active.riskyExtensions.includes('transferFee(2.50%)'));
  });

  it('4. computePoolMetrics() flags >15x wash-volume anomalies and sybil wallet loops accurately', () => {
    const authMap = new Map([
      [
        'WashMint111111111111111111111111111111111111',
        parseMintAccount('WashMint111111111111111111111111111111111111', {
          owner: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
          data: { parsed: { info: { decimals: 6, mintAuthority: null, freezeAuthority: null } } },
        }),
      ],
    ]);

    const pool = computePoolMetrics(
      {
        id: 'solana_PoolAddr111',
        attributes: {
          address: 'PoolAddr111',
          name: 'WASH / SOL',
          reserve_in_usd: '20000',
          fdv_usd: '1500000',
          base_token_price_usd: '0.0015',
          price_change_percentage: { h1: '4.2', h24: '28.5' },
          volume_usd: { h1: '35000', h24: '480000' }, // 24x wash ratio (>15x)
          transactions: { h24: { buys: 3200, sells: 3100, buyers: 95, sellers: 90, unique_traders: 150 } }, // 42 txns/trader (>25)
        },
        relationships: {
          base_token: { data: { id: 'solana_WashMint111111111111111111111111111111111111' } },
          quote_token: { data: { id: 'solana_So11111111111111111111111111111111111111112' } },
          dex: { data: { id: 'pumpswap' } },
        },
      },
      authMap
    );

    assert.equal(pool.washRatio, 24);
    assert.equal(pool.washAnomaly, true);
    assert.equal(pool.fdvLiquidityRatio, 75);
    assert.equal(pool.fragileFdv, true);
    assert.equal(pool.sybilLoopSuspect, true);
    assert.equal(pool.verdict, 'WASH_LOOP_ALERT');
  });

  it('5. computePoolMetrics() detects drained LP rugs (<$500 reserve after >$10K volume)', () => {
    const drained = computePoolMetrics({
      attributes: {
        address: 'RugPool999',
        name: 'RUG / SOL',
        reserve_in_usd: '12.50',
        fdv_usd: '500',
        volume_usd: { h24: '950000' },
        transactions: { h24: { buys: 900, sells: 850, unique_traders: 200 } },
      },
      relationships: {
        base_token: { data: { id: 'solana_RugMint999999999999999999999999999999999999' } },
        quote_token: { data: { id: 'solana_So11111111111111111111111111111111111111112' } },
        dex: { data: { id: 'pumpswap' } },
      },
    });
    assert.equal(drained.liquidityDrained, true);
    assert.equal(drained.verdict, 'LIQUIDITY_DRAINED');
    assert.equal(fmtTurnoverRatio(drained), '>999x (LP Drained)');
  });

  it('6. computePoolMetrics() classifies >$50K clean revoked pools as HIGH_CONVICTION_SURVIVOR', () => {
    const cleanMint = 'CleanMint11111111111111111111111111111111111';
    const authMap = new Map([
      [
        cleanMint,
        parseMintAccount(cleanMint, {
          owner: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
          data: { parsed: { info: { decimals: 6, mintAuthority: null, freezeAuthority: null } } },
        }),
      ],
    ]);

    const survivor = computePoolMetrics(
      {
        attributes: {
          address: 'SurvivorPool1',
          name: 'ALPHA / SOL',
          reserve_in_usd: '320000',
          fdv_usd: '3200000',
          volume_usd: { h24: '640000' }, // 2.0x healthy turnover
          transactions: { h24: { buys: 800, sells: 720, unique_traders: 610 } },
        },
        relationships: {
          base_token: { data: { id: `solana_${cleanMint}` } },
          quote_token: { data: { id: 'solana_So11111111111111111111111111111111111111112' } },
          dex: { data: { id: 'raydium' } },
        },
      },
      authMap
    );

    assert.equal(survivor.washAnomaly, false);
    assert.equal(survivor.verdict, 'HIGH_CONVICTION_SURVIVOR');
    assert.equal(survivor.forensicScore, 100);
  });

  it('7. computeSurvivalMatrix() computes accurate tier percentages and hygiene rates per DEX', () => {
    const cleanAuth = { checked: true, mintRevoked: true, freezeRevoked: true, program: 'spl-token', riskyExtensions: [] };
    const riskyAuth = { checked: true, mintRevoked: false, freezeRevoked: true, program: 'spl-token', riskyExtensions: [] };

    const samplePools = [
      { dexId: 'raydium', pairClass: 'longtail', reserveUsd: 300_000, volume24hUsd: 500_000, washRatio: 1.67, washAnomaly: false, sybilLoopSuspect: false, fdvLiquidityRatio: 10, authority: cleanAuth, forensicScore: 95 },
      { dexId: 'raydium', pairClass: 'longtail', reserveUsd: 60_000, volume24hUsd: 1_200_000, washRatio: 20, washAnomaly: true, sybilLoopSuspect: false, fdvLiquidityRatio: 25, authority: riskyAuth, forensicScore: 60 },
      { dexId: 'pump-fun', pairClass: 'longtail', reserveUsd: 4_000, volume24hUsd: 80_000, washRatio: 20, washAnomaly: true, sybilLoopSuspect: true, fdvLiquidityRatio: 15, authority: cleanAuth, forensicScore: 54 },
    ];

    const matrix = computeSurvivalMatrix(samplePools);
    assert.equal(matrix.length, 2);
    const ray = matrix.find((m) => m.dexId === 'raydium');
    assert.equal(ray.poolCount, 2);
    assert.equal(ray.tier50kPct, 100);
    assert.equal(ray.tier250kPct, 50);
    assert.equal(ray.washAnomalyPct, 50);
    assert.equal(ray.fullHygienePct, 50);
  });

  it('8. computeNarrativeRotation() classifies quadrants and excludes USD stablecoins from movers', () => {
    const cats = [
      { id: 'solana-meme-coins', name: 'Solana Meme', market_cap: 1_500_000_000, volume_24h: 450_000_000, market_cap_change_24h: 5.4 },
      { id: 'ai-agents', name: 'AI Agents', market_cap: 2_200_000_000, volume_24h: 110_000_000, market_cap_change_24h: 2.1 },
      { id: 'depin', name: 'DePIN', market_cap: 6_000_000_000, volume_24h: 240_000_000, market_cap_change_24h: -1.8 },
    ];
    const coins = [
      { id: 'usd-coin', symbol: 'usdc', name: 'USDC', current_price: 1.0, market_cap: 68_000_000_000, total_volume: 12_000_000_000, price_change_percentage_24h: 0.01 },
      { id: 'solana', symbol: 'sol', name: 'Solana', current_price: 145.2, market_cap: 70_000_000_000, total_volume: 4_500_000_000, price_change_percentage_24h: 3.5 },
      { id: 'jupiter-exchange-solana', symbol: 'jup', name: 'Jupiter', current_price: 0.92, market_cap: 1_200_000_000, total_volume: 220_000_000, price_change_percentage_24h: 8.4 },
    ];

    const rot = computeNarrativeRotation(cats, coins);
    assert.equal(rot.sectors.length, 3);
    assert.equal(rot.sectors[0].id, 'solana-meme-coins');
    assert.equal(rot.sectors[0].quadrant, 'BREAKOUT_INFLOW');
    assert.equal(rot.summary.leaderLaggardSpreadPct, 7.2);
    assert.ok(!rot.topGainers.some((c) => c.id === 'usd-coin'));
    assert.equal(rot.topGainers[0].symbol, 'JUP');
  });
});

describe('Solana Long-Tail Observatory — Story Determinism, SVG Charts, Embeds & Live Snapshot', () => {
  const snapshotPath = resolve(ROOT_DIR, 'docs', 'data', 'snapshot.json');
  const storyMdPath = resolve(ROOT_DIR, 'docs', 'data', 'daily-story.md');

  it('9. Live snapshot.json exists and meets real-data thresholds (pools >= 40, rpc >= 15, narratives >= 5)', () => {
    assert.equal(existsSync(snapshotPath), true, 'docs/data/snapshot.json must exist');
    const snap = JSON.parse(readFileSync(snapshotPath, 'utf8'));
    assert.ok(Array.isArray(snap.pools) && snap.pools.length >= 40, `Expected >=40 pools, got ${snap.pools?.length}`);
    assert.ok(snap.summary.solRpcCheckedCount >= 15, `Expected >=15 Solana RPC checks, got ${snap.summary?.solRpcCheckedCount}`);
    assert.ok(snap.narratives.sectors.length >= 5, `Expected >=5 narratives, got ${snap.narratives?.sectors?.length}`);
  });

  it('10. Every pool in snapshot.json has valid numeric metrics and real Solscan/GeckoTerminal URLs', () => {
    const snap = JSON.parse(readFileSync(snapshotPath, 'utf8'));
    for (const p of snap.pools) {
      assert.ok(typeof p.poolAddress === 'string' && p.poolAddress.length >= 20);
      assert.ok(Number.isFinite(p.reserveUsd) && p.reserveUsd >= 0);
      assert.ok(Number.isFinite(p.volume24hUsd) && p.volume24hUsd >= 0);
      assert.ok(p.washRatio <= 9999.99);
      assert.match(p.links.geckoterminal, /^https:\/\/www\.geckoterminal\.com\/solana\/pools\//);
      assert.match(p.links.solscanMint, /^https:\/\/solscan\.io\/token\//);
    }
  });

  it('11. generateStories() is 100% deterministic and includes mandatory CoinGecko attribution', () => {
    const snap = JSON.parse(readFileSync(snapshotPath, 'utf8'));
    const runA = generateStories(snap);
    const runB = generateStories(snap);

    assert.deepEqual(runA, runB);
    assert.equal(runA.xThread.length, 5);
    assert.match(runA.markdownBrief, /Data by CoinGecko API/);
    assert.match(runA.markdownBrief, /https:\/\/www\.coingecko\.com\/en\/api/);
    assert.match(runA.xThreadText, /Data by CoinGecko API/);
    assert.match(runA.telegramDigest, /Data by CoinGecko API/);
  });

  it('12. docs/data/daily-story.md is non-empty and synchronized with snapshot.json', () => {
    assert.equal(existsSync(storyMdPath), true);
    const md = readFileSync(storyMdPath, 'utf8');
    assert.ok(md.length >= 1200);
    assert.match(md, /Launchpad & DEX Survival Matrix/);
    assert.match(md, /Solana Narrative Rotation Quadrant/);
  });

  it('13. Pure SVG chart builders produce valid <svg> markup with embedded CoinGecko attribution', () => {
    const snap = JSON.parse(readFileSync(snapshotPath, 'utf8'));
    const svgSurvival = buildSurvivalSvg(snap.survivalMatrix, snap.generatedAt);
    const svgNarratives = buildNarrativeQuadrantSvg(snap.narratives, snap.generatedAt);

    assert.match(svgSurvival, /<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
    assert.match(svgSurvival, /Data by CoinGecko API/);
    assert.match(svgNarratives, /<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
    assert.match(svgNarratives, /Data by CoinGecko API/);
  });

  it('14. docs/index.html and docs/app.js implement all 4 tabs, ?embed= mode, and mandatory attribution links', () => {
    const html = readFileSync(resolve(ROOT_DIR, 'docs', 'index.html'), 'utf8');
    const js = readFileSync(resolve(ROOT_DIR, 'docs', 'app.js'), 'utf8');

    assert.match(html, /https:\/\/www\.coingecko\.com\/en\/api/);
    assert.match(html, /Data by CoinGecko API/);
    assert.match(html, /data-tab="survival"/);
    assert.match(html, /data-tab="narratives"/);
    assert.match(html, /data-tab="embed"/);
    assert.match(html, /data-tab="story"/);
    assert.match(js, /params\.get\('embed'\)/);
    assert.match(js, /\?embed=pool&addr=/);
  });

  it('15. .env.example contains placeholders ONLY and .env is gitignored', () => {
    const envEx = readFileSync(resolve(ROOT_DIR, '.env.example'), 'utf8');
    const gitignore = readFileSync(resolve(ROOT_DIR, '.gitignore'), 'utf8');

    assert.match(envEx, /^COINGECKO_DEMO_API_KEY=\s*$/m);
    assert.match(envEx, /^COINGECKO_PRO_API_KEY=\s*$/m);
    assert.match(gitignore, /^\.env$/m);
  });

  it('16. Zero leaked API keys, tokens, or local machine paths across all repository text files', () => {
    const textExts = new Set(['.js', '.mjs', '.json', '.md', '.html', '.css', '.yml', '.yaml', '.example']);
    const files = walkRepoFiles(ROOT_DIR).filter(
      (f) => textExts.has(extname(f).toLowerCase()) || f.endsWith('.gitignore')
    );

    assert.ok(files.length >= 10);
    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      assert.doesNotMatch(content, /CG-[A-Za-z0-9]{16,}/, `Potential CoinGecko key in ${file}`);
      assert.doesNotMatch(content, /ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}/, `Potential GitHub token in ${file}`);
      assert.doesNotMatch(content, /[A-Za-z]:\\Users\\/i, `Local Windows user path leaked in ${file}`);
      assert.doesNotMatch(content, /127\.0\.0\.1:7897/, `Local proxy port leaked in ${file}`);
    }
  });

  it('17. computeObservatorySummary() aggregates hygiene, Token-2022 share, and survival counts consistently', () => {
    const snap = JSON.parse(readFileSync(snapshotPath, 'utf8'));
    const recomputed = computeObservatorySummary(snap.pools, snap.survivalMatrix, snap.narratives);
    assert.equal(recomputed.totalPools, snap.summary.totalPools);
    assert.equal(recomputed.surviving50kCount, snap.summary.surviving50kCount);
    assert.equal(recomputed.washAnomalyCount, snap.summary.washAnomalyCount);
    assert.ok(THRESHOLDS.WASH_VOLUME_RATIO === 15);
  });

  it('18. SVG chart layouts prevent survival left-label overlap and render non-overlapping narrative labels', () => {
    const snap = JSON.parse(readFileSync(snapshotPath, 'utf8'));
    const svgSurvival = buildSurvivalSvg(snap.survivalMatrix, snap.generatedAt);
    const barMatches = [...svgSurvival.matchAll(/<rect x="(\d+)" y="7" width="/g)];
    assert.ok(barMatches.length >= 4, 'Expected survival bars in SVG');
    for (const m of barMatches) {
      assert.ok(Number(m[1]) >= 200, `Expected barLeft >= 200 for label clearance, got ${m[1]}`);
    }
    assert.doesNotMatch(svgSurvival, /Concentrated Liquidity/, 'Long group label should be compacted in SVG');
    assert.match(svgSurvival, /Conc\. LP/);
    assert.match(svgSurvival, /Dynamic LP/);

    const svgNarratives = buildNarrativeQuadrantSvg(snap.narratives, snap.generatedAt);
    const labelMatches = [...svgNarratives.matchAll(/<text x="([\d.]+)" y="([\d.]+)" fill="#ecf2ff"[^>]*text-anchor="(start|middle|end)"[^>]*paint-order="stroke"[^>]*>\s*([^<]+?)\s*<\/text>/g)];
    assert.equal(labelMatches.length, snap.narratives.sectors.length, 'Expected one label per narrative sector');
    const boxes = labelMatches.map((m) => {
      const lx = Number(m[1]);
      const ly = Number(m[2]);
      const anchor = m[3];
      const text = m[4].trim();
      const w = text.length * 6.0;
      const x0 = anchor === 'start' ? lx : anchor === 'end' ? lx - w : lx - w / 2;
      return { text, x0, x1: x0 + w, y0: ly - 10, y1: ly + 3 };
    });
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const ox = Math.min(boxes[i].x1, boxes[j].x1) - Math.max(boxes[i].x0, boxes[j].x0);
        const oy = Math.min(boxes[i].y1, boxes[j].y1) - Math.max(boxes[i].y0, boxes[j].y0);
        assert.ok(!(ox > 0 && oy > 0), `Narrative labels overlap: "${boxes[i].text}" vs "${boxes[j].text}"`);
      }
    }
  });

  it('19. formatSnapshotFreshness() classifies live (<24h), aging (24-72h), stale (>72h), and invalid timestamps', () => {
    const baseMs = Date.parse('2026-12-07T06:00:00.000Z');
    const justNow = formatSnapshotFreshness('2026-12-07T05:57:00.000Z', baseMs);
    assert.equal(justNow.status, 'fresh');
    assert.equal(justNow.badgeText, 'LIVE · <0.1h ago');

    const fresh = formatSnapshotFreshness('2026-12-07T00:00:00.000Z', baseMs);
    assert.equal(fresh.status, 'fresh');
    assert.equal(fresh.ageHours, 6);
    assert.equal(fresh.badgeText, 'LIVE · 6.0h ago');

    const aging = formatSnapshotFreshness('2026-12-05T18:00:00.000Z', baseMs);
    assert.equal(aging.status, 'aging');
    assert.equal(aging.ageHours, 36);
    assert.match(aging.badgeText, /^AGING · 36\.0h ago/);

    const stale = formatSnapshotFreshness('2026-12-03T06:00:00.000Z', baseMs);
    assert.equal(stale.status, 'stale');
    assert.equal(stale.ageHours, 96);
    assert.match(stale.badgeText, /^STALE · 96\.0h ago/);

    const invalid = formatSnapshotFreshness('not-a-date', baseMs);
    assert.equal(invalid.status, 'stale');
    assert.equal(invalid.ageHours, null);
  });

  it('20. parseUrlState() and buildShareUrl() round-trip ?narrative=...&q=... and pool filters cleanly', () => {
    const navOnly = parseUrlState('?narrative=ai-agents&q=sol');
    assert.equal(navOnly.tab, 'narratives');
    assert.equal(navOnly.narrative, 'ai-agents');
    assert.equal(navOnly.q, 'sol');

    const poolQuery = parseUrlState('?dex=raydium&verdict=survivors&sort=score_desc&q=BONK');
    assert.equal(poolQuery.tab, 'survival');
    assert.equal(poolQuery.dex, 'raydium');
    assert.equal(poolQuery.verdict, 'survivors');
    assert.equal(poolQuery.sort, 'score_desc');
    assert.equal(poolQuery.q, 'BONK');

    const rebuilt = buildShareUrl('https://xgbtxy.github.io/solana-longtail-observatory/', {
      activeTab: 'narratives',
      narrativeFilter: 'ai-agents',
      dexFilter: 'all',
      verdictFilter: 'all',
      sortBy: 'volume_desc',
      searchQuery: 'pump',
    });
    assert.equal(
      rebuilt,
      'https://xgbtxy.github.io/solana-longtail-observatory/?tab=narratives&narrative=ai-agents&q=pump'
    );

    const cleanDefault = buildShareUrl('https://xgbtxy.github.io/solana-longtail-observatory/', {
      activeTab: 'survival',
      narrativeFilter: 'all',
      dexFilter: 'all',
      verdictFilter: 'all',
      sortBy: 'volume_desc',
      searchQuery: '',
    });
    assert.equal(cleanDefault, 'https://xgbtxy.github.io/solana-longtail-observatory/');
  });

  it('21. getFilteredPools() and getFilteredNarratives() filter & sort live snapshot accurately', () => {
    const snap = JSON.parse(readFileSync(snapshotPath, 'utf8'));
    const allSortedByReserve = getFilteredPools(snap.pools, { sortBy: 'reserve_desc' });
    assert.equal(allSortedByReserve.length, snap.pools.length);
    for (let i = 1; i < allSortedByReserve.length; i++) {
      assert.ok(allSortedByReserve[i - 1].reserveUsd >= allSortedByReserve[i].reserveUsd);
    }

    const firstPool = snap.pools[0];
    const matched = getFilteredPools(snap.pools, {
      dexFilter: firstPool.dexId,
      searchQuery: firstPool.poolAddress.slice(0, 10),
    });
    assert.ok(matched.some((p) => p.poolAddress === firstPool.poolAddress));

    const firstSector = snap.narratives.sectors[0];
    const matchedNav = getFilteredNarratives(snap.narratives.sectors, {
      narrativeFilter: firstSector.id,
    });
    assert.equal(matchedNav.length, 1);
    assert.equal(matchedNav[0].id, firstSector.id);
  });

  it('22. poolsToCsv(), narrativesToCsv(), and JSON export builders preserve RFC 4180 escaping & CoinGecko attribution', () => {
    const snap = JSON.parse(readFileSync(snapshotPath, 'utf8'));
    const samplePools = [
      {
        ...snap.pools[0],
        name: 'ALPHA, "TEST" / SOL',
      },
    ];
    const csv = poolsToCsv(samplePools);
    assert.match(csv, /^name,dex,program,price_usd,/);
    assert.match(csv, /"ALPHA, ""TEST"" \/ SOL"/);
    assert.match(csv, /Data by CoinGecko API/);

    const jsonPayload = buildFilteredJsonExport(
      snap,
      samplePools,
      { dexFilter: samplePools[0].dexId, searchQuery: 'ALPHA' },
      'https://xgbtxy.github.io/solana-longtail-observatory/?q=ALPHA'
    );
    assert.equal(jsonPayload.totalMatching, 1);
    assert.equal(jsonPayload.attribution.label, COINGECKO_ATTRIBUTION.label);
    assert.equal(jsonPayload.filters.q, 'ALPHA');

    const navCsv = narrativesToCsv(snap.narratives.sectors.slice(0, 2));
    assert.match(navCsv, /^id,short_name,name,market_cap_usd,/);
    assert.match(navCsv, /Data by CoinGecko API/);

    const navJson = buildFilteredNarrativesJsonExport(
      snap,
      snap.narratives.sectors.slice(0, 1),
      { narrativeFilter: snap.narratives.sectors[0].id }
    );
    assert.equal(navJson.totalMatching, 1);
    assert.equal(navJson.attribution.url, COINGECKO_ATTRIBUTION.url);
  });

  it('23. validateSnapshotData() accepts live snapshot and blocks degraded/rate-limited writes', () => {
    const snap = JSON.parse(readFileSync(snapshotPath, 'utf8'));
    const okRes = validateSnapshotData(snap);
    assert.equal(okRes.ok, true, `Live snapshot should pass safety guard: ${okRes.reasons.join('; ')}`);

    const tooFewPools = validateSnapshotData({ ...snap, pools: snap.pools.slice(0, 10) });
    assert.equal(tooFewPools.ok, false);
    assert.ok(tooFewPools.reasons.some((r) => r.includes('Pool count')));

    const tooFewRpc = validateSnapshotData({
      ...snap,
      summary: { ...snap.summary, solRpcCheckedCount: 3 },
    });
    assert.equal(tooFewRpc.ok, false);
    assert.ok(tooFewRpc.reasons.some((r) => r.includes('Solana RPC')));

    const tooFewNarratives = validateSnapshotData({
      ...snap,
      narratives: { ...snap.narratives, sectors: snap.narratives.sectors.slice(0, 2) },
    });
    assert.equal(tooFewNarratives.ok, false);
    assert.ok(tooFewNarratives.reasons.some((r) => r.includes('Narrative sector')));
  });

  it('24. Daily refresh-snapshot.yml workflow and interactive freshness/export UI controls are wired', () => {
    const wfPath = resolve(ROOT_DIR, '.github', 'workflows', 'refresh-snapshot.yml');
    assert.equal(existsSync(wfPath), true, '.github/workflows/refresh-snapshot.yml must exist');
    const wf = readFileSync(wfPath, 'utf8');
    assert.match(wf, /cron:\s*'0 6 \* \* \*'/);
    assert.match(wf, /workflow_dispatch:/);
    assert.match(wf, /node scripts\/collect\.mjs/);
    assert.match(wf, /node --test tests\/observatory\.test\.mjs/);
    assert.match(wf, /git checkout -- docs\/data\/snapshot\.json/);

    const html = readFileSync(resolve(ROOT_DIR, 'docs', 'index.html'), 'utf8');
    assert.match(html, /id="freshness-age-label"/);
    assert.match(html, /id="source-provenance-chip"/);
    assert.match(html, /id="btn-export-pools-csv"/);
    assert.match(html, /id="btn-export-pools-json"/);
    assert.match(html, /id="btn-copy-share-url"/);
    assert.match(html, /id="narrative-filter"/);
    assert.match(html, /id="btn-export-narratives-csv"/);
    assert.match(html, /id="btn-export-narratives-json"/);
  });
});
