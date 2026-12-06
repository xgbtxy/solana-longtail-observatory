# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-06T06:51:46.534Z`  
> **Coverage:** **153** live Solana pools ($116.93M reserve depth · $567.69M 24h volume) · **111** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $58.58 (+1.7% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **49.7%** of active Solana pools hold >$50K in real exit liquidity (Raydium AMM leads at 86.4%), while **33.3%** exhibit >15x wash-volume churn (Meteora DLMM peaks at 59.1%).

- **Liquidity Reality vs Headline Volume:** Across **153** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$46.8K**. Traders sizing >$2,500 orders face >5% price impact on **50.3%** of tracked pools despite **$567.69M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **111** long-tail base mints shows **87.4%** (97 tokens) have revoked **both** Mint and Freeze authorities (**65.8%** deployed via Solana Token-2022), leaving **14** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Pump.fun Ecosystem** leads 24h momentum at **+3.2%** (23.1% Vol/MCap velocity), opening a **5.9%** dispersion spread over **AI Agent Launchpads** (**-2.7%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 37 | $1.4K | 0.0% | 0.0% | 32.4% (12) | 100.0% |
| **PumpSwap** | 32 | $31.9K | 65.6% | 37.5% | 56.3% (18) | 100.0% |
| **Raydium AMM** | 22 | $1.14M | 90.9% | 86.4% | 9.1% (2) | 95.0% |
| **Meteora DLMM** | 22 | $80.9K | 72.7% | 63.6% | 59.1% (13) | 42.9% |
| **Orca Whirlpool** | 20 | $626.0K | 100.0% | 85.0% | 10.0% (2) | 37.5% |
| **Raydium CLMM** | 20 | $353.3K | 90.0% | 70.0% | 20.0% (4) | 42.9% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$7.85M**, 24h Vol **$1.34M** (0.17x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$3.18M**, 24h Vol **$1.69M** (0.53x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **pippin / SOL** (Raydium AMM) — Reserve **$2.15M**, 24h Vol **$900.3K** (0.42x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8WwcNqdZjCY5Pt7AkhupAFknV2txca9sq6YBkGzLbvdt) · [Solscan Mint](https://solscan.io/token/Dfh5DzRgSvvCFDoYc2ciTkMrbDfRKybA4SoFbPmApump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **SOL / USDC** (Raydium CLMM) — **747.66x Vol/Reserve** ($1.11M 24h volume on $1.5K liquidity, 5.89 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/AxUoLjciEgQKoqQmN5WUVPD37XcCQnGRvhyhu1BiMmrZ) · [Pool](https://solscan.io/account/AxUoLjciEgQKoqQmN5WUVPD37XcCQnGRvhyhu1BiMmrZ))
- **SOL / USDC** (Meteora DLMM) — **613.31x Vol/Reserve** ($834.1K 24h volume on $1.4K liquidity, 6.57 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/95zXFK4ZpEuZzkn9tVkyHqwQBs9Vi5mfW1678BekJLgZ) · [Pool](https://solscan.io/account/95zXFK4ZpEuZzkn9tVkyHqwQBs9Vi5mfW1678BekJLgZ))
- **QBTC / SOL** (PumpSwap) — **467.81x Vol/Reserve** ($797.1K 24h volume on $1.7K liquidity, 23 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2RSfpku7fRSoB964TsJWNXm3zc1NS89UmNXK6DQETahr) · [Pool](https://solscan.io/account/2RSfpku7fRSoB964TsJWNXm3zc1NS89UmNXK6DQETahr))
- **FEPE / SOL** (PumpSwap) — **Post-Volume LP Drain** ($34.52M 24h volume, remaining reserve **$0**, 43.31 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DfYJZYPasr69PnqWNm8kgi7cGeDeMa9c2d55eyyMgcSu) · [Pool](https://solscan.io/account/DfYJZYPasr69PnqWNm8kgi7cGeDeMa9c2d55eyyMgcSu))
- **QC / SOL** (PumpSwap) — **Post-Volume LP Drain** ($26.03M 24h volume, remaining reserve **$5.51**, 33.66 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/FvtE1BfR8WayP5uArBJtuFhvvvkQtKYTeG6gxYiSPKdT) · [Pool](https://solscan.io/account/FvtE1BfR8WayP5uArBJtuFhvvvkQtKYTeG6gxYiSPKdT))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$17.36M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$14.54M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))
- **CRCLx / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `Xsue...3bd1`, 24h Vol **$8.94M** ([Solscan Mint](https://solscan.io/token/XsueG8BtpquVJX9LVLLEGuViXUungE6WmK5YZ3p3bd1) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GYqHjuDzTiw7i52Xv1qohDE6eJr6eSZpsrBVikGZyaFV))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Pump.fun Ecosystem** (+3.2%, 23.1% velocity), **Solana Meme** (+0.8%, 30.1% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $643.31M | +3.2% | $148.67M | 23.1% | Breakout Inflow |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $68.39B | +1.4% | $2.70B | 3.9% | Steady Accumulation |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.38B | +0.9% | $277.96M | 11.7% | Steady Accumulation |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.59B | +0.8% | $478.25M | 30.1% | Breakout Inflow |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $820.75M | +0.7% | $86.11M | 10.5% | Steady Accumulation |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $22.58B | -0.1% | $2.98B | 13.2% | Cooling Laggard |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.07B | -0.5% | $555.90M | 9.2% | Cooling Laggard |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $36.84M | -0.9% | $405.99M | 1102.0% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $868.17M | -1.8% | $485.59M | 55.9% | High-Velocity Churn |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $594.06M | -2.7% | $124.72M | 21.0% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
