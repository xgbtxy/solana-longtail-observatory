# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-27T12:29:33.990Z`  
> **Coverage:** **157** live Solana pools ($90.46M reserve depth · $243.49M 24h volume) · **130** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $60.31 (+0.6% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **36.3%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 70.0%), while **38.2%** exhibit >15x wash-volume churn (PumpSwap peaks at 63.2%).

- **Liquidity Reality vs Headline Volume:** Across **157** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$18.9K**. Traders sizing >$2,500 orders face >5% price impact on **63.7%** of tracked pools despite **$243.49M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **130** long-tail base mints shows **83.8%** (109 tokens) have revoked **both** Mint and Freeze authorities (**70.0%** deployed via Solana Token-2022), leaving **21** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **DePIN** leads 24h momentum at **+1.7%** (5.0% Vol/MCap velocity), opening a **3.4%** dispersion spread over **LST Governance** (**-1.7%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **PumpSwap** | 38 | $21.6K | 60.5% | 31.6% | 63.2% (24) | 100.0% |
| **Pump.fun** | 32 | $1.3K | 0.0% | 0.0% | 46.9% (15) | 100.0% |
| **Meteora DLMM** | 21 | $65.1K | 61.9% | 57.1% | 38.1% (8) | 38.5% |
| **Orca Whirlpool** | 20 | $204.2K | 85.0% | 70.0% | 5.0% (1) | 41.7% |
| **Raydium AMM** | 20 | $22.1K | 70.0% | 40.0% | 35.0% (7) | 94.4% |
| **Raydium CLMM** | 20 | $138.0K | 70.0% | 50.0% | 25.0% (5) | 54.5% |
| **Meteora DBC** | 5 | $23.5K | 80.0% | 20.0% | 0.0% (0) | 100.0% |
| **Meteora DAMM v2** | 1 | $0.100 | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **pippin / SOL** (Raydium AMM) — Reserve **$2.42M**, 24h Vol **$326.8K** (0.14x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8WwcNqdZjCY5Pt7AkhupAFknV2txca9sq6YBkGzLbvdt) · [Solscan Mint](https://solscan.io/token/Dfh5DzRgSvvCFDoYc2ciTkMrbDfRKybA4SoFbPmApump))
- **arc / SOL** (Raydium AMM) — Reserve **$2.34M**, 24h Vol **$270.3K** (0.12x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/J3b6dvheS2Y1cbMtVz5TCWXNegSjJDbUKxdUVDPoqmS7) · [Solscan Mint](https://solscan.io/token/61V8vBaqAGMpgDQi4JcAwo1dmBGHsyhzodcPqnEVpump))
- **$1 / SOL** (Raydium AMM) — Reserve **$351.4K**, 24h Vol **$1.65M** (4.7x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/HzLxx6SoViXoqB2KYDGT1gWEckZ9ooRnv8n3xN6uvfez) · [Solscan Mint](https://solscan.io/token/GHichsGq8aPnqJyz6Jp1ASTK4PNLpB5KrD6XrfDjpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **$1PILLY / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.88M 24h volume on $1.7K liquidity, 9.1 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2s3q4rGCtwZju46dRbhrfum1CNfW4XseGEsk8k9FPji5) · [Pool](https://solscan.io/account/2s3q4rGCtwZju46dRbhrfum1CNfW4XseGEsk8k9FPji5))
- **ZANT / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.87M 24h volume on $1.7K liquidity, 10.85 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4sef85vCU9NE7NUF6UfbeuudwvLrGs6kUYXbpsb4Q3WF) · [Pool](https://solscan.io/account/4sef85vCU9NE7NUF6UfbeuudwvLrGs6kUYXbpsb4Q3WF))
- **1SOL / SOL** (PumpSwap) — **893.89x Vol/Reserve** ($1.50M 24h volume on $1.7K liquidity, 10.89 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/7HYeEa8BZoKKjSrUXFVMRcLTStfoVPEJHZBByqAJu1tg) · [Pool](https://solscan.io/account/7HYeEa8BZoKKjSrUXFVMRcLTStfoVPEJHZBByqAJu1tg))
- **UGR / SOL** (PumpSwap) — **Post-Volume LP Drain** ($30.16M 24h volume, remaining reserve **$0**, 2621.07 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/5ERZQ9b3PVG4ePtubJ2u7S3uxbybiuoFDZaK9mWen9SX) · [Pool](https://solscan.io/account/5ERZQ9b3PVG4ePtubJ2u7S3uxbybiuoFDZaK9mWen9SX))
- **HELP / SOL** (PumpSwap) — **Post-Volume LP Drain** ($19.50M 24h volume, remaining reserve **$0**, 24.42 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2qo53CVRAGz2ZQkgY78FHNitURpBg1rwMcQYkPhuxfNy) · [Pool](https://solscan.io/account/2qo53CVRAGz2ZQkgY78FHNitURpBg1rwMcQYkPhuxfNy))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$2.01M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ORCA / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `orca...ktZE`, 24h Vol **$1.23M** ([Solscan Mint](https://solscan.io/token/orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/Hxw77h9fEx598afiiZunwHaX3vYu9UskDk9EpPNZp1mG))
- **wXMR / SOL** (Meteora DLMM) — **Mint Authority ACTIVE** on `WXMR...teJp`, 24h Vol **$795.0K** ([Solscan Mint](https://solscan.io/token/WXMRyRZhsa19ety5erZhHg4N3xj3EVN92u94422teJp) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/BFKBQT4yFZPtzyttHQayNmjDJYduvFaPXuytMgnaqexV))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Pump.fun Ecosystem** (+1.1%, 12.1% velocity), **Solana Meme** (+0.8%, 8.9% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.83B | +1.7% | $339.58M | 5.0% | Steady Accumulation |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $675.68M | +1.1% | $81.95M | 12.1% | Breakout Inflow |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.74B | +0.8% | $153.84M | 8.9% | Breakout Inflow |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $25.88B | +0.4% | $926.33M | 3.6% | Steady Accumulation |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $40.79B | +0.3% | $693.26M | 1.7% | Steady Accumulation |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.92B | +0.2% | $139.17M | 4.8% | Steady Accumulation |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $875.82M | -0.1% | $73.21M | 8.4% | Cooling Laggard |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $635.14M | -0.1% | $62.62M | 9.9% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $890.30M | -0.7% | $137.96M | 15.5% | High-Velocity Churn |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $39.96M | -1.7% | $99.90M | 250.0% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
