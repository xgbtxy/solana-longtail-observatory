# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-26T12:14:31.377Z`  
> **Coverage:** **155** live Solana pools ($81.18M reserve depth · $512.21M 24h volume) · **130** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $59.99 (-3.8% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **36.8%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **40.6%** exhibit >15x wash-volume churn (PumpSwap peaks at 79.4%).

- **Liquidity Reality vs Headline Volume:** Across **155** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$13.2K**. Traders sizing >$2,500 orders face >5% price impact on **63.2%** of tracked pools despite **$512.21M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **130** long-tail base mints shows **85.4%** (111 tokens) have revoked **both** Mint and Freeze authorities (**66.9%** deployed via Solana Token-2022), leaving **19** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **LST Governance** leads 24h momentum at **+2.7%** (237.3% Vol/MCap velocity), opening a **5.8%** dispersion spread over **DEX Aggregators** (**-3.1%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 39 | $1.4K | 0.0% | 0.0% | 41.0% (16) | 100.0% |
| **PumpSwap** | 34 | $16.8K | 52.9% | 32.4% | 79.4% (27) | 100.0% |
| **Raydium AMM** | 21 | $20.5K | 66.7% | 33.3% | 42.9% (9) | 100.0% |
| **Orca Whirlpool** | 20 | $243.5K | 85.0% | 75.0% | 10.0% (2) | 36.4% |
| **Raydium CLMM** | 20 | $256.8K | 90.0% | 65.0% | 5.0% (1) | 57.1% |
| **Meteora DLMM** | 20 | $67.2K | 65.0% | 55.0% | 40.0% (8) | 50.0% |
| **Fluxbeam** | 1 | $608.24 | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **CATE / SOL** (PumpSwap) — Reserve **$1.21M**, 24h Vol **$151.1K** (0.12x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/HMzvsEEmtzHhvZNw9uwbaG85HCTmFnkbhzUx16cy7ca3) · [Solscan Mint](https://solscan.io/token/Ai66LHZG9MCzg1WKdawwqduVAXpNDUuV8M3uyq5ppump))
- **USELESS / SOL** (Raydium AMM) — Reserve **$2.89M**, 24h Vol **$1.21M** (0.42x turnover), Forensic Score **95/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp) · [Solscan Mint](https://solscan.io/token/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk))
- **Ban / SOL** (Raydium AMM) — Reserve **$1.82M**, 24h Vol **$740.3K** (0.41x turnover), Forensic Score **95/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DmAsjXoceoL5vTKZbYpTpXPo7MKm16FMfNMm3PJFiUha) · [Solscan Mint](https://solscan.io/token/9PR7nCP9DpcUotnDPVLUBUZKu5WAYkwrCUx9wDnSpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **SANT / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($2.60M 24h volume on $2.0K liquidity, 19.08 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/BLSEbsevyDYKJaoVsyby2nMDrisoDx2GZLAoB5pUqeE2) · [Pool](https://solscan.io/account/BLSEbsevyDYKJaoVsyby2nMDrisoDx2GZLAoB5pUqeE2))
- **wobbles / SOL** (PumpSwap) — **837.54x Vol/Reserve** ($1.33M 24h volume on $1.6K liquidity, 11.65 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8AQGNc6kWFnBGTG4FSgrrwL5UitKeBoc4AHKBVvyZuyR) · [Pool](https://solscan.io/account/8AQGNc6kWFnBGTG4FSgrrwL5UitKeBoc4AHKBVvyZuyR))
- **DSI / SOL** (PumpSwap) — **497.97x Vol/Reserve** ($672.1K 24h volume on $1.3K liquidity, 3.7 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DYPJ3TEHdf5T5F85DfQoDuJJRBgEh3K39pNUmWT6MecR) · [Pool](https://solscan.io/account/DYPJ3TEHdf5T5F85DfQoDuJJRBgEh3K39pNUmWT6MecR))
- **FCR / SOL** (PumpSwap) — **Post-Volume LP Drain** ($125.80M 24h volume, remaining reserve **$0**, 4203.74 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Go4xffmuQ1hm3mG1oAXrN1otd7uXCnjPu7aw9PwNYqT4) · [Pool](https://solscan.io/account/Go4xffmuQ1hm3mG1oAXrN1otd7uXCnjPu7aw9PwNYqT4))
- **UGR / SOL** (PumpSwap) — **Post-Volume LP Drain** ($112.02M 24h volume, remaining reserve **$0.0100**, 43.47 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/88RpBjAwSefV9dFx3FXtnTgeShaCY76ikxRBAhH5YjjX) · [Pool](https://solscan.io/account/88RpBjAwSefV9dFx3FXtnTgeShaCY76ikxRBAhH5YjjX))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$6.69M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$3.81M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))
- **ORCA / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `orca...ktZE`, 24h Vol **$3.37M** ([Solscan Mint](https://solscan.io/token/orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/Hxw77h9fEx598afiiZunwHaX3vYu9UskDk9EpPNZp1mG))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **LST Governance** (+2.7%, 237.3% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $40.85M | +2.7% | $96.92M | 237.3% | Breakout Inflow |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $71.38B | +0.4% | $881.70M | 1.2% | Steady Accumulation |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.73B | -0.7% | $319.72M | 4.8% | Cooling Laggard |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.92B | -1.1% | $162.17M | 5.5% | Cooling Laggard |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $25.81B | -1.2% | $1.11B | 4.3% | Cooling Laggard |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $636.72M | -1.3% | $88.92M | 14.0% | High-Velocity Churn |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $671.52M | -1.8% | $85.99M | 12.8% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $898.03M | -2.2% | $155.51M | 17.3% | High-Velocity Churn |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.73B | -2.5% | $182.58M | 10.6% | High-Velocity Churn |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $878.38M | -3.1% | $90.75M | 10.3% | Cooling Laggard |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
