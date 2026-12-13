# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-13T20:44:42.294Z`  
> **Coverage:** **136** live Solana pools ($70.20M reserve depth · $142.41M 24h volume) · **114** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $57.97 (+0.7% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **40.4%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **30.1%** exhibit >15x wash-volume churn (PumpSwap peaks at 60.0%).

- **Liquidity Reality vs Headline Volume:** Across **136** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$20.1K**. Traders sizing >$2,500 orders face >5% price impact on **59.6%** of tracked pools despite **$142.41M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **114** long-tail base mints shows **88.6%** (101 tokens) have revoked **both** Mint and Freeze authorities (**72.8%** deployed via Solana Token-2022), leaving **13** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **DEX & AMM Venues** leads 24h momentum at **+3.1%** (5.2% Vol/MCap velocity), opening a **4.7%** dispersion spread over **LST Governance** (**-1.5%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 39 | $1.3K | 0.0% | 0.0% | 25.6% (10) | 100.0% |
| **PumpSwap** | 35 | $40.7K | 65.7% | 42.9% | 60.0% (21) | 100.0% |
| **Raydium AMM** | 21 | $211.9K | 90.5% | 57.1% | 4.8% (1) | 89.5% |
| **Meteora DLMM** | 21 | $97.8K | 71.4% | 61.9% | 42.9% (9) | 46.2% |
| **Orca Whirlpool** | 20 | $419.3K | 100.0% | 75.0% | 0.0% (0) | 50.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$8.07M**, 24h Vol **$535.8K** (0.07x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$3.71M**, 24h Vol **$353.9K** (0.1x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **arc / SOL** (Raydium AMM) — Reserve **$2.23M**, 24h Vol **$306.6K** (0.14x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/J3b6dvheS2Y1cbMtVz5TCWXNegSjJDbUKxdUVDPoqmS7) · [Solscan Mint](https://solscan.io/token/61V8vBaqAGMpgDQi4JcAwo1dmBGHsyhzodcPqnEVpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **BEATCAT / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.38M 24h volume on $1.3K liquidity, 10.56 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/AoDhuwdX8SuoN4UjzLtiwT6PWhWGkd2AbmF2U2KkqcQQ) · [Pool](https://solscan.io/account/AoDhuwdX8SuoN4UjzLtiwT6PWhWGkd2AbmF2U2KkqcQQ))
- **BEPE / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.40M 24h volume on $1.4K liquidity, 11.8 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/AicRYAKeHjwCWUW2ihrSZkpafqoQ83AhBGLwXzw7NzYY) · [Pool](https://solscan.io/account/AicRYAKeHjwCWUW2ihrSZkpafqoQ83AhBGLwXzw7NzYY))
- **TRUMPMAS / SOL** (PumpSwap) — **710.26x Vol/Reserve** ($951.1K 24h volume on $1.3K liquidity, 7.94 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3HhjPttun3Wr1DzHUKtwk6bPyniisjYf57vBXGAHay59) · [Pool](https://solscan.io/account/3HhjPttun3Wr1DzHUKtwk6bPyniisjYf57vBXGAHay59))
- **TENEO / SOL** (PumpSwap) — **Post-Volume LP Drain** ($6.04M 24h volume, remaining reserve **$0.0400**, 33.81 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2drKgCaA216TyGHDqRMLQ9cKmw7q8BEUeUTPyKqhZScJ) · [Pool](https://solscan.io/account/2drKgCaA216TyGHDqRMLQ9cKmw7q8BEUeUTPyKqhZScJ))
- **SOL / USDC** (Meteora DLMM) — **Post-Volume LP Drain** ($316.5K 24h volume, remaining reserve **$460.70**, 7.19 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/G3DqVyA7bUTbZdsMtWeW5SCAT6partuKjggNDtpy5Lqk) · [Pool](https://solscan.io/account/G3DqVyA7bUTbZdsMtWeW5SCAT6partuKjggNDtpy5Lqk))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$3.08M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ANT / SOL** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$794.9K** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/XcATqTyxC2JCT8mUqC1buEEiBWEpaBUPXg81ErnBvWD))
- **CASH / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `CASH...CASH`, 24h Vol **$745.7K** ([Solscan Mint](https://solscan.io/token/CASHx9KJUStyftLFWGvEVf59SGeG9sh5FfcnZMVPCASH) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/3wijQvPKm6jHQrAkfPpok5o8WjCWPm1DGG17NmeW8q1w))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **AI Agent Launchpads** (+1.1%, 9.9% velocity), **Solana Meme** (+0.6%, 12.6% velocity), **Pump.fun Ecosystem** (+0.5%, 14.0% velocity), **Liquid Staking (LST)** (+0.3%, 14.9% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $23.38B | +3.1% | $1.22B | 5.2% | Steady Accumulation |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.37B | +3.1% | $160.86M | 6.8% | Steady Accumulation |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $604.44M | +1.1% | $59.72M | 9.9% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.43B | +0.9% | $260.12M | 4.0% | Steady Accumulation |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.64B | +0.6% | $207.04M | 12.6% | Breakout Inflow |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $69.51B | +0.5% | $1.08B | 1.6% | Steady Accumulation |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $683.43M | +0.5% | $95.84M | 14.0% | Breakout Inflow |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $851.05M | +0.3% | $126.66M | 14.9% | Breakout Inflow |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $864.75M | -0.5% | $72.29M | 8.4% | Cooling Laggard |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $37.18M | -1.5% | $75.66M | 203.5% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
