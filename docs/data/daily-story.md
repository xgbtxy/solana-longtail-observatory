# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-29T14:22:22.599Z`  
> **Coverage:** **156** live Solana pools ($102.28M reserve depth · $508.76M 24h volume) · **135** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $59.40 (+0.9% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **40.4%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **39.1%** exhibit >15x wash-volume churn (PumpSwap peaks at 79.4%).

- **Liquidity Reality vs Headline Volume:** Across **156** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$22.3K**. Traders sizing >$2,500 orders face >5% price impact on **59.6%** of tracked pools despite **$508.76M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **135** long-tail base mints shows **78.5%** (106 tokens) have revoked **both** Mint and Freeze authorities (**71.9%** deployed via Solana Token-2022), leaving **29** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **AI Agents** leads 24h momentum at **+9.6%** (8.8% Vol/MCap velocity), opening a **12.7%** dispersion spread over **LST Governance** (**-3.0%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 38 | $1.2K | 2.6% | 0.0% | 39.5% (15) | 100.0% |
| **PumpSwap** | 34 | $10.8K | 50.0% | 26.5% | 79.4% (27) | 100.0% |
| **Raydium AMM** | 22 | $49.9K | 86.4% | 50.0% | 27.3% (6) | 85.0% |
| **Orca Whirlpool** | 20 | $162.4K | 85.0% | 75.0% | 15.0% (3) | 66.7% |
| **Raydium CLMM** | 20 | $198.1K | 95.0% | 75.0% | 0.0% (0) | 26.7% |
| **Meteora DLMM** | 20 | $74.8K | 80.0% | 65.0% | 50.0% (10) | 21.4% |
| **Meteora DBC** | 1 | $18.2K | 100.0% | 0.0% | 0.0% (0) | 100.0% |
| **Raydium Launchlab** | 1 | $2.7K | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **USFF / SOL** (PumpSwap) — Reserve **$20.04M**, 24h Vol **$1.39M** (0.07x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/ARG6NRBkXqowoZaTdJzHXL79Pzb8KcwMrReynT9qUkwc) · [Solscan Mint](https://solscan.io/token/SdHHyepunt1cwoK2XcdLBEYJXLPz46k3RRXtorbpump))
- **arc / SOL** (Raydium AMM) — Reserve **$2.50M**, 24h Vol **$926.6K** (0.37x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/J3b6dvheS2Y1cbMtVz5TCWXNegSjJDbUKxdUVDPoqmS7) · [Solscan Mint](https://solscan.io/token/61V8vBaqAGMpgDQi4JcAwo1dmBGHsyhzodcPqnEVpump))
- **pippin / SOL** (Raydium AMM) — Reserve **$2.26M**, 24h Vol **$491.9K** (0.22x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8WwcNqdZjCY5Pt7AkhupAFknV2txca9sq6YBkGzLbvdt) · [Solscan Mint](https://solscan.io/token/Dfh5DzRgSvvCFDoYc2ciTkMrbDfRKybA4SoFbPmApump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **warcoin / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($2.61M 24h volume on $1.6K liquidity, 12.95 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/D5jQjkL3Zn4XKRrBnM2QLnShEVfdMW9yxM8oFn9Lproc) · [Pool](https://solscan.io/account/D5jQjkL3Zn4XKRrBnM2QLnShEVfdMW9yxM8oFn9Lproc))
- **MEOWZILLA / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($2.61M 24h volume on $1.8K liquidity, 12.25 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/CX6rBZrxjmy7WUEnXzyUq9StqDnAFEBr4RUAmPDrrLyF) · [Pool](https://solscan.io/account/CX6rBZrxjmy7WUEnXzyUq9StqDnAFEBr4RUAmPDrrLyF))
- **SI / SOL** (PumpSwap) — **938.70x Vol/Reserve** ($1.46M 24h volume on $1.6K liquidity, 12.19 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/HEWDTtA4yRhNNdK3xCQarp8Yw663pHmYna821FTtTPUV) · [Pool](https://solscan.io/account/HEWDTtA4yRhNNdK3xCQarp8Yw663pHmYna821FTtTPUV))
- **FCR / SOL** (PumpSwap) — **Post-Volume LP Drain** ($151.25M 24h volume, remaining reserve **$0**, 53.38 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/92gAMKw5iWjA6X8UJUVKgMebfy7Ywfiso589CtzXZmVv) · [Pool](https://solscan.io/account/92gAMKw5iWjA6X8UJUVKgMebfy7Ywfiso589CtzXZmVv))
- **USFF / SOL** (PumpSwap) — **Post-Volume LP Drain** ($60.51M 24h volume, remaining reserve **$0**, 131.06 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Dyk3Wek6KtYFM1dJVArSeyZtQLhQXsLjnahVmhaZanfk) · [Pool](https://solscan.io/account/Dyk3Wek6KtYFM1dJVArSeyZtQLhQXsLjnahVmhaZanfk))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$4.31M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **GPRO / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `GPRR...YvDH`, 24h Vol **$3.16M** ([Solscan Mint](https://solscan.io/token/GPRR2u6NS5yBQHWGauoJ9HXgjrTH8dDsrBfTV5zAYvDH) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/7oB7YDNLDMstJtgEbmReFiDhVcKMLLnokxRUheTBp1ks))
- **ANT / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$2.52M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/4v6geaGFiFfQP9HbrxSLdwFKsda8V7jr99ADYq9NtJV1))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Pump.fun Ecosystem** (+5.6%, 16.1% velocity), **DEX Aggregators** (+3.6%, 40.3% velocity), **Solana Meme** (+3.5%, 15.9% velocity), **Liquid Staking (LST)** (+0.8%, 32.7% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $3.19B | +9.6% | $280.55M | 8.8% | Steady Accumulation |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $714.07M | +5.6% | $115.12M | 16.1% | Breakout Inflow |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $885.32M | +3.6% | $357.13M | 40.3% | Breakout Inflow |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.74B | +3.5% | $276.71M | 15.9% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.63B | +1.1% | $467.97M | 7.0% | Steady Accumulation |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $878.08M | +0.8% | $286.87M | 32.7% | Breakout Inflow |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $25.40B | -0.3% | $1.43B | 5.6% | Cooling Laggard |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $609.69M | -0.4% | $74.95M | 12.3% | Cooling Laggard |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $69.85B | -1.8% | $1.57B | 2.3% | Cooling Laggard |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $36.96M | -3.0% | $106.88M | 289.2% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
