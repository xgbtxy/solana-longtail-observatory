# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-07T18:03:32.858Z`  
> **Coverage:** **154** live Solana pools ($110.03M reserve depth · $430.01M 24h volume) · **122** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $60.05 (-3.0% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **48.7%** of active Solana pools hold >$50K in real exit liquidity (Meteora DLMM leads at 85.7%), while **34.4%** exhibit >15x wash-volume churn (PumpSwap peaks at 57.6%).

- **Liquidity Reality vs Headline Volume:** Across **154** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$45.9K**. Traders sizing >$2,500 orders face >5% price impact on **51.3%** of tracked pools despite **$430.01M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **122** long-tail base mints shows **82.8%** (101 tokens) have revoked **both** Mint and Freeze authorities (**70.5%** deployed via Solana Token-2022), leaving **21** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Real World Assets (RWA)** leads 24h momentum at **+71.3%** (3.8% Vol/MCap velocity), opening a **75.8%** dispersion spread over **DEX & AMM Venues** (**-4.6%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 36 | $1.5K | 0.0% | 0.0% | 41.7% (15) | 100.0% |
| **PumpSwap** | 33 | $32.3K | 66.7% | 30.3% | 57.6% (19) | 100.0% |
| **Raydium AMM** | 22 | $977.9K | 100.0% | 81.8% | 9.1% (2) | 100.0% |
| **Meteora DLMM** | 21 | $132.9K | 90.5% | 85.7% | 38.1% (8) | 36.4% |
| **Orca Whirlpool** | 20 | $986.3K | 95.0% | 80.0% | 20.0% (4) | 33.3% |
| **Raydium CLMM** | 20 | $259.1K | 90.0% | 65.0% | 25.0% (5) | 27.3% |
| **Meteora DAMM v2** | 2 | $14.5K | 50.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$8.31M**, 24h Vol **$1.24M** (0.15x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$3.23M**, 24h Vol **$1.50M** (0.46x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **arc / SOL** (Raydium AMM) — Reserve **$2.48M**, 24h Vol **$890.9K** (0.36x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/J3b6dvheS2Y1cbMtVz5TCWXNegSjJDbUKxdUVDPoqmS7) · [Solscan Mint](https://solscan.io/token/61V8vBaqAGMpgDQi4JcAwo1dmBGHsyhzodcPqnEVpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **NYSE / SOL** (PumpSwap) — **543.23x Vol/Reserve** ($826.7K 24h volume on $1.5K liquidity, 9.83 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/9KU1S9UT4VAy5jRGaA1NAbfjJzfudQvCekkKJoGYusUF) · [Pool](https://solscan.io/account/9KU1S9UT4VAy5jRGaA1NAbfjJzfudQvCekkKJoGYusUF))
- **qrBTC / SOL** (PumpSwap) — **343.16x Vol/Reserve** ($551.3K 24h volume on $1.6K liquidity, 12.5 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/5fQaMNMbciVLQYC6AQBfaP6rSyxEFhE62UhtsXVkcZxY) · [Pool](https://solscan.io/account/5fQaMNMbciVLQYC6AQBfaP6rSyxEFhE62UhtsXVkcZxY))
- **MEMESTONK / SOL** (PumpSwap) — **332.58x Vol/Reserve** ($631.4K 24h volume on $1.9K liquidity, 6.12 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3QEjh8vMM5ohiKvoZ4zTuk3XXxxGT6dGYRwznktzENuM) · [Pool](https://solscan.io/account/3QEjh8vMM5ohiKvoZ4zTuk3XXxxGT6dGYRwznktzENuM))
- **QRL / SOL** (PumpSwap) — **Post-Volume LP Drain** ($32.16M 24h volume, remaining reserve **$5.79**, 35.55 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/F5Y3cT58Mn7DBcoyrejuBRKmyRMH5VRKMWCiMm18aiNJ) · [Pool](https://solscan.io/account/F5Y3cT58Mn7DBcoyrejuBRKmyRMH5VRKMWCiMm18aiNJ))
- **MONA / SOL** (PumpSwap) — **Post-Volume LP Drain** ($29.67M 24h volume, remaining reserve **$0**, 38.4 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2UCPWa1iZ17wPYkcLEARFwcpWKVDC4keacDXsE2zm3SD) · [Pool](https://solscan.io/account/2UCPWa1iZ17wPYkcLEARFwcpWKVDC4keacDXsE2zm3SD))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$16.16M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$12.33M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$9.62M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))

---

## 4. Solana Narrative Rotation Quadrant

**Regime Note:** Zero tracked narratives simultaneously cleared positive 24h momentum and above-median velocity — signaling defensive consolidation rather than broad breakout chasing.

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $67.69B | +71.3% | $2.56B | 3.8% | Steady Accumulation |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.49B | +3.8% | $240.14M | 9.7% | Steady Accumulation |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $615.26M | -0.3% | $95.01M | 15.4% | High-Velocity Churn |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.35B | -0.5% | $403.33M | 6.3% | Cooling Laggard |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.66B | -1.1% | $284.68M | 17.2% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $894.01M | -1.8% | $251.44M | 28.1% | High-Velocity Churn |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $673.78M | -1.9% | $118.75M | 17.6% | High-Velocity Churn |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $36.78M | -2.0% | $184.08M | 500.5% | High-Velocity Churn |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $859.45M | -4.0% | $69.55M | 8.1% | Cooling Laggard |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $22.39B | -4.6% | $2.06B | 9.2% | Cooling Laggard |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
