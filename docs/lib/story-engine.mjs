/**
 * Solana Long-Tail Observatory — Deterministic Data Story Engine
 * Synthesizes verified CoinGecko + Solana Mainnet RPC snapshots into ready-to-publish
 * Research Briefs, 5-part X Threads, and Telegram Research Channel Digests.
 * Zero LLM hallucination: 100% deterministic from live snapshot metrics.
 */

import { COINGECKO_ATTRIBUTION, toFiniteNumber } from './analytics.mjs';

export function fmtUsd(value) {
  const n = toFiniteNumber(value, 0);
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs >= 1_000_000_000) return `${sign}$${(abs / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}K`;
  if (abs >= 1) return `${sign}$${abs.toFixed(2)}`;
  if (abs > 0) return `${sign}$${abs.toPrecision(3)}`;
  return '$0';
}

export function fmtPct(value, signed = false) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return 'N/A';
  const n = Number(value);
  const prefix = signed && n > 0 ? '+' : '';
  return `${prefix}${n.toFixed(1)}%`;
}

export function shortAddr(addr) {
  if (!addr || addr.length < 12) return addr || 'N/A';
  return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
}

export function fmtTurnoverRatio(pool) {
  if (!pool) return '0x';
  if (pool.liquidityDrained || pool.washRatio >= 999) {
    return '>999x (LP Drained)';
  }
  return `${Number(pool.washRatio || 0).toFixed(2)}x`;
}

/**
 * Deterministically builds publishable research artifacts from a verified observatory snapshot.
 */
export function generateStories(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') {
    throw new Error('generateStories requires a valid snapshot object');
  }

  const generatedAt = snapshot.generatedAt || '1970-01-01T00:00:00.000Z';
  const summary = snapshot.summary || {};
  const matrix = Array.isArray(snapshot.survivalMatrix) ? snapshot.survivalMatrix : [];
  const pools = Array.isArray(snapshot.pools) ? snapshot.pools : [];
  const narratives = snapshot.narratives || { summary: {}, sectors: [], topGainers: [] };
  const sectors = Array.isArray(narratives.sectors) ? narratives.sectors : [];
  const navSummary = narratives.summary || {};

  const topSurvivalVenue =
    [...matrix].filter((m) => m.poolCount >= 3).sort((a, b) => b.tier50kPct - a.tier50kPct)[0] ||
    matrix[0] ||
    null;

  const highestChurnVenue =
    [...matrix].filter((m) => m.poolCount >= 3).sort((a, b) => b.washAnomalyPct - a.washAnomalyPct)[0] ||
    matrix[0] ||
    null;

  const topSurvivors = pools
    .filter(
      (p) =>
        p.pairClass === 'longtail' &&
        p.verdict === 'HIGH_CONVICTION_SURVIVOR' &&
        !p.washAnomaly
    )
    .sort((a, b) => b.forensicScore - a.forensicScore || b.reserveUsd - a.reserveUsd)
    .slice(0, 3);

  const topWashOutliers = pools
    .filter((p) => p.washAnomaly && !p.liquidityDrained && p.reserveUsd >= 1000)
    .sort((a, b) => b.washRatio - a.washRatio)
    .slice(0, 3);

  const drainedPools = pools
    .filter((p) => p.liquidityDrained)
    .sort((a, b) => b.volume24hUsd - a.volume24hUsd)
    .slice(0, 2);

  const authorityRiskPools = pools
    .filter((p) => p.pairClass === 'longtail' && p.verdict === 'AUTHORITY_RISK')
    .sort((a, b) => b.volume24hUsd - a.volume24hUsd)
    .slice(0, 3);

  const topSector = sectors[0] || null;
  const bottomSector = sectors.length > 0 ? sectors[sectors.length - 1] : null;
  const breakoutSectors = sectors.filter((s) => s.quadrant === 'BREAKOUT_INFLOW');
  const solBench = navSummary.solBenchmark;

  const liveAppUrl =
    snapshot.liveUrl || 'https://xgbtxy.github.io/solana-longtail-observatory/';

  // 1. Executive Markdown Research Brief
  const matrixLines = matrix
    .map(
      (m) =>
        `| **${m.dexLabel}** | ${m.poolCount} | ${fmtUsd(m.medianLiquidityUsd)} | ${fmtPct(m.tier10kPct)} | ${fmtPct(m.tier50kPct)} | ${fmtPct(m.washAnomalyPct)} (${m.washAnomalyCount}) | ${m.fullHygienePct !== null ? fmtPct(m.fullHygienePct) : 'N/A'} |`
    )
    .join('\n');

  const survivorBullets =
    topSurvivors.length > 0
      ? topSurvivors
          .map(
            (p) =>
              `- **${p.name}** (${p.dexLabel}) — Reserve **${fmtUsd(p.reserveUsd)}**, 24h Vol **${fmtUsd(p.volume24hUsd)}** (${p.washRatio}x turnover), Forensic Score **${p.forensicScore}/100**, Mint/Freeze **Revoked** ([GeckoTerminal](${p.links.geckoterminal}) · [Solscan Mint](${p.links.solscanMint}))`
          )
          .join('\n')
      : '- No long-tail pools currently cleared all >$50K + revoked authority + <15x turnover gates.';

  const washBullets = [
    ...topWashOutliers.map(
      (p) =>
        `- **${p.name}** (${p.dexLabel}) — **${fmtTurnoverRatio(p)} Vol/Reserve** (${fmtUsd(p.volume24hUsd)} 24h volume on ${fmtUsd(p.reserveUsd)} liquidity${p.txnsPerTrader ? `, ${p.txnsPerTrader} txns/wallet` : ''}) ([GeckoTerminal](${p.links.geckoterminal}) · [Pool](${p.links.solscanPool}))`
    ),
    ...drainedPools.map(
      (p) =>
        `- **${p.name}** (${p.dexLabel}) — **Post-Volume LP Drain** (${fmtUsd(p.volume24hUsd)} 24h volume, remaining reserve **${fmtUsd(p.reserveUsd)}**${p.txnsPerTrader ? `, ${p.txnsPerTrader} txns/wallet` : ''}) ([GeckoTerminal](${p.links.geckoterminal}) · [Pool](${p.links.solscanPool}))`
    ),
  ].join('\n') || '- Zero pools exceeded the 15x wash-volume threshold in this snapshot.';

  const authBullets =
    authorityRiskPools.length > 0
      ? authorityRiskPools
          .map((p) => {
            const flags = [];
            if (!p.authority.mintRevoked) flags.push('Mint Authority ACTIVE');
            if (!p.authority.freezeRevoked) flags.push('Freeze Authority ACTIVE');
            return `- **${p.name}** (${p.dexLabel}) — **${flags.join(' + ')}** on \`${shortAddr(p.subjectMint)}\`, 24h Vol **${fmtUsd(p.volume24hUsd)}** ([Solscan Mint](${p.links.solscanMint}) · [GeckoTerminal](${p.links.geckoterminal}))`;
          })
          .join('\n')
      : `- 100% of audited long-tail mints (${summary.solRpcCheckedCount || 0} tokens) have revoked both mint and freeze authorities.`;

  const narrativeLines = sectors
    .map(
      (s) =>
        `| **[${s.shortName}](${s.coingeckoUrl})** | ${fmtUsd(s.marketCapUsd)} | ${fmtPct(s.change24hPct, true)} | ${fmtUsd(s.volume24hUsd)} | ${fmtPct(s.velocityPct)} | ${s.quadrantLabel} |`
    )
    .join('\n');

  const headlineInsight =
    topSurvivalVenue && highestChurnVenue
      ? `Only **${fmtPct(summary.surviving50kPct)}** of active Solana pools hold >$50K in real exit liquidity (${topSurvivalVenue.dexLabel} leads at ${fmtPct(topSurvivalVenue.tier50kPct)}), while **${fmtPct(summary.washAnomalyPct)}** exhibit >15x wash-volume churn (${highestChurnVenue.dexLabel} peaks at ${fmtPct(highestChurnVenue.washAnomalyPct)}).`
      : `Audited **${summary.totalPools || 0}** live Solana pools across **${summary.dexCount || 0}** DEX venues with **${summary.solRpcCheckedCount || 0}** onchain mint authority checks.`;

  const markdownBrief = `# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** \`${generatedAt}\`  
> **Coverage:** **${summary.totalPools || 0}** live Solana pools (${fmtUsd(summary.totalLiquidityUsd)} reserve depth · ${fmtUsd(summary.totalVolume24hUsd)} 24h volume) · **${summary.solRpcCheckedCount || 0}** SPL/Token-2022 mints audited on Solana Mainnet RPC · **${sectors.length}** CoinGecko narrative sectors${solBench ? ` · **SOL Benchmark:** ${fmtUsd(solBench.priceUsd)} (${fmtPct(solBench.change24hPct, true)} 24h)` : ''}  
> **Attribution:** [${COINGECKO_ATTRIBUTION.label}](${COINGECKO_ATTRIBUTION.url}) · Interactive Live Terminal: [Solana Long-Tail Observatory](${liveAppUrl})

---

## 1. Executive Thesis — What the Numbers Actually Mean

${headlineInsight}

- **Liquidity Reality vs Headline Volume:** Across **${summary.totalPools || 0}** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **${fmtUsd(summary.medianPoolLiquidityUsd)}**. Traders sizing >$2,500 orders face >5% price impact on **${fmtPct(100 - toFiniteNumber(summary.surviving50kPct, 0))}** of tracked pools despite **${fmtUsd(summary.totalVolume24hUsd)}** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct \`getMultipleAccounts\` RPC inspection across **${summary.solRpcCheckedCount || 0}** long-tail base mints shows **${fmtPct(summary.fullAuthorityHygienePct)}** (${summary.fullAuthorityHygieneCount || 0} tokens) have revoked **both** Mint and Freeze authorities (**${fmtPct(summary.token2022SharePct)}** deployed via Solana Token-2022), leaving **${summary.activeAuthorityRiskCount || 0}** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:**${
    topSector && bottomSector
      ? ` **${topSector.shortName}** leads 24h momentum at **${fmtPct(topSector.change24hPct, true)}** (${fmtPct(topSector.velocityPct)} Vol/MCap velocity), opening a **${fmtPct(navSummary.leaderLaggardSpreadPct)}** dispersion spread over **${bottomSector.shortName}** (**${fmtPct(bottomSector.change24hPct, true)}**).`
      : ' Cross-sector rotation remains balanced across tracked Solana categories.'
  }

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
${matrixLines}

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
${survivorBullets}

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
${washBullets}

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
${authBullets}

---

## 4. Solana Narrative Rotation Quadrant

${
  breakoutSectors.length > 0
    ? `**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** ${breakoutSectors.map((s) => `**${s.shortName}** (${fmtPct(s.change24hPct, true)}, ${fmtPct(s.velocityPct)} velocity)`).join(', ')}.`
    : '**Regime Note:** Zero tracked narratives simultaneously cleared positive 24h momentum and above-median velocity — signaling defensive consolidation rather than broad breakout chasing.'
}

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
${narrativeLines}

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [${COINGECKO_ATTRIBUTION.label}](${COINGECKO_ATTRIBUTION.url}) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (\`getMultipleAccounts\` \`jsonParsed\`).*
`;

  // 2. Ready-to-Publish 5-Tweet X Thread
  const tweet1 = `1/5 Solana Long-Tail Forensics (${generatedAt.slice(0, 10)} UTC)

Headline DEX volume hides exit-liquidity reality. We audited ${summary.totalPools || 0} active Solana pools + ${summary.solRpcCheckedCount || 0} SPL/Token-2022 mints onchain:

• Median pool depth: ${fmtUsd(summary.medianPoolLiquidityUsd)}
• >$50K survival rate: ${fmtPct(summary.surviving50kPct)}
• >15x wash-churn rate: ${fmtPct(summary.washAnomalyPct)}

Data by CoinGecko API`;

  const tweet2 = topSurvivalVenue && highestChurnVenue
    ? `2/5 Venue Survival vs Churn Split:

• Deepest cohort: ${topSurvivalVenue.dexLabel} (${fmtPct(topSurvivalVenue.tier50kPct)} pools >$50K, median depth ${fmtUsd(topSurvivalVenue.medianLiquidityUsd)})
• Highest >15x turnover: ${highestChurnVenue.dexLabel} (${fmtPct(highestChurnVenue.washAnomalyPct)} pools flagged)
• Full Mint+Freeze revoked hygiene: ${fmtPct(summary.fullAuthorityHygienePct)} (${fmtPct(summary.token2022SharePct)} on Token-2022)`
    : `2/5 Onchain Authority Audit:

${fmtPct(summary.fullAuthorityHygienePct)} of ${summary.solRpcCheckedCount || 0} audited long-tail Solana mints have revoked both Mint & Freeze authorities (${summary.activeAuthorityRiskCount || 0} pools retain active issuer control).`;

  const topWash = topWashOutliers[0];
  const topSurvivor = topSurvivors[0];
  const tweet3 = `3/5 Live Pool Forensics (Signal vs Noise):

${
  topSurvivor
    ? `✅ Clean Survivor: ${topSurvivor.name} (${topSurvivor.dexLabel}) — ${fmtUsd(topSurvivor.reserveUsd)} depth, ${topSurvivor.washRatio}x turnover, revoked authorities\n${topSurvivor.links.geckoterminal}`
    : '✅ Filter for >$50K reserve + <15x Vol/Liq before sizing long-tail entries.'
}

${
  topWash
    ? `⚠️ Turnover Outlier: ${topWash.name} (${topWash.dexLabel}) — ${fmtTurnoverRatio(topWash)} Vol/Reserve (${fmtUsd(topWash.volume24hUsd)} vol on ${fmtUsd(topWash.reserveUsd)} liq)`
    : '⚠️ Zero >15x wash-volume outliers in current window.'
}`;

  const tweet4 =
    topSector && bottomSector
      ? `4/5 Solana Narrative Rotation (${sectors.length} sectors tracked):

• Leader: ${topSector.shortName} (${fmtPct(topSector.change24hPct, true)} 24h | ${fmtPct(topSector.velocityPct)} Vol/MCap velocity — ${topSector.quadrantLabel})
• Laggard: ${bottomSector.shortName} (${fmtPct(bottomSector.change24hPct, true)} 24h)
• Dispersion spread: ${fmtPct(navSummary.leaderLaggardSpreadPct)}${solBench ? `\n• SOL benchmark: ${fmtUsd(solBench.priceUsd)} (${fmtPct(solBench.change24hPct, true)})` : ''}`
      : `4/5 Solana Narrative Rotation: Tracked ${sectors.length} CoinGecko categories for 24h momentum vs Volume/MCap turnover velocity.`;

  const tweet5 = `5/5 Explore the live interactive observatory, verify any pool on Solscan, or grab 1-click iframe embeds & SVG charts for your Substack/Mirror research:

🔭 Live Terminal: ${liveAppUrl}
📊 ${COINGECKO_ATTRIBUTION.label}: ${COINGECKO_ATTRIBUTION.url}`;

  const xThread = [tweet1, tweet2, tweet3, tweet4, tweet5];

  // 3. Telegram Research Channel Digest
  const telegramDigest = `🔭 *SOLANA LONG-TAIL OBSERVATORY — DAILY BRIEF*
🕒 \`${generatedAt}\`

*1) Liquidity Survival & Wash Forensics*
• Audited Pools: *${summary.totalPools || 0}* (${fmtUsd(summary.totalLiquidityUsd)} liquidity | ${fmtUsd(summary.totalVolume24hUsd)} 24h vol)
• Survival >$10K / >$50K: *${fmtPct(summary.surviving10kPct)}* / *${fmtPct(summary.surviving50kPct)}* (Median: *${fmtUsd(summary.medianPoolLiquidityUsd)}*)
• Wash-Turnover Flag (>15x Vol/Liq): *${summary.washAnomalyCount || 0} pools (${fmtPct(summary.washAnomalyPct)})*
• Solana RPC Mint+Freeze Revoked: *${fmtPct(summary.fullAuthorityHygienePct)}* (${summary.solRpcCheckedCount || 0} mints checked, ${summary.activeAuthorityRiskCount || 0} authority alerts)

*2) Top Survivor vs Outlier Callouts*
${
  topSurvivor
    ? `• ✅ *${topSurvivor.name}* (${topSurvivor.dexLabel}): ${fmtUsd(topSurvivor.reserveUsd)} liq, ${topSurvivor.washRatio}x turnover — [GeckoTerminal](${topSurvivor.links.geckoterminal}) | [Solscan](${topSurvivor.links.solscanMint})`
    : '• ✅ No >$50K clean long-tail survivor in current sample'
}
${
  topWash
    ? `• ⚠️ *${topWash.name}* (${topWash.dexLabel}): *${fmtTurnoverRatio(topWash)}* Vol/Liq (${fmtUsd(topWash.volume24hUsd)} vol / ${fmtUsd(topWash.reserveUsd)} reserve) — [Inspect Pool](${topWash.links.geckoterminal})`
    : '• ⚠️ Zero >15x wash outliers detected'
}

*3) Narrative Rotation Pulse*
${
  topSector && bottomSector
    ? `• 🚀 Leader: *${topSector.shortName}* (${fmtPct(topSector.change24hPct, true)} 24h, ${fmtPct(topSector.velocityPct)} velocity — _${topSector.quadrantLabel}_)\n• 🧊 Laggard: *${bottomSector.shortName}* (${fmtPct(bottomSector.change24hPct, true)} 24h)\n• ↔️ Sector Spread: *${fmtPct(navSummary.leaderLaggardSpreadPct)}*`
    : `• Tracked ${sectors.length} Solana narrative sectors`
}

🔗 [Open Interactive Observatory & Embed Studio](${liveAppUrl})
_${COINGECKO_ATTRIBUTION.label}_ (${COINGECKO_ATTRIBUTION.url})`;

  return {
    generatedAt,
    attribution: COINGECKO_ATTRIBUTION,
    headlineInsight,
    markdownBrief,
    xThread,
    xThreadText: xThread.join('\n\n---\n\n'),
    telegramDigest,
  };
}
