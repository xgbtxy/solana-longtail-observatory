/**
 * Solana Long-Tail Observatory — Interactive Frontend & Frameless Embed Runtime
 * Pure ESM, zero external dependencies, pure SVG charts, XSS-hardened.
 * Data by CoinGecko API (https://www.coingecko.com/en/api) + Solana Mainnet RPC.
 */

import {
  CANONICAL_MAJOR_MINTS,
  COINGECKO_ATTRIBUTION,
  computeNarrativeRotation,
  computeObservatorySummary,
  computePoolMetrics,
  computeSurvivalMatrix,
  parseMintAccount,
  stripSolanaPrefix,
  toFiniteNumber,
} from './lib/analytics.mjs';
import { fmtPct, fmtTurnoverRatio, fmtUsd, generateStories, shortAddr } from './lib/story-engine.mjs';

const state = {
  snapshot: null,
  stories: null,
  activeTab: 'survival',
  dexFilter: 'all',
  verdictFilter: 'all',
  sortBy: 'volume_desc',
  searchQuery: '',
  narrativeFilter: 'all',
  embedType: 'survival',
  embedPoolAddr: '',
};

const VALID_TABS = new Set(['survival', 'narratives', 'embed', 'story']);
const VALID_VERDICTS = new Set(['all', 'survivors', 'wash', 'authority', 'fragile', 'token2022']);
const VALID_SORTS = new Set([
  'volume_desc',
  'reserve_desc',
  'wash_desc',
  'score_desc',
  'fdv_liq_desc',
  'chg24_desc',
]);

/**
 * Pure helper: computes snapshot age in hours and freshness status tier.
 */
export function formatSnapshotFreshness(generatedAt, nowMs = Date.now()) {
  const parsed = Date.parse(generatedAt || '');
  if (!Number.isFinite(parsed)) {
    return {
      ageHours: null,
      ageLabel: 'Unknown age',
      status: 'stale',
      badgeText: 'STALE · Unknown',
    };
  }
  const diffMs = Math.max(0, nowMs - parsed);
  const ageHours = Math.round((diffMs / 3_600_000) * 10) / 10;
  let ageLabel;
  if (diffMs < 600_000) {
    ageLabel = '<0.1h ago';
  } else if (ageHours < 24) {
    ageLabel = `${ageHours.toFixed(1)}h ago`;
  } else {
    const days = Math.floor(ageHours / 24);
    ageLabel = `${ageHours.toFixed(1)}h ago (${days}d)`;
  }

  let status = 'fresh';
  let prefix = 'LIVE';
  if (ageHours > 72) {
    status = 'stale';
    prefix = 'STALE';
  } else if (ageHours > 24) {
    status = 'aging';
    prefix = 'AGING';
  }

  return {
    ageHours,
    ageLabel,
    status,
    badgeText: `${prefix} · ${ageLabel}`,
  };
}

/**
 * Pure helper: parses shareable URL query parameters (?tab=&narrative=&q=&dex=&verdict=&sort=).
 */
export function parseUrlState(search = '') {
  const params = new URLSearchParams(search || '');
  const rawTab = (params.get('tab') || '').trim();
  const narrative = (params.get('narrative') || 'all').trim() || 'all';
  const q = (params.get('q') || '').trim();
  const dex = (params.get('dex') || 'all').trim() || 'all';
  const rawVerdict = (params.get('verdict') || 'all').trim();
  const rawSort = (params.get('sort') || 'volume_desc').trim();

  const verdict = VALID_VERDICTS.has(rawVerdict) ? rawVerdict : 'all';
  const sort = VALID_SORTS.has(rawSort) ? rawSort : 'volume_desc';

  let tab = 'survival';
  if (VALID_TABS.has(rawTab)) {
    tab = rawTab;
  } else if (narrative !== 'all' && dex === 'all' && verdict === 'all') {
    tab = 'narratives';
  }

  return { tab, dex, verdict, sort, q, narrative };
}

/**
 * Pure helper: builds canonical shareable URL preserving active observatory filters.
 */
export function buildShareUrl(baseUrl, currentState = {}) {
  const url = new URL(baseUrl || 'https://xgbtxy.github.io/solana-longtail-observatory/');
  url.search = '';
  const tab = currentState.activeTab || 'survival';
  if (VALID_TABS.has(tab) && tab !== 'survival') {
    url.searchParams.set('tab', tab);
  }
  if (currentState.narrativeFilter && currentState.narrativeFilter !== 'all') {
    url.searchParams.set('narrative', currentState.narrativeFilter);
  }
  if (currentState.dexFilter && currentState.dexFilter !== 'all') {
    url.searchParams.set('dex', currentState.dexFilter);
  }
  if (currentState.verdictFilter && currentState.verdictFilter !== 'all') {
    url.searchParams.set('verdict', currentState.verdictFilter);
  }
  if (currentState.sortBy && currentState.sortBy !== 'volume_desc') {
    url.searchParams.set('sort', currentState.sortBy);
  }
  const q = (currentState.searchQuery || '').trim();
  if (q) {
    url.searchParams.set('q', q);
  }
  return url.toString();
}

/**
 * Pure helper: filters and sorts Solana pool rows according to active UI filters.
 */
export function getFilteredPools(pools = [], filters = {}) {
  const dexFilter = filters.dexFilter || 'all';
  const verdictFilter = filters.verdictFilter || 'all';
  const sortBy = filters.sortBy || 'volume_desc';
  const q = (filters.searchQuery || '').trim().toLowerCase();

  const filtered = (Array.isArray(pools) ? pools : []).filter((p) => {
    if (dexFilter !== 'all' && p.dexId !== dexFilter) return false;
    if (verdictFilter === 'survivors' && p.verdict !== 'HIGH_CONVICTION_SURVIVOR') return false;
    if (verdictFilter === 'wash' && !p.washAnomaly) return false;
    if (verdictFilter === 'authority' && p.verdict !== 'AUTHORITY_RISK') return false;
    if (verdictFilter === 'fragile' && !p.fragileFdv) return false;
    if (verdictFilter === 'token2022' && p.authority?.program !== 'token-2022') return false;
    if (q) {
      const hay = `${p.name || ''} ${p.baseSymbol || ''} ${p.baseTokenName || ''} ${p.poolAddress || ''} ${p.subjectMint || ''} ${p.dexLabel || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorters = {
    volume_desc: (a, b) => b.volume24hUsd - a.volume24hUsd,
    reserve_desc: (a, b) => b.reserveUsd - a.reserveUsd,
    wash_desc: (a, b) => b.washRatio - a.washRatio,
    score_desc: (a, b) => b.forensicScore - a.forensicScore || b.reserveUsd - a.reserveUsd,
    fdv_liq_desc: (a, b) => (b.fdvLiquidityRatio || 0) - (a.fdvLiquidityRatio || 0),
    chg24_desc: (a, b) => b.priceChange24hPct - a.priceChange24hPct,
  };
  return filtered.sort(sorters[sortBy] || sorters.volume_desc);
}

/**
 * Pure helper: filters narrative rotation sectors by selected narrative slug/name or search query.
 */
export function getFilteredNarratives(sectors = [], filters = {}) {
  const target = (filters.narrativeFilter || 'all').trim().toLowerCase();
  const q = (filters.searchQuery || '').trim().toLowerCase();

  return (Array.isArray(sectors) ? sectors : []).filter((s) => {
    if (target !== 'all') {
      const idMatch = String(s.id || '').toLowerCase() === target;
      const shortMatch = String(s.shortName || '').toLowerCase() === target;
      const nameMatch = String(s.name || '').toLowerCase() === target;
      if (!idMatch && !shortMatch && !nameMatch) return false;
    }
    if (q) {
      const hay = `${s.id || ''} ${s.shortName || ''} ${s.name || ''} ${s.thesis || ''} ${s.quadrantLabel || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function csvCell(value) {
  const s = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

/**
 * Pure helper: serializes filtered Solana pools to RFC 4180 CSV with CoinGecko attribution.
 */
export function poolsToCsv(pools = []) {
  const headers = [
    'name',
    'dex',
    'program',
    'price_usd',
    'change_24h_pct',
    'reserve_usd',
    'fdv_usd',
    'volume_24h_usd',
    'wash_ratio',
    'fdv_liq_ratio',
    'txns_24h',
    'unique_traders_24h',
    'mint_revoked',
    'freeze_revoked',
    'authority_status',
    'verdict',
    'forensic_score',
    'pool_address',
    'subject_mint',
    'geckoterminal_url',
    'solscan_url',
    'attribution',
  ];
  const lines = [headers.join(',')];
  for (const p of pools) {
    lines.push(
      [
        p.name,
        p.dexLabel || p.dexId,
        p.authority?.program || 'spl-token',
        p.priceUsd,
        p.priceChange24hPct,
        p.reserveUsd,
        p.fdvUsd,
        p.volume24hUsd,
        p.washRatio,
        p.fdvLiquidityRatio ?? '',
        p.txns24h,
        p.uniqueTraders24h,
        p.authority?.checked ? p.authority.mintRevoked : '',
        p.authority?.checked ? p.authority.freezeRevoked : '',
        p.authority?.authorityStatus || 'UNVERIFIED',
        p.verdict,
        p.forensicScore,
        p.poolAddress,
        p.subjectMint,
        p.links?.geckoterminal || '',
        p.links?.solscanMint || '',
        COINGECKO_ATTRIBUTION.label,
      ]
        .map(csvCell)
        .join(',')
    );
  }
  return `${lines.join('\n')}\n`;
}

/**
 * Pure helper: serializes filtered narrative rotation sectors to RFC 4180 CSV.
 */
export function narrativesToCsv(sectors = []) {
  const headers = [
    'id',
    'short_name',
    'name',
    'market_cap_usd',
    'sector_share_pct',
    'change_24h_pct',
    'velocity_pct',
    'quadrant',
    'quadrant_label',
    'thesis',
    'coingecko_url',
    'attribution',
  ];
  const lines = [headers.join(',')];
  for (const s of sectors) {
    lines.push(
      [
        s.id,
        s.shortName,
        s.name,
        s.marketCapUsd,
        s.sectorSharePct,
        s.change24hPct,
        s.velocityPct,
        s.quadrant,
        s.quadrantLabel,
        s.thesis,
        s.coingeckoUrl || '',
        COINGECKO_ATTRIBUTION.label,
      ]
        .map(csvCell)
        .join(',')
    );
  }
  return `${lines.join('\n')}\n`;
}

/**
 * Pure helper: builds structured JSON export payload for filtered Solana pools.
 */
export function buildFilteredJsonExport(snapshot, filteredPools = [], filters = {}, shareUrl = '') {
  return {
    exportedAt: new Date().toISOString(),
    snapshotGeneratedAt: snapshot?.generatedAt || null,
    attribution: COINGECKO_ATTRIBUTION,
    shareUrl: shareUrl || snapshot?.liveUrl || '',
    filters: {
      dex: filters.dexFilter || 'all',
      verdict: filters.verdictFilter || 'all',
      sort: filters.sortBy || 'volume_desc',
      q: (filters.searchQuery || '').trim(),
      narrative: filters.narrativeFilter || 'all',
    },
    totalMatching: filteredPools.length,
    totalSnapshotPools: snapshot?.pools?.length || 0,
    pools: filteredPools,
  };
}

/**
 * Pure helper: builds structured JSON export payload for filtered narrative sectors.
 */
export function buildFilteredNarrativesJsonExport(snapshot, filteredSectors = [], filters = {}, shareUrl = '') {
  return {
    exportedAt: new Date().toISOString(),
    snapshotGeneratedAt: snapshot?.generatedAt || null,
    attribution: COINGECKO_ATTRIBUTION,
    shareUrl: shareUrl || snapshot?.liveUrl || '',
    filters: {
      narrative: filters.narrativeFilter || 'all',
      q: (filters.searchQuery || '').trim(),
    },
    totalMatching: filteredSectors.length,
    totalSnapshotSectors: snapshot?.narratives?.sectors?.length || 0,
    sectors: filteredSectors,
  };
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2600);
}

async function copyText(text, label = 'Copied to clipboard') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(label);
  }
}

function fmtPrice(p) {
  const n = toFiniteNumber(p, 0);
  if (n <= 0) return '$0.00';
  if (n >= 100) return `$${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  if (n >= 1) return `$${n.toFixed(3)}`;
  if (n >= 0.001) return `$${n.toFixed(5)}`;
  return `$${n.toExponential(2)}`;
}

function verdictBadgeHtml(pool) {
  const map = {
    HIGH_CONVICTION_SURVIVOR: ['badge-emerald', 'Clean Survivor >$50K'],
    ORGANIC_SURVIVOR: ['badge-cyan', 'Organic >$10K'],
    BENCHMARK_PAIR: ['badge-neutral', 'Major Benchmark'],
    LIQUIDITY_DRAINED: ['badge-coral', 'LP Drained (<$500)'],
    WASH_LOOP_ALERT: ['badge-coral', 'Wash Loop Alert'],
    WASH_ANOMALY: ['badge-amber', 'Wash >15x Vol/Liq'],
    AUTHORITY_RISK: ['badge-coral', 'Authority Active'],
    FRAGILE_FDV: ['badge-amber', 'Fragile FDV >50x'],
    THIN_LIQUIDITY: ['badge-neutral', 'Thin <$10K'],
  };
  const [cls, label] = map[pool.verdict] || ['badge-neutral', pool.verdict];
  return `<span class="badge ${cls}">${escapeHtml(label)}</span>`;
}

function authorityBadgeHtml(pool) {
  if (pool.pairClass === 'major_pair') {
    return `<span class="badge badge-neutral" title="Canonical wrapped/stablecoin benchmark pair">Custodial Major</span>`;
  }
  const auth = pool.authority;
  if (!auth || !auth.checked) {
    return `<span class="badge badge-neutral">RPC Pending</span>`;
  }
  if (auth.mintRevoked && auth.freezeRevoked) {
    const extNote =
      auth.riskyExtensions && auth.riskyExtensions.length > 0
        ? ` · ${auth.riskyExtensions[0]}`
        : '';
    return `<span class="badge badge-emerald" title="Mint & Freeze authorities verified null on Solana Mainnet RPC">Mint ✓ Freeze ✓${escapeHtml(extNote)}</span>`;
  }
  const risks = [];
  if (!auth.mintRevoked) risks.push('Mint ACTIVE');
  if (!auth.freezeRevoked) risks.push('Freeze ACTIVE');
  return `<span class="badge badge-coral" title="Issuer retains unilateral authority on Solana Mainnet">${escapeHtml(risks.join(' · '))}</span>`;
}

function compactDexGroup(group = '') {
  const map = {
    'Concentrated Liquidity': 'Conc. LP',
    'Dynamic Liquidity': 'Dynamic LP',
    'Launchpad AMM': 'Launchpad',
    'Bonding Curve': 'Bonding Curve',
    'Standard AMM': 'Standard AMM',
  };
  const label = map[group] || String(group || 'DEX');
  return label.length > 14 ? `${label.slice(0, 13)}…` : label;
}

/**
 * Pure SVG Chart 1: Launchpad & DEX Cohort Survival vs Wash Matrix
 */
export function buildSurvivalSvg(survivalMatrix = [], generatedAt = '', svgId = 'svg-survival') {
  const cohorts = survivalMatrix.slice(0, 7);
  const width = 860;
  const rowHeight = 50;
  const topPad = 74;
  const bottomPad = 42;
  const height = Math.max(280, topPad + cohorts.length * rowHeight + bottomPad);

  const barLeft = 202;
  const barMaxW = 388;

  const gridTicks = [0, 25, 50, 75, 100];
  const gridLines = gridTicks
    .map((pct) => {
      const x = barLeft + (pct / 100) * barMaxW;
      return `
        <line x1="${x}" y1="${topPad - 12}" x2="${x}" y2="${height - bottomPad}" stroke="#192844" stroke-dasharray="3,3" />
        <text x="${x}" y="${topPad - 18}" fill="#677d9f" font-size="10.5" font-family="monospace" text-anchor="middle">${pct}%</text>
      `;
    })
    .join('');

  const rowsSvg = cohorts
    .map((row, idx) => {
      const y = topPad + idx * rowHeight;
      const w50 = Math.max(2, (Math.min(100, row.tier50kPct || 0) / 100) * barMaxW);
      const w10 = Math.max(2, (Math.min(100, row.tier10kPct || 0) / 100) * barMaxW);
      const wWash = Math.max(2, (Math.min(100, row.washAnomalyPct || 0) / 100) * barMaxW);
      const hygieneTxt = row.fullHygienePct !== null ? `${row.fullHygienePct.toFixed(0)}%` : 'Majors';
      const groupTag = compactDexGroup(row.dexGroup);

      return `
        <g transform="translate(0, ${y})">
          <rect x="14" y="0" width="${width - 28}" height="${rowHeight - 6}" rx="6" fill="${idx % 2 === 0 ? '#0c1526' : '#09111f'}" />
          <text x="24" y="19" fill="#ecf2ff" font-size="12.5" font-weight="700" font-family="Inter, system-ui, sans-serif">${escapeHtml(row.dexLabel)}</text>
          <text x="24" y="35" fill="#677d9f" font-size="10" font-family="monospace">${row.poolCount} pools · ${escapeHtml(groupTag)}</text>

          <!-- >$10K Survival background bar -->
          <rect x="${barLeft}" y="7" width="${w10}" height="9" rx="3" fill="#38bdf8" fill-opacity="0.42" />
          <!-- >$50K Deep Survival foreground bar -->
          <rect x="${barLeft}" y="7" width="${w50}" height="9" rx="3" fill="#14f195" />
          <text x="${barLeft + Math.max(w10, w50) + 6}" y="15" fill="#14f195" font-size="10.5" font-family="monospace">${row.tier50kPct}% &gt;$50K</text>

          <!-- >15x Wash Anomaly bar -->
          <rect x="${barLeft}" y="24" width="${wWash}" height="9" rx="3" fill="#fb7185" />
          <text x="${barLeft + wWash + 6}" y="32" fill="#fb7185" font-size="10.5" font-family="monospace">${row.washAnomalyPct}% &gt;15x wash</text>

          <!-- Right forensic metrics -->
          <text x="745" y="18" fill="#ecf2ff" font-size="11.5" font-weight="700" font-family="monospace" text-anchor="end">${escapeHtml(fmtUsd(row.medianLiquidityUsd))}</text>
          <text x="745" y="33" fill="#677d9f" font-size="10" font-family="monospace" text-anchor="end">Median Liq</text>

          <text x="838" y="18" fill="#38bdf8" font-size="11.5" font-weight="700" font-family="monospace" text-anchor="end">${escapeHtml(hygieneTxt)}</text>
          <text x="838" y="33" fill="#677d9f" font-size="10" font-family="monospace" text-anchor="end">RPC Clean</text>
        </g>
      `;
    })
    .join('');

  return `
    <svg id="${escapeHtml(svgId)}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Solana Launchpad Survival and Wash-Volume Matrix">
      <rect width="${width}" height="${height}" rx="8" fill="#080e1a" />
      <text x="20" y="26" fill="#ecf2ff" font-size="14" font-weight="700" font-family="Inter, system-ui, sans-serif">Solana DEX &amp; Launchpad Survival vs. Wash-Volume Forensics</text>
      <g transform="translate(20, 42)" font-size="11" font-family="Inter, system-ui, sans-serif">
        <rect x="0" y="-8" width="10" height="10" rx="2" fill="#14f195" />
        <text x="15" y="1" fill="#9bb0d3">&gt;$50K Deep Survival %</text>
        <rect x="155" y="-8" width="10" height="10" rx="2" fill="#38bdf8" fill-opacity="0.55" />
        <text x="170" y="1" fill="#9bb0d3">&gt;$10K Survival %</text>
        <rect x="290" y="-8" width="10" height="10" rx="2" fill="#fb7185" />
        <text x="305" y="1" fill="#9bb0d3">&gt;15x Wash-Turnover %</text>
      </g>
      ${gridLines}
      ${rowsSvg}
      <text x="20" y="${height - 13}" fill="#677d9f" font-size="10.5" font-family="monospace">Snapshot: ${escapeHtml(generatedAt.slice(0, 19).replace('T', ' '))} UTC · Solana Mainnet RPC Verified</text>
      <text x="${width - 20}" y="${height - 13}" fill="#14f195" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="end">Data by CoinGecko API · coingecko.com/en/api</text>
    </svg>
  `;
}

function boxOverlapArea(a, b, pad = 0) {
  const ox = Math.min(a.x1 + pad, b.x1 + pad) - Math.max(a.x0 - pad, b.x0 - pad);
  const oy = Math.min(a.y1 + pad, b.y1 + pad) - Math.max(a.y0 - pad, b.y0 - pad);
  return ox > 0 && oy > 0 ? ox * oy : 0;
}

function boxIntersectsCircle(box, cx, cy, r) {
  const nearX = Math.max(box.x0, Math.min(cx, box.x1));
  const nearY = Math.max(box.y0, Math.min(cy, box.y1));
  const dx = nearX - cx;
  const dy = nearY - cy;
  return dx * dx + dy * dy < r * r;
}

/**
 * Pure SVG Chart 2: Solana Narrative Rotation Quadrant
 * Uses outlier-resistant capped/sqrt velocity projection so extreme single-sector velocity spikes never crush main quadrant readability.
 */
export function buildNarrativeQuadrantSvg(narratives = {}, generatedAt = '', svgId = 'svg-narratives') {
  const sectors = Array.isArray(narratives?.sectors) ? narratives.sectors : [];
  const medianVel = toFiniteNumber(narratives?.summary?.medianVelocityPct, 12);

  const width = 860;
  const height = 430;
  const padL = 68;
  const padR = 36;
  const padT = 56;
  const padB = 54;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const chgVals = sectors.map((s) => s.change24hPct);
  const maxAbsX = Math.max(4.5, ...chgVals.map((v) => Math.abs(v))) * 1.22;
  const minX = -maxAbsX;
  const maxX = maxAbsX;

  // Cap plotted Y at 45%+ (with visual indicator if capped) so 3%-45% sectors spread cleanly
  const yCap = Math.max(45, medianVel * 2.6);
  const mapX = (chg) => padL + ((chg - minX) / (maxX - minX)) * plotW;
  const mapY = (vel) => {
    const clamped = Math.min(yCap, Math.max(0, vel));
    return padT + plotH - (clamped / yCap) * plotH;
  };

  const zeroX = mapX(0);
  const medY = mapY(medianVel);

  const maxMcap = Math.max(1, ...sectors.map((s) => s.marketCapUsd));

  const xTicks = [-maxAbsX * 0.75, -maxAbsX * 0.35, 0, maxAbsX * 0.35, maxAbsX * 0.75];
  const xGrid = xTicks
    .map((val) => {
      const x = mapX(val);
      return `
        <line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="${val === 0 ? '#2e4a7d' : '#16233b'}" stroke-dasharray="${val === 0 ? 'none' : '3,3'}" stroke-width="${val === 0 ? '1.5' : '1'}" />
        <text x="${x}" y="${padT + plotH + 18}" fill="#677d9f" font-size="10.5" font-family="monospace" text-anchor="middle">${val >= 0 ? '+' : ''}${val.toFixed(1)}%</text>
      `;
    })
    .join('');

  const yTicks = [0, roundStep(yCap * 0.25), roundStep(yCap * 0.5), roundStep(yCap * 0.75), roundStep(yCap)];
  const yGrid = yTicks
    .map((val) => {
      const y = mapY(val);
      return `
        <line x1="${padL}" y1="${y}" x2="${padL + plotW}" y2="${y}" stroke="#16233b" stroke-dasharray="3,3" />
        <text x="${padL - 8}" y="${y + 4}" fill="#677d9f" font-size="10.5" font-family="monospace" text-anchor="end">${val}%</text>
      `;
    })
    .join('');

  const colorMap = {
    BREAKOUT_INFLOW: '#14f195',
    STEADY_ACCUMULATION: '#38bdf8',
    DISTRIBUTION_CHURN: '#f59e0b',
    COOLING_ROTATION: '#fb7185',
  };

  // Precompute bubble positions & run deterministic 2D anti-collision label placement
  const rawItems = sectors.map((s) => {
    const cx = mapX(s.change24hPct);
    const cy = mapY(s.velocityPct);
    const r = 8 + Math.sqrt(s.marketCapUsd / maxMcap) * 20;
    const color = colorMap[s.quadrant] || '#38bdf8';
    const cappedTag = s.velocityPct > yCap ? ` · ${s.velocityPct.toFixed(0)}% vel` : '';
    const text = `${s.shortName} (${s.change24hPct >= 0 ? '+' : ''}${s.change24hPct.toFixed(1)}%${cappedTag})`;
    const estW = text.length * 6.5 + 8;
    return { cx, cy, r, color, text, estW };
  });

  // Protected bounding boxes for quadrant corner labels
  const cornerBoxes = [
    { x0: padL + 4, y0: padT + 2, x1: padL + 235, y1: padT + 24 },
    { x0: padL + plotW - 220, y0: padT + 2, x1: padL + plotW - 4, y1: padT + 24 },
    { x0: padL + 4, y0: padT + plotH - 24, x1: padL + 205, y1: padT + plotH - 2 },
    { x0: padL + plotW - 245, y0: padT + plotH - 24, x1: padL + plotW - 4, y1: padT + plotH - 2 },
  ];

  // Place crowded bubbles first (top-to-bottom within clusters) so neighbors fan cleanly outward
  const order = rawItems
    .map((it, idx) => {
      const neighbors = rawItems.filter(
        (o, j) => j !== idx && Math.hypot(o.cx - it.cx, o.cy - it.cy) < 95
      ).length;
      return { idx, neighbors, y: it.cy };
    })
    .sort((a, b) => b.neighbors - a.neighbors || a.y - b.y);

  const placedBoxes = [];
  const items = new Array(rawItems.length);

  for (const { idx } of order) {
    const it = rawItems[idx];
    const r = it.r;
    const preferRight = it.cx >= zeroX;
    const sideDirs = preferRight ? [1, -1] : [-1, 1];
    const candidates = [
      { lx: it.cx, ly: it.cy - r - 9, anchor: 'middle' },
      { lx: it.cx, ly: it.cy + r + 16, anchor: 'middle' },
    ];

    for (const dir of sideDirs) {
      const anchor = dir > 0 ? 'start' : 'end';
      for (const dx of [r + 10, r + 24, r + 42, r + 64]) {
        for (const dy of [4, -12, 18, -26, 32, -40, 46]) {
          candidates.push({ lx: it.cx + dir * dx, ly: it.cy + dy, anchor });
        }
      }
    }
    for (const dy of [r + 28, r + 44, r + 60, -(r + 24), -(r + 40)]) {
      candidates.push({ lx: it.cx, ly: it.cy + dy, anchor: 'middle' });
      candidates.push({ lx: it.cx + 16, ly: it.cy + dy, anchor: 'start' });
      candidates.push({ lx: it.cx - 16, ly: it.cy + dy, anchor: 'end' });
    }

    let best = null;
    let bestScore = Infinity;

    for (const c of candidates) {
      const x0 = c.anchor === 'start' ? c.lx : c.anchor === 'end' ? c.lx - it.estW : c.lx - it.estW / 2;
      const x1 = x0 + it.estW;
      const y0 = c.ly - 11;
      const y1 = c.ly + 4;
      const box = { x0, y0, x1, y1 };

      let score = 0;
      if (x0 < padL + 6 || x1 > padL + plotW - 6 || y0 < padT + 6 || y1 > padT + plotH - 6) {
        score += 50000;
      }
      for (const cb of cornerBoxes) {
        if (boxOverlapArea(box, cb, 2) > 0) score += 8000;
      }
      for (const pb of placedBoxes) {
        const ov = boxOverlapArea(box, pb, 4);
        if (ov > 0) score += 12000 + ov * 10;
      }
      for (const other of rawItems) {
        if (boxIntersectsCircle(box, other.cx, other.cy, other.r + 5)) {
          score += 4000;
        }
      }
      const boxCenterX = (x0 + x1) / 2;
      if (preferRight && boxCenterX < zeroX) score += 90;
      if (!preferRight && boxCenterX > zeroX) score += 90;

      score += Math.hypot(c.lx - it.cx, c.ly - it.cy) * 1.1;

      if (score < bestScore) {
        bestScore = score;
        best = { ...it, lx: c.lx, ly: c.ly, anchor: c.anchor, box };
      }
    }

    placedBoxes.push(best.box);
    items[idx] = best;
  }

  const bubbleCircles = items
    .map(
      (it) => `
        <g>
          <circle cx="${it.cx.toFixed(1)}" cy="${it.cy.toFixed(1)}" r="${it.r.toFixed(1)}" fill="${it.color}" fill-opacity="0.24" stroke="${it.color}" stroke-width="2" />
          <circle cx="${it.cx.toFixed(1)}" cy="${it.cy.toFixed(1)}" r="3" fill="${it.color}" />
        </g>
      `
    )
    .join('');

  const bubbleLabels = items
    .map((it) => {
      const targetX = it.anchor === 'start' ? it.lx - 4 : it.anchor === 'end' ? it.lx + 4 : it.lx;
      const targetY = it.ly - 3.5;
      const dx = targetX - it.cx;
      const dy = targetY - it.cy;
      const dist = Math.hypot(dx, dy);
      const needsLeader = dist > it.r + 10;
      const startX = dist > 0 ? it.cx + (dx / dist) * (it.r + 1.5) : it.cx;
      const startY = dist > 0 ? it.cy + (dy / dist) * (it.r + 1.5) : it.cy;
      const leader = needsLeader
        ? `<line x1="${startX.toFixed(1)}" y1="${startY.toFixed(1)}" x2="${targetX.toFixed(1)}" y2="${targetY.toFixed(1)}" stroke="${it.color}" stroke-opacity="0.48" stroke-width="1" />`
        : '';
      return `
        <g>
          ${leader}
          <text x="${it.lx.toFixed(1)}" y="${it.ly.toFixed(1)}" fill="#ecf2ff" font-size="10.8" font-weight="600" font-family="Inter, system-ui, sans-serif" text-anchor="${it.anchor}" paint-order="stroke" stroke="#080e1a" stroke-width="3.5" stroke-linejoin="round">
            ${escapeHtml(it.text)}
          </text>
        </g>
      `;
    })
    .join('');

  const bubbles = `${bubbleCircles}${bubbleLabels}`;

  return `
    <svg id="${escapeHtml(svgId)}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Solana Narrative Rotation Quadrant">
      <rect width="${width}" height="${height}" rx="8" fill="#080e1a" />
      <text x="20" y="26" fill="#ecf2ff" font-size="14" font-weight="700" font-family="Inter, system-ui, sans-serif">Solana Narrative Rotation Quadrant — 24h Momentum vs. Volume/MCap Velocity</text>
      <text x="20" y="43" fill="#9bb0d3" font-size="11" font-family="Inter, system-ui, sans-serif">Bubble size = Category Market Cap · Horizontal divider = Cross-Sector Median Velocity (${medianVel}%)</text>

      <!-- Quadrant background tints -->
      <rect x="${zeroX}" y="${padT}" width="${padL + plotW - zeroX}" height="${medY - padT}" fill="#14f195" fill-opacity="0.035" />
      <rect x="${padL}" y="${padT}" width="${zeroX - padL}" height="${medY - padT}" fill="#f59e0b" fill-opacity="0.035" />
      <rect x="${zeroX}" y="${medY}" width="${padL + plotW - zeroX}" height="${padT + plotH - medY}" fill="#38bdf8" fill-opacity="0.03" />
      <rect x="${padL}" y="${medY}" width="${zeroX - padL}" height="${padT + plotH - medY}" fill="#fb7185" fill-opacity="0.03" />

      ${xGrid}
      ${yGrid}

      <!-- Median velocity horizontal line -->
      <line x1="${padL}" y1="${medY}" x2="${padL + plotW}" y2="${medY}" stroke="#2e4a7d" stroke-width="1.5" stroke-dasharray="5,4" />

      <!-- Quadrant Corner Labels -->
      <text x="${padL + plotW - 10}" y="${padT + 16}" fill="#14f195" font-size="10" font-weight="700" font-family="monospace" text-anchor="end">BREAKOUT INFLOW (+Δ · High Vel)</text>
      <text x="${padL + 10}" y="${padT + 16}" fill="#f59e0b" font-size="10" font-weight="700" font-family="monospace">HIGH-VELOCITY CHURN (-Δ · High Vel)</text>
      <text x="${padL + plotW - 10}" y="${padT + plotH - 8}" fill="#38bdf8" font-size="10" font-weight="700" font-family="monospace" text-anchor="end">STEADY ACCUMULATION (+Δ · Low Vel)</text>
      <text x="${padL + 10}" y="${padT + plotH - 8}" fill="#fb7185" font-size="10" font-weight="700" font-family="monospace">COOLING LAGGARD (-Δ · Low Vel)</text>

      ${bubbles}

      <text x="${padL + plotW / 2}" y="${height - 26}" fill="#9bb0d3" font-size="11" font-family="Inter, system-ui, sans-serif" text-anchor="middle">24h Market-Cap Change (%)</text>
      <text x="20" y="${height - 10}" fill="#677d9f" font-size="10.5" font-family="monospace">Snapshot: ${escapeHtml(generatedAt.slice(0, 19).replace('T', ' '))} UTC</text>
      <text x="${width - 20}" y="${height - 10}" fill="#14f195" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="end">Data by CoinGecko API · coingecko.com/en/api</text>
    </svg>
  `;
}

function roundStep(val) {
  return Math.round(val);
}

/**
 * Builds a self-contained frameless card HTML for `?embed=...` AND Live Preview in Tab 3.
 */
function buildEmbedCardHtml(type, poolAddr = '') {
  const snap = state.snapshot;
  if (!snap) return '';
  const fullAppUrl = new URL('./', window.location.href).href.split('?')[0];

  if (type === 'narratives') {
    return `
      <article class="embed-card">
        <div class="embed-card-header">
          <div>
            <div class="brand-kicker">SOLANA LONG-TAIL OBSERVATORY · LIVE EMBED</div>
            <h2 class="card-title">Solana Narrative Rotation Quadrant</h2>
          </div>
          <a href="${escapeHtml(COINGECKO_ATTRIBUTION.url)}" target="_blank" rel="noopener noreferrer" class="cg-attribution-badge">
            <span class="cg-dot"></span><span>Data by CoinGecko API ↗</span>
          </a>
        </div>
        <div class="svg-stage">
          ${buildNarrativeQuadrantSvg(snap.narratives, snap.generatedAt, 'svg-embed-active')}
        </div>
        <div class="embed-card-footer">
          <span>Tracked Sectors: <strong>${snap.narratives?.sectors?.length || 0}</strong> · Spread: <strong>${fmtPct(snap.narratives?.summary?.leaderLaggardSpreadPct)}</strong></span>
          <div>
            <a href="${escapeHtml(COINGECKO_ATTRIBUTION.url)}" target="_blank" rel="noopener noreferrer">Data by CoinGecko API</a>
            <span class="sep">·</span>
            <a href="${escapeHtml(fullAppUrl)}" target="_blank" rel="noopener noreferrer">Open Full Observatory ↗</a>
          </div>
        </div>
      </article>
    `;
  }

  if (type === 'pool') {
    const pool =
      snap.pools.find((p) => p.poolAddress === poolAddr) ||
      snap.pools.find((p) => p.pairClass === 'longtail') ||
      snap.pools[0];
    if (!pool) return `<div class="embed-card">Pool not found in current snapshot.</div>`;

    return `
      <article class="embed-card">
        <div class="embed-card-header">
          <div>
            <div class="brand-kicker">SOLANA ONCHAIN POOL FORENSIC SCORECARD</div>
            <h2 class="card-title">${escapeHtml(pool.name)} · <span class="text-cyan">${escapeHtml(pool.dexLabel)}</span></h2>
            <div class="cell-sub">Pool: ${escapeHtml(pool.poolAddress)} · Mint: ${escapeHtml(pool.subjectMint)}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            ${verdictBadgeHtml(pool)}
            <a href="${escapeHtml(COINGECKO_ATTRIBUTION.url)}" target="_blank" rel="noopener noreferrer" class="cg-attribution-badge">
              <span class="cg-dot"></span><span>Data by CoinGecko API ↗</span>
            </a>
          </div>
        </div>

        <div class="pool-scorecard-grid">
          <div class="pool-metric-box">
            <div class="kpi-label">Price &amp; 24h Δ</div>
            <div class="kpi-value">${escapeHtml(fmtPrice(pool.priceUsd))}</div>
            <div class="kpi-sub ${pool.priceChange24hPct >= 0 ? 'text-emerald' : 'text-coral'}">${fmtPct(pool.priceChange24hPct, true)} (24h)</div>
          </div>
          <div class="pool-metric-box">
            <div class="kpi-label">Exit Reserve Depth</div>
            <div class="kpi-value text-emerald">${escapeHtml(fmtUsd(pool.reserveUsd))}</div>
            <div class="kpi-sub">FDV: ${escapeHtml(fmtUsd(pool.fdvUsd))} (${pool.fdvLiquidityRatio !== null ? `${pool.fdvLiquidityRatio}x FDV/Liq` : 'N/A'})</div>
          </div>
          <div class="pool-metric-box">
            <div class="kpi-label">24h Volume &amp; Wash Ratio</div>
            <div class="kpi-value ${pool.washAnomaly ? 'text-coral' : ''}">${escapeHtml(fmtUsd(pool.volume24hUsd))}</div>
            <div class="kpi-sub">Turnover: <strong>${escapeHtml(fmtTurnoverRatio(pool))}</strong> (${pool.uniqueTraders24h.toLocaleString()} wallets)</div>
          </div>
          <div class="pool-metric-box">
            <div class="kpi-label">Solana RPC Mint Authority</div>
            <div class="kpi-value ${pool.authority?.mintRevoked ? 'text-emerald' : 'text-coral'}">${pool.authority?.checked ? (pool.authority.mintRevoked ? 'REVOKED ✓' : 'ACTIVE ⚠') : 'UNVERIFIED'}</div>
            <div class="kpi-sub">Program: ${escapeHtml(pool.authority?.program || 'spl-token')}</div>
          </div>
          <div class="pool-metric-box">
            <div class="kpi-label">Solana RPC Freeze Authority</div>
            <div class="kpi-value ${pool.authority?.freezeRevoked ? 'text-emerald' : 'text-coral'}">${pool.authority?.checked ? (pool.authority.freezeRevoked ? 'REVOKED ✓' : 'ACTIVE ⚠') : 'UNVERIFIED'}</div>
            <div class="kpi-sub">${pool.authority?.riskyExtensions?.length ? escapeHtml(pool.authority.riskyExtensions.join(', ')) : 'Zero risky Token-2022 hooks'}</div>
          </div>
          <div class="pool-metric-box">
            <div class="kpi-label">Forensic Quality Score</div>
            <div class="kpi-value text-cyan">${pool.forensicScore} / 100</div>
            <div class="kpi-sub">${pool.txns24h.toLocaleString()} txns (${pool.buys24h.toLocaleString()}B / ${pool.sells24h.toLocaleString()}S)</div>
          </div>
        </div>

        <div class="embed-card-footer">
          <div class="action-links">
            <a class="mini-link" href="${escapeHtml(pool.links.geckoterminal)}" target="_blank" rel="noopener noreferrer">GeckoTerminal ↗</a>
            <a class="mini-link" href="${escapeHtml(pool.links.solscanMint)}" target="_blank" rel="noopener noreferrer">Solscan Mint ↗</a>
            <a class="mini-link" href="${escapeHtml(pool.links.jupiter)}" target="_blank" rel="noopener noreferrer">Jupiter Swap ↗</a>
          </div>
          <div>
            <a href="${escapeHtml(COINGECKO_ATTRIBUTION.url)}" target="_blank" rel="noopener noreferrer">Data by CoinGecko API</a>
            <span class="sep">·</span>
            <a href="${escapeHtml(fullAppUrl)}" target="_blank" rel="noopener noreferrer">Solana Long-Tail Observatory ↗</a>
          </div>
        </div>
      </article>
    `;
  }

  // Default: survival matrix embed
  return `
    <article class="embed-card">
      <div class="embed-card-header">
        <div>
          <div class="brand-kicker">SOLANA LONG-TAIL OBSERVATORY · LIVE EMBED</div>
          <h2 class="card-title">Launchpad Liquidity Survival &amp; Wash-Volume Matrix</h2>
        </div>
        <a href="${escapeHtml(COINGECKO_ATTRIBUTION.url)}" target="_blank" rel="noopener noreferrer" class="cg-attribution-badge">
          <span class="cg-dot"></span><span>Data by CoinGecko API ↗</span>
        </a>
      </div>
      <div class="svg-stage">
        ${buildSurvivalSvg(snap.survivalMatrix, snap.generatedAt, 'svg-embed-active')}
      </div>
      <div class="embed-card-footer">
        <span>Audited: <strong>${snap.summary?.totalPools || 0} Solana pools</strong> · &gt;$50K Survival: <strong>${fmtPct(snap.summary?.surviving50kPct)}</strong> · &gt;15x Wash: <strong>${fmtPct(snap.summary?.washAnomalyPct)}</strong></span>
        <div>
          <a href="${escapeHtml(COINGECKO_ATTRIBUTION.url)}" target="_blank" rel="noopener noreferrer">Data by CoinGecko API</a>
          <span class="sep">·</span>
          <a href="${escapeHtml(fullAppUrl)}" target="_blank" rel="noopener noreferrer">Open Full Observatory ↗</a>
        </div>
      </div>
    </article>
  `;
}

function getCanonicalBaseUrl() {
  const isLocalHost =
    window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
  return isLocalHost
    ? state.snapshot?.liveUrl || 'https://xgbtxy.github.io/solana-longtail-observatory/'
    : new URL('./', window.location.href).href.split('?')[0];
}

function syncUrlQueryParams() {
  if (typeof window === 'undefined' || !window.history?.replaceState) return;
  const currentParams = new URLSearchParams(window.location.search);
  if (currentParams.get('embed')) return;
  const nextUrl = buildShareUrl(window.location.href, state);
  const parsed = new URL(nextUrl);
  const nextRelative = `${window.location.pathname}${parsed.search}${window.location.hash}`;
  window.history.replaceState(null, '', nextRelative);
}

function updateFreshnessBanner() {
  const snap = state.snapshot;
  if (!snap) return;
  const sum = snap.summary || {};
  const freshness = formatSnapshotFreshness(snap.generatedAt, Date.now());
  const pill = document.getElementById('snapshot-pill');
  const ageEl = document.getElementById('freshness-age-label');
  const timeEl = document.getElementById('snapshot-time-label');
  const provEl = document.getElementById('provenance-details');

  if (pill) {
    pill.classList.remove('freshness-fresh', 'freshness-aging', 'freshness-stale');
    pill.classList.add(`freshness-${freshness.status}`);
    pill.title = `Live snapshot age: ${freshness.ageLabel} · Generated ${snap.generatedAt} · CoinGecko API (${snap.dataSources?.coingeckoApiTier || 'public'}) + Solana Mainnet RPC`;
  }
  if (ageEl) {
    ageEl.textContent = freshness.badgeText;
  }
  if (timeEl) {
    timeEl.textContent =
      `${snap.generatedAt.slice(0, 16).replace('T', ' ')} UTC · ${sum.totalPools} pools · ${sum.solRpcCheckedCount} RPC-audited`;
  }
  if (provEl) {
    const feedCount = snap.dataSources?.geckoterminalEndpoints?.length || 8;
    const tier = snap.dataSources?.coingeckoApiTier || 'public';
    provEl.innerHTML =
      `CoinGecko API v3 (<code>${escapeHtml(tier)}</code>) · GeckoTerminal Solana v2 (${feedCount} DEX/launchpad feeds) · ` +
      `Solana Mainnet RPC (<code>getMultipleAccounts</code>, ${sum.solRpcCheckedCount} mints audited) · Automated daily 06:00 UTC refresh`;
  }
}

function renderObservatory() {
  const snap = state.snapshot;
  if (!snap) return;
  state.stories = generateStories(snap);

  const params = new URLSearchParams(window.location.search);
  const embedMode = params.get('embed');
  if (embedMode) {
    document.body.classList.add('is-embed');
    document.getElementById('app-shell')?.classList.add('hidden');
    const embedRoot = document.getElementById('embed-root');
    if (embedRoot) {
      embedRoot.classList.remove('hidden');
      embedRoot.innerHTML = buildEmbedCardHtml(embedMode, params.get('addr') || '');
    }
    return;
  }

  const sum = snap.summary || {};
  const navSum = snap.narratives?.summary || {};

  updateFreshnessBanner();

  document.getElementById('headline-thesis').innerHTML =
    state.stories.headlineInsight.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // KPIs
  document.getElementById('kpi-pools').textContent = `${sum.totalPools} Pools`;
  document.getElementById('kpi-pools-sub').textContent =
    `${fmtUsd(sum.totalLiquidityUsd)} depth · ${fmtUsd(sum.totalVolume24hUsd)} 24h vol`;

  document.getElementById('kpi-survival').textContent = fmtPct(sum.surviving50kPct);
  document.getElementById('kpi-survival-sub').textContent =
    `${sum.surviving50kCount}/${sum.totalPools} >$50K · Median ${fmtUsd(sum.medianPoolLiquidityUsd)}`;

  document.getElementById('kpi-wash').textContent =
    `${sum.washAnomalyCount} (${fmtPct(sum.washAnomalyPct)})`;
  document.getElementById('kpi-wash-sub').textContent =
    `${sum.sybilLoopCount} high-intensity wallet loops (>25 tx/w)`;

  document.getElementById('kpi-hygiene').textContent = fmtPct(sum.fullAuthorityHygienePct);
  document.getElementById('kpi-hygiene-sub').textContent =
    `${sum.fullAuthorityHygieneCount}/${sum.solRpcCheckedCount} revoked · ${fmtPct(sum.token2022SharePct)} Token-2022`;

  if (navSum.topLeader) {
    document.getElementById('kpi-narrative').textContent =
      `${navSum.topLeader.shortName} (${fmtPct(navSum.topLeader.change24hPct, true)})`;
    document.getElementById('kpi-narrative-sub').textContent =
      `Sector dispersion spread: ${fmtPct(navSum.leaderLaggardSpreadPct)}`;
  }

  if (navSum.solBenchmark) {
    const sb = navSum.solBenchmark;
    const solEl = document.getElementById('kpi-sol');
    solEl.textContent = `${fmtUsd(sb.priceUsd)} (${fmtPct(sb.change24hPct, true)})`;
    solEl.className = `kpi-value ${sb.change24hPct >= 0 ? 'text-emerald' : 'text-coral'}`;
    document.getElementById('kpi-sol-sub').textContent =
      `MCap ${fmtUsd(sb.marketCapUsd)} · 24h Vol ${fmtUsd(sb.volume24hUsd)}`;
  }

  // Tab 1: Survival SVG + Venue Matrix + DEX dropdown + Pool Table
  document.getElementById('survival-chart-wrap').innerHTML = buildSurvivalSvg(
    snap.survivalMatrix,
    snap.generatedAt,
    'svg-survival'
  );

  populateDexSelect(snap.survivalMatrix);
  renderVenueMatrix(snap.survivalMatrix);
  renderPoolTable();

  // Tab 2: Narrative Quadrant + Sector Table + Ecosystem Movers
  document.getElementById('narrative-chart-wrap').innerHTML = buildNarrativeQuadrantSvg(
    snap.narratives,
    snap.generatedAt,
    'svg-narratives'
  );
  populateNarrativeSelect(snap.narratives?.sectors || []);
  renderNarrativeTables(snap.narratives);

  // Apply active tab hydrated from URL state
  switchTab(state.activeTab, { syncUrl: false });

  // Tab 3: Writer Embed Studio
  populateEmbedPoolPicker(snap.pools);
  updateEmbedStudio();

  // Tab 4: Shareable Data Story
  renderDataStories(state.stories);
}

function populateDexSelect(matrix = []) {
  const sel = document.getElementById('pool-dex-filter');
  if (!sel) return;
  const current = state.dexFilter;
  sel.innerHTML =
    `<option value="all">All DEX Venues (${state.snapshot.pools.length})</option>` +
    matrix
      .map(
        (m) =>
          `<option value="${escapeHtml(m.dexId)}">${escapeHtml(m.dexLabel)} (${m.poolCount})</option>`
      )
      .join('');
  sel.value = matrix.some((m) => m.dexId === current) ? current : 'all';
}

function renderVenueMatrix(matrix = []) {
  const tbody = document.getElementById('venue-matrix-tbody');
  if (!tbody) return;
  tbody.innerHTML = matrix
    .map((m) => {
      const isActive = state.dexFilter === m.dexId;
      const cleanStr = m.fullHygienePct !== null ? fmtPct(m.fullHygienePct) : 'Majors';
      return `
        <tr class="clickable-row ${isActive ? 'active-row' : ''}" data-dex-row="${escapeHtml(m.dexId)}">
          <td>
            <div class="cell-primary">${escapeHtml(m.dexLabel)}</div>
            <div class="cell-sub">${escapeHtml(m.dexGroup)}</div>
          </td>
          <td class="num">${m.poolCount}</td>
          <td class="num">${escapeHtml(fmtUsd(m.medianLiquidityUsd))}</td>
          <td class="num text-emerald">${fmtPct(m.tier50kPct)}</td>
          <td class="num ${m.washAnomalyPct >= 30 ? 'text-coral' : ''}">${fmtPct(m.washAnomalyPct)}</td>
          <td class="num text-cyan">${escapeHtml(cleanStr)}</td>
        </tr>
      `;
    })
    .join('');

  tbody.querySelectorAll('[data-dex-row]').forEach((tr) => {
    tr.addEventListener('click', () => {
      const clicked = tr.getAttribute('data-dex-row');
      state.dexFilter = state.dexFilter === clicked ? 'all' : clicked;
      const sel = document.getElementById('pool-dex-filter');
      if (sel) sel.value = state.dexFilter;
      renderVenueMatrix(state.snapshot.survivalMatrix);
      renderPoolTable();
      syncUrlQueryParams();
    });
  });
}

function renderPoolTable() {
  const snap = state.snapshot;
  const tbody = document.getElementById('pool-forensics-tbody');
  if (!snap || !tbody) return;

  const filtered = getFilteredPools(snap.pools, state);

  document.getElementById('pool-count-caption').textContent =
    `Showing ${filtered.length} of ${snap.pools.length} live Solana pools`;

  tbody.innerHTML = filtered
    .map((p) => {
      const progBadge =
        p.authority?.program === 'token-2022'
          ? `<span class="badge badge-cyan">Token-2022</span>`
          : `<span class="badge badge-neutral">SPL</span>`;

      const chgCls = p.priceChange24hPct >= 0 ? 'text-emerald' : 'text-coral';
      const washCls = p.liquidityDrained || p.washAnomaly ? 'text-coral' : 'text-secondary';
      const fdvRatioTxt =
        p.fdvLiquidityRatio !== null
          ? p.fdvLiquidityRatio >= 999
            ? '>999x'
            : `${p.fdvLiquidityRatio}x`
          : '—';

      return `
        <tr>
          <td>
            <div class="cell-primary">${escapeHtml(p.name)}</div>
            <div class="cell-sub" title="${escapeHtml(p.subjectMint)}">Mint ${escapeHtml(shortAddr(p.subjectMint))}${p.ageHours !== null ? ` · ${p.ageHours < 48 ? `${p.ageHours}h` : `${Math.round(p.ageHours / 24)}d`}` : ''}</div>
          </td>
          <td>
            <div>${escapeHtml(p.dexLabel)}</div>
            <div style="margin-top:3px;">${progBadge}</div>
          </td>
          <td class="num">
            <div>${escapeHtml(fmtPrice(p.priceUsd))}</div>
            <div class="cell-sub ${chgCls}">${fmtPct(p.priceChange24hPct, true)}</div>
          </td>
          <td class="num">
            <div class="${p.reserveUsd >= 50000 ? 'text-emerald' : p.reserveUsd < 1000 ? 'text-coral' : ''}">${escapeHtml(fmtUsd(p.reserveUsd))}</div>
            <div class="cell-sub">FDV ${escapeHtml(fmtUsd(p.fdvUsd))}</div>
          </td>
          <td class="num">
            <div>${escapeHtml(fmtUsd(p.volume24hUsd))}</div>
            <div class="cell-sub ${washCls}">${escapeHtml(fmtTurnoverRatio(p))}${p.txnsPerTrader ? ` · ${p.txnsPerTrader} tx/w` : ''}</div>
          </td>
          <td class="num">
            <span class="${p.fragileFdv ? 'text-amber' : ''}">${escapeHtml(fdvRatioTxt)}</span>
          </td>
          <td>${authorityBadgeHtml(p)}</td>
          <td>
            <div>${verdictBadgeHtml(p)}</div>
            <div class="cell-sub" style="margin-top:3px;">Score: ${p.forensicScore}/100</div>
          </td>
          <td>
            <div class="action-links">
              <a class="mini-link" href="${escapeHtml(p.links.geckoterminal)}" target="_blank" rel="noopener noreferrer" title="Inspect pool on GeckoTerminal">GT ↗</a>
              <a class="mini-link" href="${escapeHtml(p.links.solscanMint)}" target="_blank" rel="noopener noreferrer" title="Inspect token mint on Solscan">Solscan ↗</a>
              <a class="mini-link" href="${escapeHtml(p.links.jupiter)}" target="_blank" rel="noopener noreferrer" title="Open on Jupiter">Jup ↗</a>
              <button type="button" class="mini-link" data-embed-jump="${escapeHtml(p.poolAddress)}" title="Open this pool in Writer Embed Studio">&lt;/&gt; Embed</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');

  tbody.querySelectorAll('[data-embed-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const addr = btn.getAttribute('data-embed-jump');
      state.embedType = 'pool';
      state.embedPoolAddr = addr;
      const typeSel = document.getElementById('embed-type-select');
      const poolSel = document.getElementById('embed-pool-select');
      if (typeSel) typeSel.value = 'pool';
      if (poolSel) poolSel.value = addr;
      switchTab('embed');
      updateEmbedStudio();
    });
  });
}

function populateNarrativeSelect(sectors = []) {
  const sel = document.getElementById('narrative-filter');
  if (!sel) return;
  const current = state.narrativeFilter;
  sel.innerHTML =
    `<option value="all">All Narratives (${sectors.length})</option>` +
    sectors
      .map(
        (s) =>
          `<option value="${escapeHtml(s.id)}">${escapeHtml(s.shortName)} (${fmtPct(s.change24hPct, true)})</option>`
      )
      .join('');
  const matched = sectors.find(
    (s) =>
      String(s.id || '').toLowerCase() === current.toLowerCase() ||
      String(s.shortName || '').toLowerCase() === current.toLowerCase()
  );
  if (matched) {
    state.narrativeFilter = matched.id;
    sel.value = matched.id;
  } else {
    sel.value = 'all';
  }
}

function renderNarrativeTables(narratives = {}) {
  const allSectors = Array.isArray(narratives.sectors) ? narratives.sectors : [];
  const sectors = getFilteredNarratives(allSectors, state);
  const nTbody = document.getElementById('narrative-tbody');
  const countCaption = document.getElementById('narrative-count-caption');
  if (countCaption) {
    countCaption.textContent =
      `Showing ${sectors.length} of ${allSectors.length} Solana narrative sectors`;
  }
  if (nTbody) {
    const qBadge = {
      BREAKOUT_INFLOW: 'badge-emerald',
      STEADY_ACCUMULATION: 'badge-cyan',
      DISTRIBUTION_CHURN: 'badge-amber',
      COOLING_ROTATION: 'badge-coral',
    };
    nTbody.innerHTML = sectors
      .map((s) => {
        const isActive = state.narrativeFilter === s.id;
        return `
        <tr class="clickable-row ${isActive ? 'active-row' : ''}" data-narrative-row="${escapeHtml(s.id)}">
          <td>
            <a href="${escapeHtml(s.coingeckoUrl)}" target="_blank" rel="noopener noreferrer" class="cell-primary">${escapeHtml(s.shortName)} ↗</a>
            <div class="cell-sub">${escapeHtml(s.thesis)}</div>
          </td>
          <td class="num">${escapeHtml(fmtUsd(s.marketCapUsd))}</td>
          <td class="num">${fmtPct(s.sectorSharePct)}</td>
          <td class="num ${s.change24hPct >= 0 ? 'text-emerald' : 'text-coral'}">${fmtPct(s.change24hPct, true)}</td>
          <td class="num">${fmtPct(s.velocityPct)}</td>
          <td><span class="badge ${qBadge[s.quadrant] || 'badge-neutral'}">${escapeHtml(s.quadrantLabel)}</span></td>
        </tr>
      `;
      })
      .join('');

    nTbody.querySelectorAll('[data-narrative-row]').forEach((tr) => {
      tr.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const clicked = tr.getAttribute('data-narrative-row');
        state.narrativeFilter = state.narrativeFilter === clicked ? 'all' : clicked;
        const sel = document.getElementById('narrative-filter');
        if (sel) sel.value = state.narrativeFilter;
        renderNarrativeTables(state.snapshot?.narratives || {});
        syncUrlQueryParams();
      });
    });
  }

  const gainersTbody = document.getElementById('movers-gainers-tbody');
  if (gainersTbody) {
    gainersTbody.innerHTML = (narratives.topGainers || [])
      .map(
        (c) => `
        <tr>
          <td>
            <a href="${escapeHtml(c.coingeckoUrl)}" target="_blank" rel="noopener noreferrer" class="cell-primary">${escapeHtml(c.symbol)}</a>
            <span class="cell-sub"> · ${escapeHtml(c.name)}</span>
          </td>
          <td class="num">${escapeHtml(fmtPrice(c.priceUsd))}</td>
          <td class="num ${c.change24hPct >= 0 ? 'text-emerald' : 'text-coral'}">${fmtPct(c.change24hPct, true)}</td>
          <td class="num">${escapeHtml(fmtUsd(c.marketCapUsd))}</td>
          <td class="num">${escapeHtml(fmtUsd(c.volume24hUsd))}</td>
        </tr>
      `
      )
      .join('');
  }

  const turnTbody = document.getElementById('movers-turnover-tbody');
  if (turnTbody) {
    turnTbody.innerHTML = (narratives.topTurnoverMovers || [])
      .map(
        (c) => `
        <tr>
          <td>
            <a href="${escapeHtml(c.coingeckoUrl)}" target="_blank" rel="noopener noreferrer" class="cell-primary">${escapeHtml(c.symbol)}</a>
            <span class="cell-sub"> · ${escapeHtml(c.name)}</span>
          </td>
          <td class="num text-cyan">${fmtPct(c.turnoverPct)}</td>
          <td class="num">${escapeHtml(fmtUsd(c.volume24hUsd))}</td>
          <td class="num">${escapeHtml(fmtUsd(c.marketCapUsd))}</td>
          <td class="num ${c.change24hPct >= 0 ? 'text-emerald' : 'text-coral'}">${fmtPct(c.change24hPct, true)}</td>
        </tr>
      `
      )
      .join('');
  }
}

function populateEmbedPoolPicker(pools = []) {
  const sel = document.getElementById('embed-pool-select');
  if (!sel) return;
  if (!state.embedPoolAddr && pools.length > 0) {
    const cleanSurvivor =
      pools.find((p) => p.verdict === 'HIGH_CONVICTION_SURVIVOR') ||
      pools.find((p) => p.pairClass === 'longtail') ||
      pools[0];
    state.embedPoolAddr = cleanSurvivor.poolAddress;
  }
  sel.innerHTML = pools
    .slice(0, 80)
    .map(
      (p) =>
        `<option value="${escapeHtml(p.poolAddress)}">${escapeHtml(p.name)} (${escapeHtml(p.dexLabel)} · ${escapeHtml(fmtUsd(p.reserveUsd))} liq)</option>`
    )
    .join('');
  if (state.embedPoolAddr) sel.value = state.embedPoolAddr;
}

function updateEmbedStudio() {
  const wrap = document.getElementById('embed-pool-picker-wrap');
  if (wrap) wrap.classList.toggle('hidden', state.embedType !== 'pool');

  const isLocalHost =
    window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
  const baseUrl = isLocalHost
    ? state.snapshot?.liveUrl || 'https://xgbtxy.github.io/solana-longtail-observatory/'
    : new URL('./', window.location.href).href.split('?')[0];
  const query =
    state.embedType === 'pool'
      ? `?embed=pool&addr=${encodeURIComponent(state.embedPoolAddr)}`
      : `?embed=${encodeURIComponent(state.embedType)}`;
  const fullEmbedUrl = `${baseUrl}${query}`;
  const heightPx = state.embedType === 'pool' ? 370 : 520;

  const iframeCode = `<iframe src="${fullEmbedUrl}" width="100%" height="${heightPx}" style="border:0;border-radius:12px;overflow:hidden;background:#0b1220;" loading="lazy" title="Solana Long-Tail Observatory (${state.embedType}) — Data by CoinGecko API"></iframe>`;

  const urlInput = document.getElementById('embed-url-output');
  const iframeInput = document.getElementById('embed-iframe-output');
  const openBtn = document.getElementById('btn-open-embed-tab');
  const preview = document.getElementById('embed-live-preview');

  if (urlInput) urlInput.value = fullEmbedUrl;
  if (iframeInput) iframeInput.value = iframeCode;
  if (openBtn) openBtn.href = `./${query}`;
  if (preview) preview.innerHTML = buildEmbedCardHtml(state.embedType, state.embedPoolAddr);
}

function renderDataStories(stories) {
  if (!stories) return;
  const threadList = document.getElementById('x-thread-list');
  if (threadList) {
    threadList.innerHTML = stories.xThread
      .map(
        (tweet, idx) => `
        <div class="tweet-card">
          <div class="tweet-meta">
            <span>POST ${idx + 1} OF ${stories.xThread.length} · ${tweet.length} chars</span>
            <button type="button" class="mini-link" data-copy-tweet="${idx}">Copy Post</button>
          </div>
          <p class="tweet-body">${escapeHtml(tweet)}</p>
        </div>
      `
      )
      .join('');

    threadList.querySelectorAll('[data-copy-tweet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-copy-tweet'));
        copyText(stories.xThread[i], `Copied Post ${i + 1}/${stories.xThread.length}`);
      });
    });
  }

  const tgBox = document.getElementById('tg-digest-box');
  if (tgBox) tgBox.textContent = stories.telegramDigest;

  const mdBox = document.getElementById('md-brief-box');
  if (mdBox) mdBox.textContent = stories.markdownBrief;
}

/**
 * SVG & 2x Retina PNG Download Helpers
 */
function exportSvgById(svgId, filenameBase) {
  const svgEl = document.getElementById(svgId);
  if (!svgEl) {
    showToast('Chart SVG not active on this card');
    return;
  }
  const xml = new XMLSerializer().serializeToString(svgEl);
  const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, `${filenameBase}.svg`);
  showToast(`Downloaded ${filenameBase}.svg`);
}

function exportPngById(svgId, filenameBase) {
  const svgEl = document.getElementById(svgId);
  if (!svgEl) {
    showToast('Chart SVG not active on this card');
    return;
  }
  const viewBox = svgEl.viewBox?.baseVal;
  const w = viewBox?.width || 860;
  const h = viewBox?.height || 430;
  const scale = 2;

  const xml = new XMLSerializer().serializeToString(svgEl);
  const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = w * scale;
    canvas.height = h * scale;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#080e1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    canvas.toBlob((pngBlob) => {
      if (pngBlob) {
        triggerDownload(pngBlob, `${filenameBase}.png`);
        showToast(`Downloaded 2x Retina ${filenameBase}.png`);
      }
    }, 'image/png');
  };
  img.src = url;
}

function triggerDownload(blob, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}

function switchTab(tabName, { syncUrl = true } = {}) {
  const nextTab = VALID_TABS.has(tabName) ? tabName : 'survival';
  state.activeTab = nextTab;
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const active = btn.getAttribute('data-tab') === nextTab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  ['survival', 'narratives', 'embed', 'story'].forEach((id) => {
    document.getElementById(`panel-${id}`)?.classList.toggle('hidden', id !== nextTab);
  });
  if (syncUrl) {
    syncUrlQueryParams();
  }
}

/**
 * Live Browser-Side CoinGecko / GeckoTerminal + Solana RPC Refresh
 */
async function refreshLiveFromBrowser() {
  const btn = document.getElementById('btn-live-refresh');
  const lbl = document.getElementById('btn-live-refresh-label');
  if (!btn || !lbl) return;

  btn.disabled = true;
  lbl.textContent = 'Syncing CoinGecko…';

  try {
    const feeds = [
      ['trending', 'https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?include=base_token,quote_token,dex&page=1'],
      ['new_pools', 'https://api.geckoterminal.com/api/v2/networks/solana/new_pools?include=base_token,quote_token,dex&page=1'],
      ['dex:pumpswap', 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/pumpswap/pools?include=base_token,quote_token,dex&page=1'],
      ['dex:pump-fun', 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/pump-fun/pools?include=base_token,quote_token,dex&page=1'],
      ['dex:raydium', 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/raydium/pools?include=base_token,quote_token,dex&page=1'],
      ['dex:meteora', 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/meteora/pools?include=base_token,quote_token,dex&page=1'],
      ['dex:orca', 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/orca/pools?include=base_token,quote_token,dex&page=1'],
    ];

    const tokenMap = new Map();
    const poolMap = new Map();

    for (const [key, url] of feeds) {
      const res = await fetch(url, { headers: { Accept: 'application/json;version=20230203' } });
      if (!res.ok) continue;
      const json = await res.json();
      for (const inc of json.included || []) {
        if (inc?.type === 'token' && inc?.id) tokenMap.set(inc.id, inc.attributes || {});
      }
      for (const p of json.data || []) {
        const addr = p?.attributes?.address || stripSolanaPrefix(p?.id);
        if (!addr) continue;
        if (poolMap.has(addr)) {
          poolMap.get(addr).sources.push(key);
        } else {
          poolMap.set(addr, { ...p, sources: [key] });
        }
      }
      await new Promise((r) => setTimeout(r, 350));
    }

    if (poolMap.size === 0) {
      throw new Error('Rate-limited by public endpoint; wait 30s and retry');
    }

    // Seed authority map from existing snapshot so browser CORS restrictions on public Solana RPC never erase verified mint checks
    const authMap = new Map();
    for (const oldPool of state.snapshot?.pools || []) {
      if (oldPool.subjectMint && oldPool.authority?.checked) {
        authMap.set(oldPool.subjectMint, oldPool.authority);
      }
    }

    const rawPools = Array.from(poolMap.values());
    const uncachedMints = [];
    for (const rp of rawPools) {
      const bId = rp?.relationships?.base_token?.data?.id;
      const qId = rp?.relationships?.quote_token?.data?.id;
      const bTok = bId ? tokenMap.get(bId) : null;
      const qTok = qId ? tokenMap.get(qId) : null;
      if (bTok) {
        rp.baseSymbol = bTok.symbol;
        rp.baseTokenName = bTok.name;
        rp.baseMint = bTok.address || stripSolanaPrefix(bId);
      }
      if (qTok) {
        rp.quoteSymbol = qTok.symbol;
        rp.quoteMint = qTok.address || stripSolanaPrefix(qId);
      }
      const bMint = rp.baseMint || stripSolanaPrefix(bId);
      const qMint = rp.quoteMint || stripSolanaPrefix(qId);
      const subj =
        CANONICAL_MAJOR_MINTS.has(bMint) && !CANONICAL_MAJOR_MINTS.has(qMint) && qMint
          ? qMint
          : bMint;
      if (subj && !authMap.has(subj)) uncachedMints.push(subj);
    }

    // Attempt live Solana RPC check for newly discovered mints
    if (uncachedMints.length > 0) {
      try {
        const uniqueNew = Array.from(new Set(uncachedMints)).slice(0, 90);
        const rpcRes = await fetch('https://api.mainnet-beta.solana.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: 'getMultipleAccounts',
            params: [uniqueNew, { encoding: 'jsonParsed', commitment: 'confirmed' }],
          }),
        });
        if (rpcRes.ok) {
          const rpcJson = await rpcRes.json();
          const vals = rpcJson?.result?.value || [];
          uniqueNew.forEach((m, idx) => authMap.set(m, parseMintAccount(m, vals[idx])));
        }
      } catch {
        // Public mainnet RPC may block browser Origin headers; cached RPC checks preserved
      }
    }

    let narratives = state.snapshot?.narratives;
    try {
      const [catRes, mktRes] = await Promise.all([
        fetch('https://api.coingecko.com/api/v3/coins/categories'),
        fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&category=solana-ecosystem&order=market_cap_desc&per_page=35&page=1&sparkline=false&price_change_percentage=24h,7d'),
      ]);
      if (catRes.ok && mktRes.ok) {
        narratives = computeNarrativeRotation(await catRes.json(), await mktRes.json());
      }
    } catch {
      // Keep snapshot narratives if rate-limited
    }

    const nowMs = Date.now();
    const pools = rawPools
      .map((p) => computePoolMetrics(p, authMap, nowMs))
      .sort((a, b) => b.volume24hUsd - a.volume24hUsd);
    const survivalMatrix = computeSurvivalMatrix(pools);
    const summary = computeObservatorySummary(pools, survivalMatrix, narratives);

    state.snapshot = {
      ...state.snapshot,
      generatedAt: new Date(nowMs).toISOString(),
      summary,
      survivalMatrix,
      narratives,
      pools,
    };

    renderObservatory();
    showToast(`Refreshed live: ${pools.length} Solana pools via CoinGecko API`);
  } catch (err) {
    showToast(`Live refresh note: ${err.message}`);
  } finally {
    btn.disabled = false;
    lbl.textContent = 'Refresh Live API';
  }
}

function wireEvents() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  document.getElementById('btn-reset-dex')?.addEventListener('click', () => {
    state.dexFilter = 'all';
    const sel = document.getElementById('pool-dex-filter');
    if (sel) sel.value = 'all';
    renderVenueMatrix(state.snapshot?.survivalMatrix || []);
    renderPoolTable();
    syncUrlQueryParams();
  });

  document.getElementById('pool-search')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderPoolTable();
    if (state.snapshot?.narratives) renderNarrativeTables(state.snapshot.narratives);
    syncUrlQueryParams();
  });

  document.getElementById('pool-dex-filter')?.addEventListener('change', (e) => {
    state.dexFilter = e.target.value;
    renderVenueMatrix(state.snapshot?.survivalMatrix || []);
    renderPoolTable();
    syncUrlQueryParams();
  });

  document.getElementById('pool-verdict-filter')?.addEventListener('change', (e) => {
    state.verdictFilter = e.target.value;
    renderPoolTable();
    syncUrlQueryParams();
  });

  document.getElementById('pool-sort')?.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderPoolTable();
    syncUrlQueryParams();
  });

  document.getElementById('btn-export-pools-csv')?.addEventListener('click', () => {
    if (!state.snapshot) return;
    const filtered = getFilteredPools(state.snapshot.pools, state);
    const csv = poolsToCsv(filtered);
    const stamp = (state.snapshot.generatedAt || '').slice(0, 10) || 'live';
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    triggerDownload(blob, `solana-observatory-pools-${stamp}.csv`);
    showToast(`Exported ${filtered.length} pools to CSV`);
  });

  document.getElementById('btn-export-pools-json')?.addEventListener('click', () => {
    if (!state.snapshot) return;
    const filtered = getFilteredPools(state.snapshot.pools, state);
    const shareUrl = buildShareUrl(getCanonicalBaseUrl(), state);
    const payload = buildFilteredJsonExport(state.snapshot, filtered, state, shareUrl);
    const stamp = (state.snapshot.generatedAt || '').slice(0, 10) || 'live';
    const blob = new Blob([`${JSON.stringify(payload, null, 2)}\n`], {
      type: 'application/json;charset=utf-8',
    });
    triggerDownload(blob, `solana-observatory-pools-${stamp}.json`);
    showToast(`Exported ${filtered.length} pools to JSON`);
  });

  document.getElementById('btn-copy-share-url')?.addEventListener('click', () => {
    const shareUrl = buildShareUrl(getCanonicalBaseUrl(), state);
    copyText(shareUrl, 'Copied shareable filtered URL');
  });

  document.getElementById('narrative-filter')?.addEventListener('change', (e) => {
    state.narrativeFilter = e.target.value;
    renderNarrativeTables(state.snapshot?.narratives || {});
    syncUrlQueryParams();
  });

  document.getElementById('btn-export-narratives-csv')?.addEventListener('click', () => {
    if (!state.snapshot?.narratives) return;
    const filtered = getFilteredNarratives(state.snapshot.narratives.sectors || [], state);
    const csv = narrativesToCsv(filtered);
    const stamp = (state.snapshot.generatedAt || '').slice(0, 10) || 'live';
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    triggerDownload(blob, `solana-observatory-narratives-${stamp}.csv`);
    showToast(`Exported ${filtered.length} narrative sectors to CSV`);
  });

  document.getElementById('btn-export-narratives-json')?.addEventListener('click', () => {
    if (!state.snapshot?.narratives) return;
    const filtered = getFilteredNarratives(state.snapshot.narratives.sectors || [], state);
    const shareUrl = buildShareUrl(getCanonicalBaseUrl(), state);
    const payload = buildFilteredNarrativesJsonExport(state.snapshot, filtered, state, shareUrl);
    const stamp = (state.snapshot.generatedAt || '').slice(0, 10) || 'live';
    const blob = new Blob([`${JSON.stringify(payload, null, 2)}\n`], {
      type: 'application/json;charset=utf-8',
    });
    triggerDownload(blob, `solana-observatory-narratives-${stamp}.json`);
    showToast(`Exported ${filtered.length} narrative sectors to JSON`);
  });

  document.getElementById('btn-copy-narrative-share-url')?.addEventListener('click', () => {
    const shareUrl = buildShareUrl(getCanonicalBaseUrl(), state);
    copyText(shareUrl, 'Copied shareable narrative URL');
  });

  document.querySelectorAll('[data-export-svg]').forEach((btn) => {
    btn.addEventListener('click', () =>
      exportSvgById(btn.getAttribute('data-export-svg'), btn.getAttribute('data-filename'))
    );
  });

  document.querySelectorAll('[data-export-png]').forEach((btn) => {
    btn.addEventListener('click', () =>
      exportPngById(btn.getAttribute('data-export-png'), btn.getAttribute('data-filename'))
    );
  });

  document.getElementById('embed-type-select')?.addEventListener('change', (e) => {
    state.embedType = e.target.value;
    updateEmbedStudio();
  });

  document.getElementById('embed-pool-select')?.addEventListener('change', (e) => {
    state.embedPoolAddr = e.target.value;
    updateEmbedStudio();
  });

  document.getElementById('btn-copy-embed-url')?.addEventListener('click', () => {
    copyText(document.getElementById('embed-url-output').value, 'Copied direct embed URL');
  });

  document.getElementById('btn-copy-iframe')?.addEventListener('click', () => {
    copyText(document.getElementById('embed-iframe-output').value, 'Copied <iframe> embed snippet');
  });

  document.getElementById('btn-embed-dl-svg')?.addEventListener('click', () => {
    exportSvgById('svg-embed-active', `solana-observatory-${state.embedType}`);
  });

  document.getElementById('btn-embed-dl-png')?.addEventListener('click', () => {
    exportPngById('svg-embed-active', `solana-observatory-${state.embedType}`);
  });

  document.getElementById('btn-copy-thread')?.addEventListener('click', () => {
    if (state.stories) copyText(state.stories.xThreadText, 'Copied full 5-post X thread');
  });

  document.getElementById('btn-copy-tg')?.addEventListener('click', () => {
    if (state.stories) copyText(state.stories.telegramDigest, 'Copied Telegram channel digest');
  });

  document.getElementById('btn-copy-md')?.addEventListener('click', () => {
    if (state.stories) copyText(state.stories.markdownBrief, 'Copied Markdown research brief');
  });

  document.getElementById('btn-download-md')?.addEventListener('click', () => {
    if (!state.stories) return;
    const blob = new Blob([state.stories.markdownBrief], { type: 'text/markdown;charset=utf-8' });
    triggerDownload(blob, 'solana-longtail-daily-story.md');
    showToast('Downloaded solana-longtail-daily-story.md');
  });

  document.getElementById('btn-live-refresh')?.addEventListener('click', refreshLiveFromBrowser);
}

function hydrateStateFromUrl() {
  if (typeof window === 'undefined') return;
  const parsed = parseUrlState(window.location.search);
  state.activeTab = parsed.tab;
  state.dexFilter = parsed.dex;
  state.verdictFilter = parsed.verdict;
  state.sortBy = parsed.sort;
  state.searchQuery = parsed.q;
  state.narrativeFilter = parsed.narrative;

  const searchEl = document.getElementById('pool-search');
  const verdictEl = document.getElementById('pool-verdict-filter');
  const sortEl = document.getElementById('pool-sort');
  if (searchEl) searchEl.value = state.searchQuery;
  if (verdictEl) verdictEl.value = state.verdictFilter;
  if (sortEl) sortEl.value = state.sortBy;
}

async function boot() {
  hydrateStateFromUrl();
  wireEvents();
  try {
    const res = await fetch('./data/snapshot.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.snapshot = await res.json();
    renderObservatory();
    setInterval(() => updateFreshnessBanner(), 60_000);
  } catch (err) {
    const el = document.getElementById('headline-thesis');
    if (el) {
      el.textContent = `Snapshot load error (${err.message}). Run "npm run collect" to generate docs/data/snapshot.json.`;
    }
  }
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  boot();
}
