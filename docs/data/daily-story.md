# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-08T17:31:34.446Z`  
> **Coverage:** **154** live Solana pools ($112.33M reserve depth · $371.40M 24h volume) · **121** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $59.47 (-1.1% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **47.4%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 85.0%), while **33.1%** exhibit >15x wash-volume churn (PumpSwap peaks at 47.1%).

- **Liquidity Reality vs Headline Volume:** Across **154** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$37.5K**. Traders sizing >$2,500 orders face >5% price impact on **52.6%** of tracked pools despite **$371.40M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **121** long-tail base mints shows **83.5%** (101 tokens) have revoked **both** Mint and Freeze authorities (**66.9%** deployed via Solana Token-2022), leaving **20** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Pump.fun Ecosystem** leads 24h momentum at **+2.1%** (15.1% Vol/MCap velocity), opening a **4.7%** dispersion spread over **AI Agents** (**-2.6%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **PumpSwap** | 34 | $35.6K | 67.6% | 41.2% | 47.1% (16) | 100.0% |
| **Pump.fun** | 33 | $1.5K | 0.0% | 0.0% | 39.4% (13) | 100.0% |
| **Raydium AMM** | 21 | $734.0K | 81.0% | 66.7% | 23.8% (5) | 94.7% |
| **Orca Whirlpool** | 20 | $983.6K | 100.0% | 85.0% | 10.0% (2) | 44.4% |
| **Raydium CLMM** | 20 | $222.5K | 85.0% | 65.0% | 35.0% (7) | 40.0% |
| **Meteora DLMM** | 20 | $112.5K | 90.0% | 75.0% | 40.0% (8) | 20.0% |
| **Letsbonk Fun** | 5 | $2.6K | 0.0% | 0.0% | 0.0% (0) | 100.0% |
| **Meteora DAMM v2** | 1 | $1.5K | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$8.27M**, 24h Vol **$1.02M** (0.12x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$3.35M**, 24h Vol **$491.7K** (0.15x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **arc / SOL** (Raydium AMM) — Reserve **$2.36M**, 24h Vol **$975.5K** (0.41x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/J3b6dvheS2Y1cbMtVz5TCWXNegSjJDbUKxdUVDPoqmS7) · [Solscan Mint](https://solscan.io/token/61V8vBaqAGMpgDQi4JcAwo1dmBGHsyhzodcPqnEVpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **MIM / SOL** (PumpSwap) — **823.47x Vol/Reserve** ($1.56M 24h volume on $1.9K liquidity, 10.12 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2zxdJf35pxRRHWANdaV7qbi6xFpsw8cuN86oQzXFrKK8) · [Pool](https://solscan.io/account/2zxdJf35pxRRHWANdaV7qbi6xFpsw8cuN86oQzXFrKK8))
- **BitJesus / SOL** (PumpSwap) — **704.39x Vol/Reserve** ($932.4K 24h volume on $1.3K liquidity, 20.5 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Di7aTseBoaTtjvGudNDgypH9AvWq4Qzd9CF3XoRPma3Y) · [Pool](https://solscan.io/account/Di7aTseBoaTtjvGudNDgypH9AvWq4Qzd9CF3XoRPma3Y))
- **Squirrel / SOL** (PumpSwap) — **696.81x Vol/Reserve** ($1.04M 24h volume on $1.5K liquidity, 6.64 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/5tSTeHpMyz9fH4wttZ74YvNggwicVCBrgC5WdfGFUzAV) · [Pool](https://solscan.io/account/5tSTeHpMyz9fH4wttZ74YvNggwicVCBrgC5WdfGFUzAV))
- **QRL / SOL** (PumpSwap) — **Post-Volume LP Drain** ($27.89M 24h volume, remaining reserve **$0.590**, 33.01 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/FkUatvvWa1SPvRxSvQxfnJJgpiWMPmGe9JyMRjrLVxkH) · [Pool](https://solscan.io/account/FkUatvvWa1SPvRxSvQxfnJJgpiWMPmGe9JyMRjrLVxkH))
- **GTA 7 VII / SOL** (PumpSwap) — **Post-Volume LP Drain** ($23.23M 24h volume, remaining reserve **$0.0400**, 25.82 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/D5E5HDh4DS9q5UC3RjSNTEq5NKNAbsLCm3R5rr5RSkmL) · [Pool](https://solscan.io/account/D5E5HDh4DS9q5UC3RjSNTEq5NKNAbsLCm3R5rr5RSkmL))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$20.96M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$8.95M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$5.55M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Pump.fun Ecosystem** (+2.1%, 15.1% velocity), **LST Governance** (+0.7%, 483.7% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $681.02M | +2.1% | $103.02M | 15.1% | Breakout Inflow |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $68.65B | +1.4% | $2.32B | 3.4% | Steady Accumulation |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $37.14M | +0.7% | $179.64M | 483.7% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.34B | -0.2% | $316.77M | 5.0% | Cooling Laggard |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.65B | -0.2% | $270.12M | 16.4% | High-Velocity Churn |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $22.30B | -0.3% | $1.55B | 7.0% | Cooling Laggard |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $609.80M | -0.6% | $89.11M | 14.6% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $884.58M | -0.8% | $258.79M | 29.3% | High-Velocity Churn |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $835.30M | -2.6% | $60.46M | 7.2% | Cooling Laggard |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.40B | -2.6% | $187.31M | 7.8% | Cooling Laggard |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
