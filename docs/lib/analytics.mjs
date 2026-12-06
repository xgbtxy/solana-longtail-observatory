/**
 * Solana Long-Tail Observatory — Core Forensic & Narrative Analytics Engine
 * Zero-dependency ES module shared identically across Node.js CLI, test suite, and browser UI.
 * Data by CoinGecko API (https://www.coingecko.com/en/api) + Solana Mainnet JSON-RPC.
 */

export const COINGECKO_ATTRIBUTION = Object.freeze({
  label: 'Data by CoinGecko API',
  url: 'https://www.coingecko.com/en/api',
});

export const THRESHOLDS = Object.freeze({
  WASH_VOLUME_RATIO: 15.0,
  ELEVATED_TURNOVER_RATIO: 8.0,
  FRAGILE_FDV_LIQ_RATIO: 50.0,
  SYBIL_TXNS_PER_TRADER: 25.0,
  TIER_10K: 10_000,
  TIER_50K: 50_000,
  TIER_250K: 250_000,
});

export const DEX_CATALOG = Object.freeze({
  pumpswap: { label: 'PumpSwap', group: 'Launchpad AMM', color: '#14f195' },
  'pump-fun': { label: 'Pump.fun', group: 'Bonding Curve', color: '#34d399' },
  raydium: { label: 'Raydium AMM', group: 'Standard AMM', color: '#38bdf8' },
  'raydium-clmm': { label: 'Raydium CLMM', group: 'Concentrated Liquidity', color: '#818cf8' },
  meteora: { label: 'Meteora DLMM', group: 'Dynamic Liquidity', color: '#f59e0b' },
  'meteora-damm-v2': { label: 'Meteora DAMM v2', group: 'Dynamic AMM', color: '#fbbf24' },
  'meteora-dbc': { label: 'Meteora DBC', group: 'Bonding Curve', color: '#fb923c' },
  orca: { label: 'Orca Whirlpool', group: 'Concentrated Liquidity', color: '#f472b6' },
});

export const CANONICAL_MAJOR_MINTS = new Set([
  'So11111111111111111111111111111111111111112', // Wrapped SOL
  'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', // Circle USDC
  'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB', // Tether USDT
  'mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So', // Marinade mSOL
  'J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn', // JitoSOL
  'bSo13r4TkiE4KumL71LsHTPpL2euBYLFx6h9HP3piy1', // BlazeStake bSOL
  'cbbtcf3aa214zXHbiAZQwf4122FBYbraNdFqgw4iMij', // Coinbase Wrapped BTC (cbBTC)
  '3NZ9JMVBmGAqocybic2c7LQCJScmgsAZ6vQqTDzcqmJh', // Wormhole Wrapped BTC (WBTC)
  '7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs', // Wormhole Wrapped ETH (WETH)
  '27G8MtK7VtTcCHkpASjSDdkWWYfoqT6ggEuKidVJidD4', // Jupiter Perps LP (JLP)
  '2u1tszSeqZ3qBWF3uNGPFc8TzMk2tdiwknnRMWGWjGWH', // Global Dollar (USDG)
  'USD1ttGY1N17NEEHLmELoaybftRBUSErhqYiQzvEmuB', // World Liberty USD1
  '2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo', // PayPal USD (PYUSD)
  'USDSwr9ApdHk5bvJKMjzff41FfuX8bSxdKcR81vTwcA', // Sky USDS
]);

export const STABLECOIN_IDS = new Set([
  'tether',
  'usd-coin',
  'paypal-usd',
  'first-digital-usd',
  'usds',
  'dai',
  'frax',
  'ondo-us-dollar-yield',
]);

export const SOLANA_NARRATIVE_CATALOG = Object.freeze({
  'solana-meme-coins': {
    shortName: 'Solana Meme',
    thesis: 'High-beta retail attention & viral community tokens on Solana',
  },
  'pump-fun': {
    shortName: 'Pump.fun Ecosystem',
    thesis: 'Bonding-curve graduations & PumpSwap survivor cohorts',
  },
  'ai-agents': {
    shortName: 'AI Agents',
    thesis: 'Autonomous agent tokens, inference rails & agentic workflows',
  },
  'ai-agent-launchpad': {
    shortName: 'AI Agent Launchpads',
    thesis: 'Agent launchpad ecosystems & tokenized model ownership',
  },
  depin: {
    shortName: 'DePIN',
    thesis: 'Decentralized wireless, GPU compute, mapping & sensor networks',
  },
  'real-world-assets-rwa': {
    shortName: 'Real World Assets (RWA)',
    thesis: 'Tokenized T-bills, institutional credit & onchain yield',
  },
  'decentralized-exchange': {
    shortName: 'DEX & AMM Venues',
    thesis: 'Spot CLMM/DLMM liquidity engines & swap fee accrual',
  },
  'dex-aggregator': {
    shortName: 'DEX Aggregators',
    thesis: 'Orderflow routing, meta-aggregation & execution layers',
  },
  'liquid-staking': {
    shortName: 'Liquid Staking (LST)',
    thesis: 'Staked SOL collateral, validator yield & DeFi composability',
  },
  'liquid-staking-tokens': {
    shortName: 'LST Governance',
    thesis: 'Governance & fee-switch tokens backing liquid staking protocols',
  },
  'solana-ecosystem': {
    shortName: 'Solana Ecosystem',
    thesis: 'Broad Solana L1 application & infrastructure token basket',
  },
});

export function toFiniteNumber(val, fallback = 0) {
  if (val === null || val === undefined || val === '') return fallback;
  const num = Number(val);
  return Number.isFinite(num) ? num : fallback;
}

export function roundTo(val, digits = 2) {
  if (val === null || val === undefined || !Number.isFinite(val)) return null;
  const factor = 10 ** digits;
  return Math.round(val * factor) / factor;
}

export function median(values) {
  const nums = values.filter((v) => typeof v === 'number' && Number.isFinite(v)).sort((a, b) => a - b);
  if (nums.length === 0) return 0;
  const mid = Math.floor(nums.length / 2);
  return nums.length % 2 === 0 ? (nums[mid - 1] + nums[mid]) / 2 : nums[mid];
}

export function formatDexLabel(dexId) {
  if (!dexId) return 'Unknown DEX';
  if (DEX_CATALOG[dexId]) return DEX_CATALOG[dexId].label;
  return String(dexId)
    .split(/[-_]/g)
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
    .join(' ');
}

export function stripSolanaPrefix(rawId) {
  if (!rawId || typeof rawId !== 'string') return '';
  return rawId.startsWith('solana_') ? rawId.slice('solana_'.length) : rawId;
}

/**
 * Parses a Solana `getMultipleAccounts` (`jsonParsed`) account entry for an SPL Token or Token-2022 mint.
 */
export function parseMintAccount(mintAddress, rpcAccount) {
  if (!mintAddress) {
    return {
      mintAddress: '',
      checked: false,
      program: 'unknown',
      mintAuthority: null,
      freezeAuthority: null,
      mintRevoked: null,
      freezeRevoked: null,
      decimals: null,
      riskyExtensions: [],
      authorityStatus: 'UNVERIFIED',
    };
  }

  if (!rpcAccount || typeof rpcAccount !== 'object') {
    return {
      mintAddress,
      checked: false,
      program: 'not_found',
      mintAuthority: null,
      freezeAuthority: null,
      mintRevoked: null,
      freezeRevoked: null,
      decimals: null,
      riskyExtensions: [],
      authorityStatus: 'UNVERIFIED',
    };
  }

  const owner = rpcAccount.owner || '';
  const program =
    owner === 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb'
      ? 'token-2022'
      : owner === 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'
        ? 'spl-token'
        : owner || 'unknown';

  const info = rpcAccount?.data?.parsed?.info;
  if (!info || typeof info !== 'object') {
    return {
      mintAddress,
      checked: false,
      program,
      mintAuthority: null,
      freezeAuthority: null,
      mintRevoked: null,
      freezeRevoked: null,
      decimals: null,
      riskyExtensions: [],
      authorityStatus: 'UNVERIFIED',
    };
  }

  const mintAuthority = info.mintAuthority ?? null;
  const freezeAuthority = info.freezeAuthority ?? null;
  const mintRevoked = mintAuthority === null;
  const freezeRevoked = freezeAuthority === null;

  const riskyExtensions = [];
  if (Array.isArray(info.extensions)) {
    for (const ext of info.extensions) {
      const extName = ext?.extension;
      const state = ext?.state || {};
      if (extName === 'permanentDelegate' && state.delegate) {
        riskyExtensions.push('permanentDelegate');
      } else if (extName === 'transferHook' && state.programId) {
        riskyExtensions.push('transferHook');
      } else if (extName === 'defaultAccountState' && state.state === 'frozen') {
        riskyExtensions.push('defaultFrozen');
      } else if (extName === 'transferFeeConfig') {
        const bps = toFiniteNumber(state?.newerTransferFee?.transferFeeBasisPoints, 0);
        if (bps > 0) riskyExtensions.push(`transferFee(${(bps / 100).toFixed(2)}%)`);
      }
    }
  }

  let authorityStatus = 'IMMUTABLE';
  if (!mintRevoked && !freezeRevoked) {
    authorityStatus = 'MINT_AND_FREEZE_ACTIVE';
  } else if (!mintRevoked) {
    authorityStatus = 'MINT_ACTIVE';
  } else if (!freezeRevoked) {
    authorityStatus = 'FREEZE_ACTIVE';
  } else if (riskyExtensions.length > 0) {
    authorityStatus = 'EXTENSION_NOTICE';
  }

  return {
    mintAddress,
    checked: true,
    program,
    mintAuthority,
    freezeAuthority,
    mintRevoked,
    freezeRevoked,
    decimals: typeof info.decimals === 'number' ? info.decimals : null,
    riskyExtensions,
    authorityStatus,
  };
}

/**
 * Computes transparent forensic scores and anomaly flags for a normalized Solana DEX pool.
 */
export function computePoolMetrics(rawPool, authorityMap = new Map(), nowMs = Date.now()) {
  const attrs = rawPool?.attributes || {};
  const rels = rawPool?.relationships || {};

  const poolAddress = attrs.address || stripSolanaPrefix(rawPool?.id);
  const dexId = rels?.dex?.data?.id || rawPool?.dexId || 'unknown';
  const baseMint = stripSolanaPrefix(rels?.base_token?.data?.id) || rawPool?.baseMint || '';
  const quoteMint = stripSolanaPrefix(rels?.quote_token?.data?.id) || rawPool?.quoteMint || '';

  const baseIsMajor = CANONICAL_MAJOR_MINTS.has(baseMint);
  const quoteIsMajor = CANONICAL_MAJOR_MINTS.has(quoteMint);
  const pairClass = baseIsMajor && quoteIsMajor ? 'major_pair' : 'longtail';
  const subjectMint = baseIsMajor && !quoteIsMajor && quoteMint ? quoteMint : baseMint;

  const rawName = String(attrs.name || 'UNKNOWN / SOL');
  const [rawBaseSym = 'TOKEN', rawQuoteSym = 'SOL'] = rawName.split('/').map((s) => s.trim());

  const reserveUsd = Math.max(0, toFiniteNumber(attrs.reserve_in_usd, 0));
  const volume24hUsd = Math.max(0, toFiniteNumber(attrs?.volume_usd?.h24, 0));
  const volume1hUsd = Math.max(0, toFiniteNumber(attrs?.volume_usd?.h1, 0));
  const fdvUsd = Math.max(0, toFiniteNumber(attrs.fdv_usd ?? attrs.market_cap_usd, 0));
  const marketCapUsd = attrs.market_cap_usd !== null && attrs.market_cap_usd !== undefined
    ? toFiniteNumber(attrs.market_cap_usd, null)
    : null;
  const priceUsd = toFiniteNumber(attrs.base_token_price_usd, 0);
  const priceChange1hPct = toFiniteNumber(attrs?.price_change_percentage?.h1, 0);
  const priceChange24hPct = toFiniteNumber(attrs?.price_change_percentage?.h24, 0);

  const tx24 = attrs?.transactions?.h24 || {};
  const buys24h = Math.max(0, Math.trunc(toFiniteNumber(tx24.buys, 0)));
  const sells24h = Math.max(0, Math.trunc(toFiniteNumber(tx24.sells, 0)));
  const txns24h = buys24h + sells24h;
  const buyers24h = Math.max(0, Math.trunc(toFiniteNumber(tx24.buyers, 0)));
  const sellers24h = Math.max(0, Math.trunc(toFiniteNumber(tx24.sellers, 0)));
  const uniqueTraders24h = Math.max(0, Math.trunc(toFiniteNumber(tx24.unique_traders, 0)));

  const rawWashRatio = reserveUsd > 0 ? volume24hUsd / reserveUsd : 0;
  const liquidityDrained = volume24hUsd >= 10_000 && reserveUsd < 500;
  const washRatio = Math.min(rawWashRatio, 9999.99);
  const washAnomaly = reserveUsd > 0 && rawWashRatio > THRESHOLDS.WASH_VOLUME_RATIO;
  const fdvLiquidityRatio =
    reserveUsd >= 100 && fdvUsd > 0 ? Math.min(fdvUsd / reserveUsd, 99999.99) : null;
  const fragileFdv = fdvLiquidityRatio !== null && fdvLiquidityRatio > THRESHOLDS.FRAGILE_FDV_LIQ_RATIO;
  const txnsPerTrader = uniqueTraders24h > 0 ? txns24h / uniqueTraders24h : null;
  const sybilLoopSuspect =
    washAnomaly && txnsPerTrader !== null && txnsPerTrader > THRESHOLDS.SYBIL_TXNS_PER_TRADER;

  const createdMs = attrs.pool_created_at ? Date.parse(attrs.pool_created_at) : NaN;
  const ageHours = Number.isFinite(createdMs) ? Math.max(0, (nowMs - createdMs) / 3_600_000) : null;

  let liquidityTier = 'sub_10k';
  if (reserveUsd >= THRESHOLDS.TIER_250K) liquidityTier = 'tier_250k';
  else if (reserveUsd >= THRESHOLDS.TIER_50K) liquidityTier = 'tier_50k';
  else if (reserveUsd >= THRESHOLDS.TIER_10K) liquidityTier = 'tier_10k';

  const authority =
    authorityMap.get(subjectMint) ||
    parseMintAccount(subjectMint, null);

  // Transparent 0-100 Forensic Quality Score
  let depthPts = 5;
  if (reserveUsd >= THRESHOLDS.TIER_250K) depthPts = 35;
  else if (reserveUsd >= THRESHOLDS.TIER_50K) depthPts = 26;
  else if (reserveUsd >= THRESHOLDS.TIER_10K) depthPts = 16;

  let authPts = 15; // neutral when RPC unverified
  if (pairClass === 'major_pair') {
    authPts = 30;
  } else if (authority.checked) {
    authPts = (authority.mintRevoked ? 15 : 0) + (authority.freezeRevoked ? 15 : 0);
    if (authority.riskyExtensions.length > 0) authPts = Math.max(0, authPts - 6);
  }

  let turnoverPts = 20;
  if (washRatio > 40) turnoverPts = 0;
  else if (washRatio > THRESHOLDS.WASH_VOLUME_RATIO) turnoverPts = 4;
  else if (washRatio > THRESHOLDS.ELEVATED_TURNOVER_RATIO) turnoverPts = 12;

  let backingPts = 8;
  if (fdvLiquidityRatio !== null) {
    if (fdvLiquidityRatio <= 15) backingPts = 15;
    else if (fdvLiquidityRatio <= THRESHOLDS.FRAGILE_FDV_LIQ_RATIO) backingPts = 10;
    else backingPts = 3;
  }

  const forensicScore = Math.min(100, Math.max(0, depthPts + authPts + turnoverPts + backingPts));

  let verdict = 'THIN_LIQUIDITY';
  if (pairClass === 'major_pair') {
    verdict = 'BENCHMARK_PAIR';
  } else if (liquidityDrained) {
    verdict = 'LIQUIDITY_DRAINED';
  } else if (authority.checked && (!authority.mintRevoked || !authority.freezeRevoked)) {
    verdict = 'AUTHORITY_RISK';
  } else if (sybilLoopSuspect) {
    verdict = 'WASH_LOOP_ALERT';
  } else if (washAnomaly) {
    verdict = 'WASH_ANOMALY';
  } else if (fragileFdv && reserveUsd < THRESHOLDS.TIER_50K) {
    verdict = 'FRAGILE_FDV';
  } else if (reserveUsd >= THRESHOLDS.TIER_50K) {
    verdict = 'HIGH_CONVICTION_SURVIVOR';
  } else if (reserveUsd >= THRESHOLDS.TIER_10K) {
    verdict = 'ORGANIC_SURVIVOR';
  }

  return {
    poolAddress,
    name: rawName,
    baseSymbol: rawPool?.baseSymbol || rawBaseSym,
    quoteSymbol: rawPool?.quoteSymbol || rawQuoteSym,
    baseTokenName: rawPool?.baseTokenName || rawBaseSym,
    baseMint,
    quoteMint,
    subjectMint,
    pairClass,
    dexId,
    dexLabel: formatDexLabel(dexId),
    sources: Array.isArray(rawPool?.sources) ? rawPool.sources : [],
    poolCreatedAt: attrs.pool_created_at || null,
    ageHours: roundTo(ageHours, 1),
    priceUsd,
    priceChange1hPct: roundTo(priceChange1hPct, 2),
    priceChange24hPct: roundTo(priceChange24hPct, 2),
    reserveUsd: roundTo(reserveUsd, 2),
    volume1hUsd: roundTo(volume1hUsd, 2),
    volume24hUsd: roundTo(volume24hUsd, 2),
    fdvUsd: roundTo(fdvUsd, 2),
    marketCapUsd: marketCapUsd !== null ? roundTo(marketCapUsd, 2) : null,
    washRatio: roundTo(washRatio, 2),
    liquidityDrained,
    washAnomaly,
    fdvLiquidityRatio: roundTo(fdvLiquidityRatio, 2),
    fragileFdv,
    buys24h,
    sells24h,
    txns24h,
    buyers24h,
    sellers24h,
    uniqueTraders24h,
    txnsPerTrader: roundTo(txnsPerTrader, 2),
    sybilLoopSuspect,
    liquidityTier,
    authority,
    forensicScore,
    verdict,
    links: {
      geckoterminal: `https://www.geckoterminal.com/solana/pools/${poolAddress}`,
      solscanPool: `https://solscan.io/account/${poolAddress}`,
      solscanMint: `https://solscan.io/token/${subjectMint}`,
      jupiter: `https://jup.ag/swap/SOL-${subjectMint}`,
    },
  };
}

/**
 * Aggregates pool cohorts into the Launchpad & DEX Survival Matrix.
 */
export function computeSurvivalMatrix(pools) {
  const groups = new Map();
  for (const pool of pools) {
    const key = pool.dexId || 'unknown';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(pool);
  }

  const rows = [];
  for (const [dexId, list] of groups.entries()) {
    const count = list.length;
    if (count === 0) continue;

    const tier10kCount = list.filter((p) => p.reserveUsd >= THRESHOLDS.TIER_10K).length;
    const tier50kCount = list.filter((p) => p.reserveUsd >= THRESHOLDS.TIER_50K).length;
    const tier250kCount = list.filter((p) => p.reserveUsd >= THRESHOLDS.TIER_250K).length;

    const washAnomalyCount = list.filter((p) => p.washAnomaly).length;
    const sybilLoopCount = list.filter((p) => p.sybilLoopSuspect).length;

    const longtailAudited = list.filter(
      (p) => p.pairClass === 'longtail' && p.authority && p.authority.checked
    );
    const mintRevokedCount = longtailAudited.filter((p) => p.authority.mintRevoked).length;
    const freezeRevokedCount = longtailAudited.filter((p) => p.authority.freezeRevoked).length;
    const fullHygieneCount = longtailAudited.filter(
      (p) => p.authority.mintRevoked && p.authority.freezeRevoked
    ).length;

    const totalLiquidityUsd = list.reduce((acc, p) => acc + (p.reserveUsd || 0), 0);
    const totalVolume24hUsd = list.reduce((acc, p) => acc + (p.volume24hUsd || 0), 0);
    const avgScore = list.reduce((acc, p) => acc + (p.forensicScore || 0), 0) / count;

    rows.push({
      dexId,
      dexLabel: formatDexLabel(dexId),
      dexGroup: DEX_CATALOG[dexId]?.group || 'Solana DEX',
      color: DEX_CATALOG[dexId]?.color || '#60a5fa',
      poolCount: count,
      tier10kCount,
      tier10kPct: roundTo((tier10kCount / count) * 100, 1),
      tier50kCount,
      tier50kPct: roundTo((tier50kCount / count) * 100, 1),
      tier250kCount,
      tier250kPct: roundTo((tier250kCount / count) * 100, 1),
      medianLiquidityUsd: roundTo(median(list.map((p) => p.reserveUsd)), 2),
      totalLiquidityUsd: roundTo(totalLiquidityUsd, 2),
      totalVolume24hUsd: roundTo(totalVolume24hUsd, 2),
      medianWashRatio: roundTo(median(list.map((p) => p.washRatio)), 2),
      washAnomalyCount,
      washAnomalyPct: roundTo((washAnomalyCount / count) * 100, 1),
      sybilLoopCount,
      medianFdvLiqRatio: roundTo(
        median(list.map((p) => p.fdvLiquidityRatio).filter((v) => v !== null)),
        2
      ),
      rpcAuditedCount: longtailAudited.length,
      mintRevokedPct:
        longtailAudited.length > 0
          ? roundTo((mintRevokedCount / longtailAudited.length) * 100, 1)
          : null,
      freezeRevokedPct:
        longtailAudited.length > 0
          ? roundTo((freezeRevokedCount / longtailAudited.length) * 100, 1)
          : null,
      fullHygienePct:
        longtailAudited.length > 0
          ? roundTo((fullHygieneCount / longtailAudited.length) * 100, 1)
          : null,
      avgForensicScore: roundTo(avgScore, 1),
    });
  }

  return rows.sort((a, b) => {
    if (b.poolCount !== a.poolCount) return b.poolCount - a.poolCount;
    return b.totalLiquidityUsd - a.totalLiquidityUsd;
  });
}

/**
 * Computes the Solana Narrative Rotation Index & Quadrant classifications from CoinGecko category & ecosystem data.
 */
export function computeNarrativeRotation(rawCategories = [], rawEcosystemCoins = []) {
  const matched = [];
  for (const cat of rawCategories) {
    if (!cat || !SOLANA_NARRATIVE_CATALOG[cat.id]) continue;
    const marketCapUsd = toFiniteNumber(cat.market_cap, 0);
    const volume24hUsd = toFiniteNumber(cat.volume_24h, 0);
    if (marketCapUsd <= 0) continue;

    const meta = SOLANA_NARRATIVE_CATALOG[cat.id];
    const change24hPct = toFiniteNumber(cat.market_cap_change_24h, 0);
    const velocityPct = (volume24hUsd / marketCapUsd) * 100;

    matched.push({
      id: cat.id,
      name: cat.name || meta.shortName,
      shortName: meta.shortName,
      thesis: meta.thesis,
      marketCapUsd: roundTo(marketCapUsd, 2),
      volume24hUsd: roundTo(volume24hUsd, 2),
      change24hPct: roundTo(change24hPct, 2),
      velocityPct: roundTo(velocityPct, 2),
      top3Coins: Array.isArray(cat.top_3_coins_id) ? cat.top_3_coins_id.slice(0, 3) : [],
      updatedAt: cat.updated_at || null,
    });
  }

  const totalTrackedMcapUsd = matched.reduce((acc, c) => acc + c.marketCapUsd, 0);
  const totalTrackedVol24hUsd = matched.reduce((acc, c) => acc + c.volume24hUsd, 0);
  const medianVelocityPct = roundTo(median(matched.map((c) => c.velocityPct)), 2);
  const medianMomentumPct = roundTo(median(matched.map((c) => c.change24hPct)), 2);

  const sectors = matched
    .map((sector) => {
      const sectorSharePct =
        totalTrackedMcapUsd > 0 ? roundTo((sector.marketCapUsd / totalTrackedMcapUsd) * 100, 2) : 0;
      let quadrant = 'COOLING_ROTATION';
      let quadrantLabel = 'Cooling Laggard';
      if (sector.change24hPct >= 0 && sector.velocityPct >= medianVelocityPct) {
        quadrant = 'BREAKOUT_INFLOW';
        quadrantLabel = 'Breakout Inflow';
      } else if (sector.change24hPct < 0 && sector.velocityPct >= medianVelocityPct) {
        quadrant = 'DISTRIBUTION_CHURN';
        quadrantLabel = 'High-Velocity Churn';
      } else if (sector.change24hPct >= 0 && sector.velocityPct < medianVelocityPct) {
        quadrant = 'STEADY_ACCUMULATION';
        quadrantLabel = 'Steady Accumulation';
      }

      return {
        ...sector,
        sectorSharePct,
        quadrant,
        quadrantLabel,
        coingeckoUrl: `https://www.coingecko.com/en/categories/${sector.id}`,
      };
    })
    .sort((a, b) => b.change24hPct - a.change24hPct);

  const topLeader = sectors[0] || null;
  const bottomLaggard = sectors.length > 0 ? sectors[sectors.length - 1] : null;
  const leaderLaggardSpreadPct =
    topLeader && bottomLaggard
      ? roundTo(topLeader.change24hPct - bottomLaggard.change24hPct, 2)
      : 0;

  // Normalize non-stablecoin Solana ecosystem tokens from /coins/markets?category=solana-ecosystem
  const solCoin = rawEcosystemCoins.find((c) => c?.id === 'solana') || null;
  const nonStableMovers = rawEcosystemCoins
    .filter((c) => c && c.id && !STABLECOIN_IDS.has(c.id) && toFiniteNumber(c.market_cap, 0) > 0)
    .map((c) => {
      const mcap = toFiniteNumber(c.market_cap, 0);
      const vol = toFiniteNumber(c.total_volume, 0);
      return {
        id: c.id,
        symbol: String(c.symbol || '').toUpperCase(),
        name: c.name || c.id,
        priceUsd: toFiniteNumber(c.current_price, 0),
        marketCapUsd: roundTo(mcap, 2),
        volume24hUsd: roundTo(vol, 2),
        change24hPct: roundTo(
          toFiniteNumber(
            c.price_change_percentage_24h_in_currency ?? c.price_change_percentage_24h,
            0
          ),
          2
        ),
        change7dPct: roundTo(
          toFiniteNumber(c.price_change_percentage_7d_in_currency, 0),
          2
        ),
        turnoverPct: mcap > 0 ? roundTo((vol / mcap) * 100, 2) : 0,
        coingeckoUrl: `https://www.coingecko.com/en/coins/${c.id}`,
      };
    });

  const topGainers = [...nonStableMovers]
    .sort((a, b) => b.change24hPct - a.change24hPct)
    .slice(0, 8);

  const topTurnoverMovers = [...nonStableMovers]
    .sort((a, b) => b.turnoverPct - a.turnoverPct)
    .slice(0, 8);

  return {
    summary: {
      trackedSectorCount: sectors.length,
      totalTrackedMcapUsd: roundTo(totalTrackedMcapUsd, 2),
      totalTrackedVol24hUsd: roundTo(totalTrackedVol24hUsd, 2),
      medianVelocityPct,
      medianMomentumPct,
      leaderLaggardSpreadPct,
      topLeader: topLeader
        ? { id: topLeader.id, shortName: topLeader.shortName, change24hPct: topLeader.change24hPct }
        : null,
      bottomLaggard: bottomLaggard
        ? {
            id: bottomLaggard.id,
            shortName: bottomLaggard.shortName,
            change24hPct: bottomLaggard.change24hPct,
          }
        : null,
      solBenchmark: solCoin
        ? {
            priceUsd: toFiniteNumber(solCoin.current_price, 0),
            marketCapUsd: roundTo(toFiniteNumber(solCoin.market_cap, 0), 2),
            volume24hUsd: roundTo(toFiniteNumber(solCoin.total_volume, 0), 2),
            change24hPct: roundTo(toFiniteNumber(solCoin.price_change_percentage_24h, 0), 2),
          }
        : null,
    },
    sectors,
    topGainers,
    topTurnoverMovers,
  };
}

/**
 * Computes headline observatory KPIs across all audited pools and narratives.
 */
export function computeObservatorySummary(pools, survivalMatrix, narratives) {
  const totalPools = pools.length;
  const longtailPools = pools.filter((p) => p.pairClass === 'longtail');
  const totalLiquidityUsd = pools.reduce((acc, p) => acc + (p.reserveUsd || 0), 0);
  const totalVolume24hUsd = pools.reduce((acc, p) => acc + (p.volume24hUsd || 0), 0);

  const surviving50kCount = pools.filter((p) => p.reserveUsd >= THRESHOLDS.TIER_50K).length;
  const surviving10kCount = pools.filter((p) => p.reserveUsd >= THRESHOLDS.TIER_10K).length;
  const washAnomalyCount = pools.filter((p) => p.washAnomaly).length;
  const sybilLoopCount = pools.filter((p) => p.sybilLoopSuspect).length;

  const rpcCheckedPools = longtailPools.filter((p) => p.authority?.checked);
  const fullHygienePools = rpcCheckedPools.filter(
    (p) => p.authority.mintRevoked && p.authority.freezeRevoked
  );
  const activeAuthorityRiskPools = rpcCheckedPools.filter(
    (p) => !p.authority.mintRevoked || !p.authority.freezeRevoked
  );
  const token2022Pools = rpcCheckedPools.filter((p) => p.authority.program === 'token-2022');

  const cleanestDex =
    [...survivalMatrix]
      .filter((d) => d.poolCount >= 5)
      .sort((a, b) => b.tier50kPct - a.tier50kPct)[0] || survivalMatrix[0] || null;

  const highestWashDex =
    [...survivalMatrix]
      .filter((d) => d.poolCount >= 5)
      .sort((a, b) => b.washAnomalyPct - a.washAnomalyPct)[0] || null;

  return {
    totalPools,
    longtailPoolCount: longtailPools.length,
    dexCount: survivalMatrix.length,
    totalLiquidityUsd: roundTo(totalLiquidityUsd, 2),
    totalVolume24hUsd: roundTo(totalVolume24hUsd, 2),
    medianPoolLiquidityUsd: roundTo(median(pools.map((p) => p.reserveUsd)), 2),
    surviving10kCount,
    surviving10kPct: totalPools > 0 ? roundTo((surviving10kCount / totalPools) * 100, 1) : 0,
    surviving50kCount,
    surviving50kPct: totalPools > 0 ? roundTo((surviving50kCount / totalPools) * 100, 1) : 0,
    washAnomalyCount,
    washAnomalyPct: totalPools > 0 ? roundTo((washAnomalyCount / totalPools) * 100, 1) : 0,
    sybilLoopCount,
    solRpcCheckedCount: rpcCheckedPools.length,
    fullAuthorityHygieneCount: fullHygienePools.length,
    fullAuthorityHygienePct:
      rpcCheckedPools.length > 0
        ? roundTo((fullHygienePools.length / rpcCheckedPools.length) * 100, 1)
        : 0,
    activeAuthorityRiskCount: activeAuthorityRiskPools.length,
    token2022SharePct:
      rpcCheckedPools.length > 0
        ? roundTo((token2022Pools.length / rpcCheckedPools.length) * 100, 1)
        : 0,
    cleanestSurvivalDex: cleanestDex
      ? { dexId: cleanestDex.dexId, dexLabel: cleanestDex.dexLabel, tier50kPct: cleanestDex.tier50kPct }
      : null,
    highestWashDex: highestWashDex
      ? {
          dexId: highestWashDex.dexId,
          dexLabel: highestWashDex.dexLabel,
          washAnomalyPct: highestWashDex.washAnomalyPct,
        }
      : null,
    narrativeCount: narratives?.sectors?.length || 0,
  };
}
