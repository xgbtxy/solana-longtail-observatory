# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-06T19:31:37.144Z`  
> **Coverage:** **155** live Solana pools ($114.49M reserve depth · $403.18M 24h volume) · **122** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $61.70 (+10.7% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **44.5%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 76.2%), while **36.8%** exhibit >15x wash-volume churn (PumpSwap peaks at 74.2%).

- **Liquidity Reality vs Headline Volume:** Across **155** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$30.8K**. Traders sizing >$2,500 orders face >5% price impact on **55.5%** of tracked pools despite **$403.18M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **122** long-tail base mints shows **86.1%** (105 tokens) have revoked **both** Mint and Freeze authorities (**66.4%** deployed via Solana Token-2022), leaving **17** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Pump.fun Ecosystem** leads 24h momentum at **+14.7%** (18.2% Vol/MCap velocity), opening a **14.7%** dispersion spread over **LST Governance** (**+0.1%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 40 | $1.4K | 0.0% | 0.0% | 35.0% (14) | 100.0% |
| **PumpSwap** | 31 | $14.5K | 54.8% | 29.0% | 74.2% (23) | 100.0% |
| **Meteora DLMM** | 22 | $122.6K | 86.4% | 72.7% | 31.8% (7) | 45.5% |
| **Raydium AMM** | 21 | $1.02M | 85.7% | 71.4% | 23.8% (5) | 100.0% |
| **Orca Whirlpool** | 21 | $820.1K | 95.2% | 76.2% | 14.3% (3) | 54.5% |
| **Raydium CLMM** | 20 | $265.0K | 85.0% | 65.0% | 25.0% (5) | 40.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$8.23M**, 24h Vol **$1.25M** (0.15x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$3.47M**, 24h Vol **$3.14M** (0.91x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **pippin / SOL** (Raydium AMM) — Reserve **$2.35M**, 24h Vol **$881.5K** (0.37x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8WwcNqdZjCY5Pt7AkhupAFknV2txca9sq6YBkGzLbvdt) · [Solscan Mint](https://solscan.io/token/Dfh5DzRgSvvCFDoYc2ciTkMrbDfRKybA4SoFbPmApump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **SOL / USDC** (Raydium CLMM) — **>999x (LP Drained) Vol/Reserve** ($1.73M 24h volume on $1.2K liquidity, 5.42 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/G27y1ZPyDTkndb1FG6gwphR7mwtWRaiFyshg1J4FTWYb) · [Pool](https://solscan.io/account/G27y1ZPyDTkndb1FG6gwphR7mwtWRaiFyshg1J4FTWYb))
- **PMC / SOL** (PumpSwap) — **852.30x Vol/Reserve** ($1.93M 24h volume on $2.3K liquidity, 25.32 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8S87FDn8EPKaPsZUMgV4PTbFLzEtnSZk4VCgYgvR3mcV) · [Pool](https://solscan.io/account/8S87FDn8EPKaPsZUMgV4PTbFLzEtnSZk4VCgYgvR3mcV))
- **QXM / SOL** (PumpSwap) — **827.14x Vol/Reserve** ($1.32M 24h volume on $1.6K liquidity, 32.55 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/hSYPiehruupYbHk9usxZWG8iZwk566qu5ePmVrknw3W) · [Pool](https://solscan.io/account/hSYPiehruupYbHk9usxZWG8iZwk566qu5ePmVrknw3W))
- **FEPE / SOL** (PumpSwap) — **Post-Volume LP Drain** ($34.52M 24h volume, remaining reserve **$0**, 43.31 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DfYJZYPasr69PnqWNm8kgi7cGeDeMa9c2d55eyyMgcSu) · [Pool](https://solscan.io/account/DfYJZYPasr69PnqWNm8kgi7cGeDeMa9c2d55eyyMgcSu))
- **MOTES / SOL** (PumpSwap) — **Post-Volume LP Drain** ($29.65M 24h volume, remaining reserve **$0**, 35.69 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3fA7b82Mk9cbfnZc6DqdwNkcmRTKQ6LiRo3R5qZ6tYst) · [Pool](https://solscan.io/account/3fA7b82Mk9cbfnZc6DqdwNkcmRTKQ6LiRo3R5qZ6tYst))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$15.25M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$12.15M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))
- **HYPE / SOL** (Meteora DLMM) — **Mint Authority ACTIVE** on `98sM...Mh5g`, 24h Vol **$4.52M** ([Solscan Mint](https://solscan.io/token/98sMhvDwXj1RQi5c5Mndm3vPe9cBqPrbLaufMXFNMh5g) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/6oQ9wVex4mKZti2GsGCfD8FWTMMC9PLQkztRU5cd6MK8))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Pump.fun Ecosystem** (+14.7%, 18.2% velocity), **Solana Meme** (+9.1%, 21.0% velocity), **Liquid Staking (LST)** (+6.0%, 31.3% velocity), **AI Agent Launchpads** (+5.0%, 17.8% velocity), **LST Governance** (+0.1%, 553.1% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $689.60M | +14.7% | $125.28M | 18.2% | Breakout Inflow |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $890.92M | +14.1% | $83.64M | 9.4% | Steady Accumulation |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.67B | +9.1% | $351.25M | 21.0% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.35B | +7.5% | $442.06M | 7.0% | Steady Accumulation |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $23.74B | +6.2% | $1.92B | 8.1% | Steady Accumulation |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $908.19M | +6.0% | $284.45M | 31.3% | Breakout Inflow |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $616.73M | +5.0% | $109.84M | 17.8% | Breakout Inflow |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $68.96B | +2.7% | $2.07B | 3.0% | Steady Accumulation |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.42B | +2.3% | $231.54M | 9.6% | Steady Accumulation |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $37.21M | +0.1% | $205.79M | 553.1% | Breakout Inflow |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
