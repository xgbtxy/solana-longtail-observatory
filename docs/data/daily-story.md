# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-28T15:17:30.855Z`  
> **Coverage:** **152** live Solana pools ($91.24M reserve depth · $319.84M 24h volume) · **122** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $58.97 (-2.5% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **36.8%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 80.0%), while **47.4%** exhibit >15x wash-volume churn (PumpSwap peaks at 60.0%).

- **Liquidity Reality vs Headline Volume:** Across **152** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$12.5K**. Traders sizing >$2,500 orders face >5% price impact on **63.2%** of tracked pools despite **$319.84M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **122** long-tail base mints shows **78.7%** (96 tokens) have revoked **both** Mint and Freeze authorities (**68.0%** deployed via Solana Token-2022), leaving **26** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Real World Assets (RWA)** leads 24h momentum at **+73.7%** (2.1% Vol/MCap velocity), opening a **78.3%** dispersion spread over **LST Governance** (**-4.7%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 39 | $1.3K | 2.6% | 0.0% | 46.2% (18) | 100.0% |
| **PumpSwap** | 30 | $39.7K | 66.7% | 43.3% | 60.0% (18) | 100.0% |
| **Raydium AMM** | 21 | $21.0K | 71.4% | 33.3% | 57.1% (12) | 50.0% |
| **Raydium CLMM** | 21 | $12.8K | 52.4% | 42.9% | 52.4% (11) | 71.4% |
| **Orca Whirlpool** | 20 | $357.8K | 85.0% | 80.0% | 10.0% (2) | 41.7% |
| **Meteora DLMM** | 20 | $67.2K | 75.0% | 55.0% | 55.0% (11) | 46.2% |
| **Raydium Launchlab** | 1 | $0 | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **arc / SOL** (Raydium AMM) — Reserve **$2.50M**, 24h Vol **$1.23M** (0.49x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/J3b6dvheS2Y1cbMtVz5TCWXNegSjJDbUKxdUVDPoqmS7) · [Solscan Mint](https://solscan.io/token/61V8vBaqAGMpgDQi4JcAwo1dmBGHsyhzodcPqnEVpump))
- **pippin / SOL** (Raydium AMM) — Reserve **$2.35M**, 24h Vol **$2.05M** (0.87x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8WwcNqdZjCY5Pt7AkhupAFknV2txca9sq6YBkGzLbvdt) · [Solscan Mint](https://solscan.io/token/Dfh5DzRgSvvCFDoYc2ciTkMrbDfRKybA4SoFbPmApump))
- **TROLL / SOL** (PumpSwap) — Reserve **$1.87M**, 24h Vol **$1.15M** (0.61x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4w2cysotX6czaUGmmWg13hDpY4QEMG2CzeKYEQyK9Ama) · [Solscan Mint](https://solscan.io/token/5UUH9RTDiSpq6HKS6bp4NdU9PNJpXRXuiw6ShBTBhgH2))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **CLAVICULAR / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($2.42M 24h volume on $1.7K liquidity, 14.27 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/GVRV7BLRTsn57sLdk2H223dPkpz3r4BeCSpwG4vnYUm) · [Pool](https://solscan.io/account/GVRV7BLRTsn57sLdk2H223dPkpz3r4BeCSpwG4vnYUm))
- **RUSHMINE / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.61M 24h volume on $1.4K liquidity, 14.46 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/9WCqwrnYZYVzDe1nGYMSYCNdxLe8HySTpRe7dLFS5CjV) · [Pool](https://solscan.io/account/9WCqwrnYZYVzDe1nGYMSYCNdxLe8HySTpRe7dLFS5CjV))
- **RUSH / USDC** (Meteora DLMM) — **373.86x Vol/Reserve** ($4.51M 24h volume on $12.1K liquidity, 5.99 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/A2WfsNoCP8yjxdNirEm5zVgjsM7roYtzDASQSVbffQJR) · [Pool](https://solscan.io/account/A2WfsNoCP8yjxdNirEm5zVgjsM7roYtzDASQSVbffQJR))
- **FCR / SOL** (PumpSwap) — **Post-Volume LP Drain** ($35.63M 24h volume, remaining reserve **$0.0200**, 138.48 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Hz9L8ZvhJpbTuC9nkNRMU6TPneSMgzs3nyAEbnXLruY2) · [Pool](https://solscan.io/account/Hz9L8ZvhJpbTuC9nkNRMU6TPneSMgzs3nyAEbnXLruY2))
- **USFF / SOL** (PumpSwap) — **Post-Volume LP Drain** ($34.09M 24h volume, remaining reserve **$0.0200**, 140.29 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/EuwxKRgoWpyWaghogQWV7DYsDVCDWJKgiq1okGqKVZpB) · [Pool](https://solscan.io/account/EuwxKRgoWpyWaghogQWV7DYsDVCDWJKgiq1okGqKVZpB))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$5.70M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **RUSH / USDC** (Meteora DLMM) — **Mint Authority ACTIVE** on `SATq...RUSH`, 24h Vol **$4.51M** ([Solscan Mint](https://solscan.io/token/SATqS9DYpLQsM2z51P4QCoqJRHa5wboV4qjJerJRUSH) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/A2WfsNoCP8yjxdNirEm5zVgjsM7roYtzDASQSVbffQJR))
- **RUSH / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `SATq...RUSH`, 24h Vol **$4.04M** ([Solscan Mint](https://solscan.io/token/SATqS9DYpLQsM2z51P4QCoqJRHa5wboV4qjJerJRUSH) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/AFdizLL2M716aPcV8gu4azEL3JxFpT7wWFgjVwNU3RNm))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Pump.fun Ecosystem** (+1.6%, 14.8% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $70.77B | +73.7% | $1.46B | 2.1% | Steady Accumulation |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $686.21M | +1.6% | $101.46M | 14.8% | Breakout Inflow |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.94B | +0.6% | $239.65M | 8.2% | Steady Accumulation |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $870.78M | -1.3% | $208.94M | 24.0% | High-Velocity Churn |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $25.54B | -1.7% | $1.26B | 4.9% | Cooling Laggard |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.69B | -2.0% | $210.87M | 12.4% | Cooling Laggard |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $858.40M | -2.2% | $194.33M | 22.6% | High-Velocity Churn |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $615.73M | -3.2% | $103.81M | 16.9% | High-Velocity Churn |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.57B | -3.4% | $350.10M | 5.3% | Cooling Laggard |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $37.83M | -4.7% | $102.02M | 269.7% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
