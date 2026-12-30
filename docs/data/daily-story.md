# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-30T13:30:31.230Z`  
> **Coverage:** **151** live Solana pools ($95.81M reserve depth · $298.79M 24h volume) · **129** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $60.20 (+1.2% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **39.7%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 80.0%), while **35.1%** exhibit >15x wash-volume churn (PumpSwap peaks at 75.0%).

- **Liquidity Reality vs Headline Volume:** Across **151** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$28.2K**. Traders sizing >$2,500 orders face >5% price impact on **60.3%** of tracked pools despite **$298.79M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **129** long-tail base mints shows **78.3%** (101 tokens) have revoked **both** Mint and Freeze authorities (**63.6%** deployed via Solana Token-2022), leaving **28** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Pump.fun Ecosystem** leads 24h momentum at **+5.5%** (12.8% Vol/MCap velocity), opening a **9.7%** dispersion spread over **LST Governance** (**-4.1%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 34 | $1.4K | 5.9% | 0.0% | 29.4% (10) | 100.0% |
| **PumpSwap** | 32 | $26.2K | 59.4% | 31.3% | 75.0% (24) | 100.0% |
| **Raydium AMM** | 21 | $41.5K | 95.2% | 47.6% | 9.5% (2) | 73.7% |
| **Orca Whirlpool** | 20 | $242.4K | 90.0% | 80.0% | 15.0% (3) | 58.3% |
| **Raydium CLMM** | 20 | $81.7K | 85.0% | 60.0% | 10.0% (2) | 40.0% |
| **Meteora DLMM** | 20 | $76.4K | 75.0% | 60.0% | 60.0% (12) | 30.8% |
| **Meteora DAMM v2** | 2 | $5.2K | 50.0% | 0.0% | 0.0% (0) | 100.0% |
| **Bags Fm** | 1 | $18.2K | 100.0% | 0.0% | 0.0% (0) | 100.0% |
| **Meteora DBC** | 1 | $0 | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$8.71M**, 24h Vol **$2.02M** (0.23x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **arc / SOL** (Raydium AMM) — Reserve **$2.55M**, 24h Vol **$380.8K** (0.15x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/J3b6dvheS2Y1cbMtVz5TCWXNegSjJDbUKxdUVDPoqmS7) · [Solscan Mint](https://solscan.io/token/61V8vBaqAGMpgDQi4JcAwo1dmBGHsyhzodcPqnEVpump))
- **pippin / SOL** (Raydium AMM) — Reserve **$2.38M**, 24h Vol **$496.1K** (0.21x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8WwcNqdZjCY5Pt7AkhupAFknV2txca9sq6YBkGzLbvdt) · [Solscan Mint](https://solscan.io/token/Dfh5DzRgSvvCFDoYc2ciTkMrbDfRKybA4SoFbPmApump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **QZEC / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.67M 24h volume on $1.3K liquidity, 10.15 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/7hGxjx98f8JfTsDXdEPxWgJBSHbYvwYmRmEjhCvaxmoT) · [Pool](https://solscan.io/account/7hGxjx98f8JfTsDXdEPxWgJBSHbYvwYmRmEjhCvaxmoT))
- **Max / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.96M 24h volume on $1.6K liquidity, 10.77 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/ArFbfr7Yg9XMEZWRYJzRnSdhBWCrczLfiXxx5VHi2CPm) · [Pool](https://solscan.io/account/ArFbfr7Yg9XMEZWRYJzRnSdhBWCrczLfiXxx5VHi2CPm))
- **HOGWARTS / SOL** (PumpSwap) — **864.95x Vol/Reserve** ($1.21M 24h volume on $1.4K liquidity, 6.52 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/CfunZa8LNqcCNqjm3xJKqmQiQ9qBujwGV3JgWt4wmYLe) · [Pool](https://solscan.io/account/CfunZa8LNqcCNqjm3xJKqmQiQ9qBujwGV3JgWt4wmYLe))
- **UAI / SOL** (PumpSwap) — **Post-Volume LP Drain** ($29.31M 24h volume, remaining reserve **$1.94**, 38.7 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/6xigrYAeD6UwG1TndkmTedXGHikpkUXjvUoyFy9a41bp) · [Pool](https://solscan.io/account/6xigrYAeD6UwG1TndkmTedXGHikpkUXjvUoyFy9a41bp))
- **QUANT / SOL** (PumpSwap) — **Post-Volume LP Drain** ($17.01M 24h volume, remaining reserve **$0**, 21.25 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/HGBRh3kSdQwSgM8y36KcxoLYbboPmuYK4R7RCthPNpCr) · [Pool](https://solscan.io/account/HGBRh3kSdQwSgM8y36KcxoLYbboPmuYK4R7RCthPNpCr))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$12.74M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$6.58M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$5.92M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Solana Meme** (+3.3%, 17.1% velocity), **Liquid Staking (LST)** (+1.1%, 25.9% velocity), **DEX Aggregators** (+0.9%, 35.0% velocity), **AI Agent Launchpads** (+0.5%, 13.6% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $749.47M | +5.5% | $95.78M | 12.8% | Steady Accumulation |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.80B | +3.3% | $307.89M | 17.1% | Breakout Inflow |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $887.37M | +1.1% | $230.15M | 25.9% | Breakout Inflow |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $70.25B | +0.9% | $1.77B | 2.5% | Steady Accumulation |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $890.57M | +0.9% | $312.12M | 35.0% | Breakout Inflow |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $616.00M | +0.5% | $83.80M | 13.6% | Breakout Inflow |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $24.94B | -1.8% | $2.13B | 8.5% | Cooling Laggard |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.47B | -2.7% | $589.59M | 9.1% | Cooling Laggard |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $3.09B | -3.5% | $228.60M | 7.4% | Cooling Laggard |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $35.18M | -4.1% | $89.13M | 253.3% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
