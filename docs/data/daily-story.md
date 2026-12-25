# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-25T12:55:31.271Z`  
> **Coverage:** **154** live Solana pools ($102.33M reserve depth · $356.83M 24h volume) · **127** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $62.24 (+2.7% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **39.6%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **41.6%** exhibit >15x wash-volume churn (PumpSwap peaks at 72.7%).

- **Liquidity Reality vs Headline Volume:** Across **154** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$20.3K**. Traders sizing >$2,500 orders face >5% price impact on **60.4%** of tracked pools despite **$356.83M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **127** long-tail base mints shows **82.7%** (105 tokens) have revoked **both** Mint and Freeze authorities (**73.2%** deployed via Solana Token-2022), leaving **22** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Pump.fun Ecosystem** leads 24h momentum at **+7.3%** (14.2% Vol/MCap velocity), opening a **12.4%** dispersion spread over **LST Governance** (**-5.1%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 40 | $1.5K | 0.0% | 0.0% | 42.5% (17) | 100.0% |
| **PumpSwap** | 33 | $42.0K | 66.7% | 45.5% | 72.7% (24) | 100.0% |
| **Raydium AMM** | 21 | $24.2K | 76.2% | 38.1% | 47.6% (10) | 78.9% |
| **Orca Whirlpool** | 20 | $252.1K | 95.0% | 75.0% | 10.0% (2) | 40.0% |
| **Raydium CLMM** | 20 | $165.7K | 85.0% | 55.0% | 10.0% (2) | 64.3% |
| **Meteora DLMM** | 20 | $76.9K | 70.0% | 60.0% | 45.0% (9) | 36.4% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$8.77M**, 24h Vol **$718.4K** (0.08x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$2.62M**, 24h Vol **$346.5K** (0.13x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **USELESS / SOL** (Raydium AMM) — Reserve **$2.83M**, 24h Vol **$813.3K** (0.29x turnover), Forensic Score **95/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp) · [Solscan Mint](https://solscan.io/token/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **KEKIUS / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($3.25M 24h volume on $2.0K liquidity, 13.78 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DFt28PMD2Baa6BJ4zAXzQjuYU7nb1fBm4QG2foNmPnFJ) · [Pool](https://solscan.io/account/DFt28PMD2Baa6BJ4zAXzQjuYU7nb1fBm4QG2foNmPnFJ))
- **QSOLC / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($2.01M 24h volume on $2.0K liquidity, 15.16 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/9mh3zRJpb2W56ZZJPE58S9Z1akF2QuNMzxnLxw2gNArV) · [Pool](https://solscan.io/account/9mh3zRJpb2W56ZZJPE58S9Z1akF2QuNMzxnLxw2gNArV))
- **SI / SOL** (PumpSwap) — **881.52x Vol/Reserve** ($1.63M 24h volume on $1.8K liquidity, 13.38 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/7AV1VaBuvP2p6KK9xgb2Me9NMcoveP9ZUPMUNaNmaZ5q) · [Pool](https://solscan.io/account/7AV1VaBuvP2p6KK9xgb2Me9NMcoveP9ZUPMUNaNmaZ5q))
- **USFF / SOL** (PumpSwap) — **Post-Volume LP Drain** ($21.09M 24h volume, remaining reserve **$0**, 89.66 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3NjtPorojLUEcFgX3HobuWNdoFzXJAN1C8bYFnQYPaF7) · [Pool](https://solscan.io/account/3NjtPorojLUEcFgX3HobuWNdoFzXJAN1C8bYFnQYPaF7))
- **FCR / SOL** (PumpSwap) — **Post-Volume LP Drain** ($21.07M 24h volume, remaining reserve **$0.770**, 93.19 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/CB6LT5hcPVYz5midzfCwnakNC8dzwvsSER8ZszmrkMQb) · [Pool](https://solscan.io/account/CB6LT5hcPVYz5midzfCwnakNC8dzwvsSER8ZszmrkMQb))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$19.29M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$7.12M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$2.84M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Pump.fun Ecosystem** (+7.3%, 14.2% velocity), **Liquid Staking (LST)** (+1.9%, 30.6% velocity), **Solana Meme** (+1.9%, 14.6% velocity), **AI Agent Launchpads** (+1.6%, 16.2% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $688.20M | +7.3% | $97.97M | 14.2% | Breakout Inflow |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $917.16M | +1.9% | $280.73M | 30.6% | Breakout Inflow |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.78B | +1.9% | $258.79M | 14.6% | Breakout Inflow |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $644.96M | +1.6% | $104.68M | 16.2% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.78B | +1.3% | $362.02M | 5.3% | Steady Accumulation |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $26.05B | +1.3% | $1.61B | 6.2% | Steady Accumulation |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $71.18B | +0.8% | $1.61B | 2.3% | Steady Accumulation |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $902.03M | +0.8% | $115.46M | 12.8% | Steady Accumulation |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.94B | -1.1% | $227.83M | 7.8% | Cooling Laggard |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $39.82M | -5.1% | $156.18M | 392.2% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
