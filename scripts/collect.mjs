#!/usr/bin/env node
/**
 * Solana Long-Tail Observatory — Live CoinGecko / GeckoTerminal + Solana Mainnet RPC Collector
 * Zero external npm dependencies (Node 20+ ESM).
 *
 * Fetches:
 *  1. Live Solana pools across trending, new, and 6 major launchpad/DEX venues (GeckoTerminal / CoinGecko Onchain API)
 *  2. Live Solana narrative categories & ecosystem benchmarks (CoinGecko API v3)
 *  3. Live SPL Token & Token-2022 mint/freeze authority forensics (Solana Mainnet JSON-RPC `getMultipleAccounts`)
 *
 * Writes:
 *  - docs/data/snapshot.json
 *  - docs/data/daily-story.md
 *  - docs/data/daily-story.json
 */

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Automatically honor standard HTTP_PROXY / HTTPS_PROXY env vars on Node >=22.21 if present
if (
  (process.env.HTTPS_PROXY || process.env.HTTP_PROXY) &&
  process.env.NODE_USE_ENV_PROXY !== '1' &&
  !process.execArgv.includes('--use-env-proxy') &&
  process.allowedNodeEnvironmentFlags?.has('--use-env-proxy')
) {
  const res = spawnSync(
    process.execPath,
    ['--use-env-proxy', ...process.argv.slice(1)],
    {
      stdio: 'inherit',
      env: { ...process.env, NODE_USE_ENV_PROXY: '1' },
    }
  );
  process.exit(res.status ?? 1);
}

import {
  CANONICAL_MAJOR_MINTS,
  COINGECKO_ATTRIBUTION,
  computeNarrativeRotation,
  computeObservatorySummary,
  computePoolMetrics,
  computeSurvivalMatrix,
  parseMintAccount,
  stripSolanaPrefix,
} from '../docs/lib/analytics.mjs';
import { generateStories } from '../docs/lib/story-engine.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');
const DATA_DIR = resolve(ROOT_DIR, 'docs', 'data');

function loadDotEnvIfPresent() {
  const envPath = resolve(ROOT_DIR, '.env');
  if (!existsSync(envPath)) return;
  const content = readFileSync(envPath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJsonWithRetry(url, options = {}, { retries = 4, baseDelayMs = 3000, label = url } = {}) {
  let lastErr = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20_000);
      const res = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timer);

      if (res.status === 429 || res.status >= 500) {
        const retryAfter = Number(res.headers.get('retry-after'));
        const waitMs = Number.isFinite(retryAfter) && retryAfter > 0
          ? retryAfter * 1000
          : baseDelayMs * 2 ** attempt;
        if (attempt < retries) {
          console.warn(`[retry] ${label} HTTP ${res.status}, waiting ${waitMs}ms...`);
          await sleep(waitMs);
          continue;
        }
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status} on ${label}`);
      }
      return await res.json();
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await sleep(baseDelayMs * 2 ** attempt);
      }
    }
  }
  throw lastErr || new Error(`Failed to fetch ${label}`);
}

function buildCoinGeckoConfig() {
  const proKey = (process.env.COINGECKO_PRO_API_KEY || '').trim();
  const demoKey = (process.env.COINGECKO_DEMO_API_KEY || '').trim();

  if (proKey) {
    return {
      tier: 'pro',
      cgBaseUrl: 'https://pro-api.coingecko.com/api/v3',
      cgHeaders: {
        Accept: 'application/json',
        'x-cg-pro-api-key': proKey,
      },
    };
  }

  if (demoKey) {
    return {
      tier: 'demo',
      cgBaseUrl: 'https://api.coingecko.com/api/v3',
      cgHeaders: {
        Accept: 'application/json',
        'x-cg-demo-api-key': demoKey,
      },
    };
  }

  return {
    tier: 'public',
    cgBaseUrl: 'https://api.coingecko.com/api/v3',
    cgHeaders: {
      Accept: 'application/json',
    },
  };
}

const GT_HEADERS = {
  Accept: 'application/json;version=20230203',
};

const POOL_SOURCES = [
  { key: 'trending', url: 'https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?include=base_token,quote_token,dex&page=1' },
  { key: 'new_pools', url: 'https://api.geckoterminal.com/api/v2/networks/solana/new_pools?include=base_token,quote_token,dex&page=1' },
  { key: 'dex:pumpswap', url: 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/pumpswap/pools?include=base_token,quote_token,dex&page=1' },
  { key: 'dex:pump-fun', url: 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/pump-fun/pools?include=base_token,quote_token,dex&page=1' },
  { key: 'dex:raydium', url: 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/raydium/pools?include=base_token,quote_token,dex&page=1' },
  { key: 'dex:raydium-clmm', url: 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/raydium-clmm/pools?include=base_token,quote_token,dex&page=1' },
  { key: 'dex:meteora', url: 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/meteora/pools?include=base_token,quote_token,dex&page=1' },
  { key: 'dex:orca', url: 'https://api.geckoterminal.com/api/v2/networks/solana/dexes/orca/pools?include=base_token,quote_token,dex&page=1' },
];

async function collectSolanaPools(cgConfig) {
  const tokenMetaMap = new Map();
  const rawPoolMap = new Map();
  const feedStats = [];

  // Optional CoinGecko Pro / Analyst megafilter enrichment when COINGECKO_PRO_API_KEY is configured
  if (cgConfig.tier === 'pro') {
    try {
      const megaUrl = `${cgConfig.cgBaseUrl}/onchain/networks/solana/pools/megafilter?include=base_token,quote_token,dex&page=1`;
      const megaJson = await fetchJsonWithRetry(
        megaUrl,
        { headers: cgConfig.cgHeaders },
        { label: 'coingecko-pro:megafilter' }
      );
      ingestPoolPayload(megaJson, 'cg_megafilter', tokenMetaMap, rawPoolMap);
      feedStats.push({ source: 'cg_megafilter', count: megaJson?.data?.length || 0 });
      await sleep(350);
    } catch (err) {
      console.warn(`[warn] Optional Pro megafilter skipped: ${err.message}`);
    }
  }

  for (const src of POOL_SOURCES) {
    try {
      const payload = await fetchJsonWithRetry(
        src.url,
        { headers: GT_HEADERS },
        { label: src.key }
      );
      const count = Array.isArray(payload?.data) ? payload.data.length : 0;
      ingestPoolPayload(payload, src.key, tokenMetaMap, rawPoolMap);
      feedStats.push({ source: src.key, count });
    } catch (err) {
      console.warn(`[warn] Feed ${src.key} skipped after retries: ${err.message}`);
      feedStats.push({ source: src.key, count: 0, skipped: true });
    }
    await sleep(2300); // Polite pacing well within public 30 req/min allowance
  }

  const minPools = Math.max(1, Number.parseInt(process.env.MIN_POOLS_THRESHOLD || '40', 10) || 40);
  if (rawPoolMap.size < minPools) {
    throw new Error(`Insufficient live pools collected (${rawPoolMap.size} < ${minPools})`);
  }

  // Enrich raw pools with token symbols/names from `included`
  for (const entry of rawPoolMap.values()) {
    const baseId = entry?.relationships?.base_token?.data?.id;
    const quoteId = entry?.relationships?.quote_token?.data?.id;
    const baseTok = baseId ? tokenMetaMap.get(baseId) : null;
    const quoteTok = quoteId ? tokenMetaMap.get(quoteId) : null;
    if (baseTok) {
      entry.baseSymbol = baseTok.symbol || entry.baseSymbol;
      entry.baseTokenName = baseTok.name || entry.baseTokenName;
      entry.baseMint = baseTok.address || stripSolanaPrefix(baseId);
    }
    if (quoteTok) {
      entry.quoteSymbol = quoteTok.symbol || entry.quoteSymbol;
      entry.quoteMint = quoteTok.address || stripSolanaPrefix(quoteId);
    }
  }

  return { rawPools: Array.from(rawPoolMap.values()), feedStats };
}

function ingestPoolPayload(payload, sourceKey, tokenMetaMap, rawPoolMap) {
  if (Array.isArray(payload?.included)) {
    for (const item of payload.included) {
      if (item?.type === 'token' && item?.id) {
        tokenMetaMap.set(item.id, item.attributes || {});
      }
    }
  }

  if (!Array.isArray(payload?.data)) return;
  for (const pool of payload.data) {
    const addr = pool?.attributes?.address || stripSolanaPrefix(pool?.id);
    if (!addr) continue;
    const existing = rawPoolMap.get(addr);
    if (existing) {
      if (!existing.sources.includes(sourceKey)) {
        existing.sources.push(sourceKey);
      }
    } else {
      rawPoolMap.set(addr, {
        ...pool,
        sources: [sourceKey],
      });
    }
  }
}

async function auditMintsOnSolanaRpc(mintAddresses, rpcUrl) {
  const authorityMap = new Map();
  const uniqueMints = Array.from(new Set(mintAddresses.filter(Boolean)));
  const chunkSize = 90; // Solana mainnet RPC supports up to 100 pubkeys per getMultipleAccounts call

  for (let i = 0; i < uniqueMints.length; i += chunkSize) {
    const batch = uniqueMints.slice(i, i + chunkSize);
    const body = JSON.stringify({
      jsonrpc: '2.0',
      id: Math.floor(i / chunkSize) + 1,
      method: 'getMultipleAccounts',
      params: [batch, { encoding: 'jsonParsed', commitment: 'confirmed' }],
    });

    const rpcJson = await fetchJsonWithRetry(
      rpcUrl,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      },
      { label: `solana-rpc:batch-${Math.floor(i / chunkSize) + 1}` }
    );

    const accounts = rpcJson?.result?.value;
    if (!Array.isArray(accounts)) {
      throw new Error(`Unexpected Solana RPC response: ${JSON.stringify(rpcJson?.error || {})}`);
    }

    for (let idx = 0; idx < batch.length; idx++) {
      const mint = batch[idx];
      authorityMap.set(mint, parseMintAccount(mint, accounts[idx]));
    }

    if (i + chunkSize < uniqueMints.length) {
      await sleep(300);
    }
  }

  return authorityMap;
}

async function collectCoinGeckoNarratives(cgConfig) {
  const categoriesUrl = `${cgConfig.cgBaseUrl}/coins/categories`;
  const categories = await fetchJsonWithRetry(
    categoriesUrl,
    { headers: cgConfig.cgHeaders },
    { label: 'coingecko:categories' }
  );

  await sleep(550);

  const marketsUrl =
    `${cgConfig.cgBaseUrl}/coins/markets?vs_currency=usd&category=solana-ecosystem` +
    `&order=market_cap_desc&per_page=40&page=1&sparkline=false&price_change_percentage=24h,7d`;
  const ecosystemCoins = await fetchJsonWithRetry(
    marketsUrl,
    { headers: cgConfig.cgHeaders },
    { label: 'coingecko:solana-ecosystem-markets' }
  );

  return {
    categories: Array.isArray(categories) ? categories : [],
    ecosystemCoins: Array.isArray(ecosystemCoins) ? ecosystemCoins : [],
  };
}

export function validateSnapshotData(snapshot, thresholds = {}) {
  const minPools = thresholds.minPools ?? 40;
  const minRpcChecked = thresholds.minRpcChecked ?? 15;
  const minNarratives = thresholds.minNarratives ?? 5;
  const reasons = [];

  if (!snapshot || typeof snapshot !== 'object') {
    return { ok: false, reasons: ['Snapshot payload is not an object'] };
  }
  const pools = Array.isArray(snapshot.pools) ? snapshot.pools : [];
  if (pools.length < minPools) {
    reasons.push(`Pool count ${pools.length} below minimum threshold ${minPools}`);
  }
  const rpcCount = Number(snapshot.summary?.solRpcCheckedCount ?? 0);
  if (!Number.isFinite(rpcCount) || rpcCount < minRpcChecked) {
    reasons.push(`Solana RPC audited mint count ${rpcCount} below minimum threshold ${minRpcChecked}`);
  }
  const sectors = Array.isArray(snapshot.narratives?.sectors) ? snapshot.narratives.sectors : [];
  if (sectors.length < minNarratives) {
    reasons.push(`Narrative sector count ${sectors.length} below minimum threshold ${minNarratives}`);
  }
  for (const p of pools) {
    if (typeof p?.poolAddress !== 'string' || p.poolAddress.length < 20) {
      reasons.push(`Invalid poolAddress encountered: ${String(p?.poolAddress)}`);
      break;
    }
    if (!Number.isFinite(p.reserveUsd) || p.reserveUsd < 0 || !Number.isFinite(p.volume24hUsd) || p.volume24hUsd < 0) {
      reasons.push(`Non-finite numeric pool metrics encountered on ${p.poolAddress}`);
      break;
    }
  }
  return { ok: reasons.length === 0, reasons };
}

function writeFileAtomic(targetPath, content) {
  const tmpPath = `${targetPath}.tmp-${process.pid}-${Date.now()}`;
  writeFileSync(tmpPath, content, 'utf8');
  renameSync(tmpPath, targetPath);
}

export async function runCollection() {
  loadDotEnvIfPresent();
  const cgConfig = buildCoinGeckoConfig();
  const solanaRpcUrl = (process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com').trim();
  const startedAt = new Date();

  console.log(`[observatory] Starting live collection (CoinGecko mode: ${cgConfig.tier})...`);

  const { rawPools, feedStats } = await collectSolanaPools(cgConfig);
  console.log(`[observatory] Collected ${rawPools.length} unique live Solana pools across ${feedStats.length} feeds.`);

  // Extract subject mints for Solana Mainnet RPC authority forensics
  const subjectMints = [];
  for (const rawPool of rawPools) {
    const baseMint = rawPool.baseMint || stripSolanaPrefix(rawPool?.relationships?.base_token?.data?.id);
    const quoteMint = rawPool.quoteMint || stripSolanaPrefix(rawPool?.relationships?.quote_token?.data?.id);
    const subjectMint =
      CANONICAL_MAJOR_MINTS.has(baseMint) && !CANONICAL_MAJOR_MINTS.has(quoteMint) && quoteMint
        ? quoteMint
        : baseMint;
    if (subjectMint) subjectMints.push(subjectMint);
  }

  const authorityMap = await auditMintsOnSolanaRpc(subjectMints, solanaRpcUrl);
  console.log(`[observatory] Audited ${authorityMap.size} unique SPL / Token-2022 mints on Solana Mainnet RPC.`);

  const { categories, ecosystemCoins } = await collectCoinGeckoNarratives(cgConfig);

  const nowMs = Date.now();
  const generatedAt = new Date(nowMs).toISOString();

  const pools = rawPools
    .map((p) => computePoolMetrics(p, authorityMap, nowMs))
    .sort((a, b) => b.volume24hUsd - a.volume24hUsd);

  const survivalMatrix = computeSurvivalMatrix(pools);
  const narratives = computeNarrativeRotation(categories, ecosystemCoins);
  const summary = computeObservatorySummary(pools, survivalMatrix, narratives);

  const snapshot = {
    schemaVersion: '1.0.0',
    generatedAt,
    liveUrl: 'https://xgbtxy.github.io/solana-longtail-observatory/',
    attribution: COINGECKO_ATTRIBUTION,
    dataSources: {
      coingeckoApiTier: cgConfig.tier,
      geckoterminalEndpoints: POOL_SOURCES.map((s) => s.key),
      coingeckoEndpoints: ['/api/v3/coins/categories', '/api/v3/coins/markets?category=solana-ecosystem'],
      solanaRpcMethod: 'getMultipleAccounts (jsonParsed, confirmed)',
      collectionDurationMs: Date.now() - startedAt.getTime(),
      feedStats,
    },
    summary,
    survivalMatrix,
    narratives,
    pools,
  };

  const minPools = Math.max(1, Number.parseInt(process.env.MIN_POOLS_THRESHOLD || '40', 10) || 40);
  const validation = validateSnapshotData(snapshot, { minPools });
  if (!validation.ok) {
    throw new Error(`Snapshot safety guard aborted write: ${validation.reasons.join('; ')}`);
  }

  const stories = generateStories(snapshot);
  const snapshotJsonText = `${JSON.stringify(snapshot, null, 2)}\n`;
  const storyJsonText = `${JSON.stringify(stories, null, 2)}\n`;

  // Verify JSON round-trip before atomically replacing production files
  JSON.parse(snapshotJsonText);
  JSON.parse(storyJsonText);

  mkdirSync(DATA_DIR, { recursive: true });
  writeFileAtomic(resolve(DATA_DIR, 'snapshot.json'), snapshotJsonText);
  writeFileAtomic(resolve(DATA_DIR, 'daily-story.md'), stories.markdownBrief);
  writeFileAtomic(resolve(DATA_DIR, 'daily-story.json'), storyJsonText);

  console.log(
    `[observatory] Snapshot saved -> docs/data/snapshot.json & docs/data/daily-story.md ` +
      `(pools=${summary.totalPools}, rpc_checked=${summary.solRpcCheckedCount}, narratives=${summary.narrativeCount}, wash_anomalies=${summary.washAnomalyCount})`
  );

  return { snapshot, stories };
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('collect.mjs')) {
  runCollection().catch((err) => {
    console.error(`[observatory] Collection failed: ${err.message}`);
    process.exit(1);
  });
}
