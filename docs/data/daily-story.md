# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-11T22:44:29.210Z`  
> **Coverage:** **153** live Solana pools ($92.38M reserve depth · $382.05M 24h volume) · **123** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $57.01 (-2.6% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **41.2%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 81.0%), while **39.9%** exhibit >15x wash-volume churn (PumpSwap peaks at 64.5%).

- **Liquidity Reality vs Headline Volume:** Across **153** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$27.2K**. Traders sizing >$2,500 orders face >5% price impact on **58.8%** of tracked pools despite **$382.05M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **123** long-tail base mints shows **82.1%** (101 tokens) have revoked **both** Mint and Freeze authorities (**69.9%** deployed via Solana Token-2022), leaving **22** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **LST Governance** leads 24h momentum at **+3.3%** (273.7% Vol/MCap velocity), opening a **9.1%** dispersion spread over **AI Agents** (**-5.8%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 39 | $1.4K | 0.0% | 0.0% | 35.9% (14) | 100.0% |
| **PumpSwap** | 31 | $40.3K | 67.7% | 45.2% | 64.5% (20) | 100.0% |
| **Orca Whirlpool** | 21 | $276.2K | 95.2% | 81.0% | 14.3% (3) | 33.3% |
| **Raydium AMM** | 21 | $20.7K | 71.4% | 42.9% | 47.6% (10) | 89.5% |
| **Raydium CLMM** | 20 | $323.6K | 95.0% | 65.0% | 15.0% (3) | 41.7% |
| **Meteora DLMM** | 20 | $58.3K | 75.0% | 50.0% | 55.0% (11) | 41.7% |
| **Raydium Launchlab** | 1 | $1.7K | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$3.64M**, 24h Vol **$982.3K** (0.27x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **ACT / SOL** (Raydium AMM) — Reserve **$1.21M**, 24h Vol **$955.7K** (0.79x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/B4PHSkL6CeZbxVqm1aUPQuVpc5ERFcaZj7u9dhtphmVX) · [Solscan Mint](https://solscan.io/token/GJAFwWjJ3vnTsrQVabjBVK2TYB1YtRCQXRDfDgUnpump))
- **AVA / SOL** (Raydium AMM) — Reserve **$910.9K**, 24h Vol **$413.7K** (0.45x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/GjvW8JQSpKG5ogjyD3zozfaeJSShTajS5ZFrexT8L12k) · [Solscan Mint](https://solscan.io/token/DKu9kykSfbN5LBfFXtNNDPaX35o4Fv6vJ9FKk7pZpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **CLAVTOSHI / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.42M 24h volume on $1.3K liquidity, 22.45 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2ag3PFrNdBY7VNKKXxpyDx9oohW5W9Wc2DKvzFnrhQgs) · [Pool](https://solscan.io/account/2ag3PFrNdBY7VNKKXxpyDx9oohW5W9Wc2DKvzFnrhQgs))
- **QWOJAK / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.42M 24h volume on $1.4K liquidity, 12.07 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Ak4kGMJ9qi8vSU6q19oa9dx4tpuMdsuEjTxKCZ79ixNo) · [Pool](https://solscan.io/account/Ak4kGMJ9qi8vSU6q19oa9dx4tpuMdsuEjTxKCZ79ixNo))
- **ANT / USDC** (Meteora DLMM) — **413.51x Vol/Reserve** ($20.57M 24h volume on $49.8K liquidity, 9.08 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt) · [Pool](https://solscan.io/account/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **TENEO / SOL** (PumpSwap) — **Post-Volume LP Drain** ($37.95M 24h volume, remaining reserve **$0.290**, 359.47 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/14EZLkaPRJLTTfZMg6mQhwtgsfcRcJmEeJdDKkYqmV3d) · [Pool](https://solscan.io/account/14EZLkaPRJLTTfZMg6mQhwtgsfcRcJmEeJdDKkYqmV3d))
- **UOF / SOL** (PumpSwap) — **Post-Volume LP Drain** ($26.53M 24h volume, remaining reserve **$0.0100**, 31.86 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/BJ998BdwvxqyEj5NdF6xhPV3P9TChCjn3YsSpHxmSnDy) · [Pool](https://solscan.io/account/BJ998BdwvxqyEj5NdF6xhPV3P9TChCjn3YsSpHxmSnDy))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$20.57M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ANT / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$7.28M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/4v6geaGFiFfQP9HbrxSLdwFKsda8V7jr99ADYq9NtJV1))
- **SPCX / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `SPCX...imGb`, 24h Vol **$4.47M** ([Solscan Mint](https://solscan.io/token/SPCXxcqXj6e5dJDVNovHN8744zkbhM2bYudU45BimGb) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FjuBy7jjf9DXj9d3R7cHpvcnoFW2iQxf7F7P3vqx4Jza))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **LST Governance** (+3.3%, 273.7% velocity), **Pump.fun Ecosystem** (+1.3%, 15.8% velocity), **Solana Meme** (+1.2%, 14.3% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $36.24M | +3.3% | $99.19M | 273.7% | Breakout Inflow |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $685.39M | +1.3% | $108.55M | 15.8% | Breakout Inflow |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.66B | +1.2% | $237.66M | 14.3% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.33B | +0.7% | $337.34M | 5.3% | Steady Accumulation |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $67.93B | +0.5% | $2.85B | 4.2% | Steady Accumulation |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $830.67M | +0.2% | $64.92M | 7.8% | Steady Accumulation |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $604.76M | -0.2% | $98.48M | 16.3% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $864.18M | -0.4% | $176.47M | 20.4% | High-Velocity Churn |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $22.63B | -0.5% | $1.37B | 6.1% | Cooling Laggard |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.35B | -5.8% | $236.37M | 10.1% | Cooling Laggard |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
