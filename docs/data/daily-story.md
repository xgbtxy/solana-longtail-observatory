# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-09T19:49:41.159Z`  
> **Coverage:** **153** live Solana pools ($118.49M reserve depth · $369.44M 24h volume) · **120** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $61.18 (+1.6% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **49.7%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 77.3%), while **35.3%** exhibit >15x wash-volume churn (PumpSwap peaks at 56.3%).

- **Liquidity Reality vs Headline Volume:** Across **153** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$49.4K**. Traders sizing >$2,500 orders face >5% price impact on **50.3%** of tracked pools despite **$369.44M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **120** long-tail base mints shows **80.0%** (96 tokens) have revoked **both** Mint and Freeze authorities (**70.8%** deployed via Solana Token-2022), leaving **24** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **DEX & AMM Venues** leads 24h momentum at **+3.2%** (8.3% Vol/MCap velocity), opening a **5.5%** dispersion spread over **AI Agent Launchpads** (**-2.3%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 36 | $1.4K | 0.0% | 0.0% | 41.7% (15) | 100.0% |
| **PumpSwap** | 32 | $41.8K | 71.9% | 43.8% | 56.3% (18) | 100.0% |
| **Orca Whirlpool** | 22 | $709.2K | 95.5% | 77.3% | 13.6% (3) | 40.0% |
| **Raydium AMM** | 21 | $950.6K | 90.5% | 76.2% | 14.3% (3) | 89.5% |
| **Raydium CLMM** | 20 | $263.1K | 95.0% | 75.0% | 20.0% (4) | 18.2% |
| **Meteora DLMM** | 20 | $94.1K | 80.0% | 70.0% | 50.0% (10) | 30.0% |
| **Meteora DBC** | 1 | $35.0K | 100.0% | 0.0% | 0.0% (0) | 100.0% |
| **Meteora DAMM v2** | 1 | $0 | 0.0% | 0.0% | 100.0% (1) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$8.33M**, 24h Vol **$478.5K** (0.06x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$3.39M**, 24h Vol **$388.7K** (0.11x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **arc / SOL** (Raydium AMM) — Reserve **$2.40M**, 24h Vol **$571.1K** (0.24x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/J3b6dvheS2Y1cbMtVz5TCWXNegSjJDbUKxdUVDPoqmS7) · [Solscan Mint](https://solscan.io/token/61V8vBaqAGMpgDQi4JcAwo1dmBGHsyhzodcPqnEVpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **BITCAT / SOL** (PumpSwap) — **950.32x Vol/Reserve** ($1.88M 24h volume on $2.0K liquidity, 18.22 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/SwXRqtT7AwkwfVJSrHKcXXbeHY8GX9J89Ciqyb2aSp8) · [Pool](https://solscan.io/account/SwXRqtT7AwkwfVJSrHKcXXbeHY8GX9J89Ciqyb2aSp8))
- **AMEP / SOL** (PumpSwap) — **913.62x Vol/Reserve** ($1.35M 24h volume on $1.5K liquidity, 6.55 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/EKAwacdxwkvsR3pHBgui6GDskaB9BxjRrYYNy5W3UT47) · [Pool](https://solscan.io/account/EKAwacdxwkvsR3pHBgui6GDskaB9BxjRrYYNy5W3UT47))
- **ACR / SOL** (PumpSwap) — **167.34x Vol/Reserve** ($31.16M 24h volume on $186.2K liquidity, 34.58 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DkRGxzA6FpbvYNi4dJhBtCvbMZmC3qNX8xAhdiibhgYN) · [Pool](https://solscan.io/account/DkRGxzA6FpbvYNi4dJhBtCvbMZmC3qNX8xAhdiibhgYN))
- **STRN / SOL** (PumpSwap) — **Post-Volume LP Drain** ($32.35M 24h volume, remaining reserve **$0.0300**, 42.8 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/ArsSEdX1AWsu2cR51F4RHTcg45MPowLEuoqHmFHpDtwW) · [Pool](https://solscan.io/account/ArsSEdX1AWsu2cR51F4RHTcg45MPowLEuoqHmFHpDtwW))
- **GITCHECKR / SOL** (Pump.fun) — **Post-Volume LP Drain** ($149.1K 24h volume, remaining reserve **$0**, 5.4 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/54hT2JjfM1m124FhJGJRyHzaT5ZeYZEpB7winVsEExrU) · [Pool](https://solscan.io/account/54hT2JjfM1m124FhJGJRyHzaT5ZeYZEpB7winVsEExrU))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$16.41M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$6.23M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))
- **CASH / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `CASH...CASH`, 24h Vol **$5.72M** ([Solscan Mint](https://solscan.io/token/CASHx9KJUStyftLFWGvEVf59SGeG9sh5FfcnZMVPCASH) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/3wijQvPKm6jHQrAkfPpok5o8WjCWPm1DGG17NmeW8q1w))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Pump.fun Ecosystem** (+2.2%, 15.3% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $23.40B | +3.2% | $1.93B | 8.3% | Steady Accumulation |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.47B | +2.3% | $344.71M | 13.9% | Steady Accumulation |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $696.21M | +2.2% | $106.77M | 15.3% | Breakout Inflow |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $858.81M | +1.2% | $78.86M | 9.2% | Steady Accumulation |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $69.21B | +0.5% | $2.43B | 3.5% | Steady Accumulation |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $37.06M | -0.0% | $131.41M | 354.6% | High-Velocity Churn |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.38B | -0.1% | $472.16M | 7.4% | Cooling Laggard |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.66B | -0.5% | $281.64M | 16.9% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $885.09M | -0.9% | $205.51M | 23.2% | High-Velocity Churn |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $601.56M | -2.3% | $145.46M | 24.2% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
