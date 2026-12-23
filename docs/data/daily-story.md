# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-23T12:57:32.910Z`  
> **Coverage:** **156** live Solana pools ($75.77M reserve depth · $396.26M 24h volume) · **131** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $59.09 (+3.2% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **36.5%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **46.2%** exhibit >15x wash-volume churn (PumpSwap peaks at 72.2%).

- **Liquidity Reality vs Headline Volume:** Across **156** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$14.8K**. Traders sizing >$2,500 orders face >5% price impact on **63.5%** of tracked pools despite **$396.26M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **131** long-tail base mints shows **75.6%** (99 tokens) have revoked **both** Mint and Freeze authorities (**73.3%** deployed via Solana Token-2022), leaving **32** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **AI Agents** leads 24h momentum at **+5.2%** (7.4% Vol/MCap velocity), opening a **4.8%** dispersion spread over **DePIN** (**+0.3%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **PumpSwap** | 36 | $8.9K | 50.0% | 30.6% | 72.2% (26) | 100.0% |
| **Pump.fun** | 35 | $1.5K | 0.0% | 0.0% | 45.7% (16) | 100.0% |
| **Raydium AMM** | 21 | $14.0K | 61.9% | 23.8% | 71.4% (15) | 60.0% |
| **Meteora DLMM** | 21 | $78.3K | 81.0% | 66.7% | 42.9% (9) | 33.3% |
| **Orca Whirlpool** | 20 | $213.8K | 90.0% | 75.0% | 20.0% (4) | 25.0% |
| **Raydium CLMM** | 20 | $254.7K | 90.0% | 60.0% | 10.0% (2) | 42.9% |
| **Meteora DAMM v2** | 2 | $650.58 | 0.0% | 0.0% | 0.0% (0) | 100.0% |
| **Meteora DBC** | 1 | $0 | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **GRIFFAIN / SOL** (Raydium AMM) — Reserve **$1.13M**, 24h Vol **$1.16M** (1.02x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/CpsMssqi3P9VMvNqxrdWVbSBCwyUHbGgNcrw7MorBq3g) · [Solscan Mint](https://solscan.io/token/KENJSUYLASHUMfHyy5o4Hp2FdNqZg1AsUPhfH2kYvEP))
- **USELESS / SOL** (Raydium AMM) — Reserve **$2.68M**, 24h Vol **$1.13M** (0.42x turnover), Forensic Score **95/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp) · [Solscan Mint](https://solscan.io/token/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk))
- **BIRB / USDC** (Raydium CLMM) — Reserve **$1.63M**, 24h Vol **$1.30M** (0.8x turnover), Forensic Score **95/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/GUWFT7bbLphGrcpAPnnEnBbe1uErv9e6LLC2qPx2wZy1) · [Solscan Mint](https://solscan.io/token/G7vQWurMkMMm2dU3iZpXYFTHT9Biio4F4gZCrwFpKNwG))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **ADA / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.43M 24h volume on $1.4K liquidity, 5.61 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/55KMghKNUrVCcns6H2DJvgLDgsLmCaVJkvPSGuSa163p) · [Pool](https://solscan.io/account/55KMghKNUrVCcns6H2DJvgLDgsLmCaVJkvPSGuSa163p))
- **SWEENY / SOL** (PumpSwap) — **885.25x Vol/Reserve** ($1.40M 24h volume on $1.6K liquidity, 7.28 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/AYBq4dKeyRtvrHmhPvKtT2rMYRcNpG1Hv3fq6xmZ5F58) · [Pool](https://solscan.io/account/AYBq4dKeyRtvrHmhPvKtT2rMYRcNpG1Hv3fq6xmZ5F58))
- **zSDOGE / SOL** (PumpSwap) — **610.01x Vol/Reserve** ($908.0K 24h volume on $1.5K liquidity, 11.65 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2FbNYC2N1Xx1atEyNAUxVb1VVTySqaz4i6iW1kAMfW5P) · [Pool](https://solscan.io/account/2FbNYC2N1Xx1atEyNAUxVb1VVTySqaz4i6iW1kAMfW5P))
- **P27 / SOL** (PumpSwap) — **Post-Volume LP Drain** ($28.45M 24h volume, remaining reserve **$0**, 185.36 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/B7MPUZkiXnjeMTSGrzzi3dspo42bb7GfiX4SYsZ5MyM6) · [Pool](https://solscan.io/account/B7MPUZkiXnjeMTSGrzzi3dspo42bb7GfiX4SYsZ5MyM6))
- **P27 / SOL** (PumpSwap) — **Post-Volume LP Drain** ($14.51M 24h volume, remaining reserve **$0**, 74.38 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Bv5yQfiMeaDRqVxW2STRrkgMHXDmLw8D1BdjC4sFrwac) · [Pool](https://solscan.io/account/Bv5yQfiMeaDRqVxW2STRrkgMHXDmLw8D1BdjC4sFrwac))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$42.24M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$10.01M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))
- **ANT / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$6.51M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/4v6geaGFiFfQP9HbrxSLdwFKsda8V7jr99ADYq9NtJV1))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Solana Meme** (+5.2%, 16.3% velocity), **DEX Aggregators** (+5.0%, 17.4% velocity), **Pump.fun Ecosystem** (+3.8%, 15.5% velocity), **LST Governance** (+3.2%, 327.9% velocity), **Liquid Staking (LST)** (+1.9%, 27.7% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.77B | +5.2% | $205.28M | 7.4% | Steady Accumulation |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.69B | +5.2% | $276.17M | 16.3% | Breakout Inflow |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $862.29M | +5.0% | $150.33M | 17.4% | Breakout Inflow |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $626.60M | +3.8% | $97.18M | 15.5% | Breakout Inflow |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $619.18M | +3.2% | $93.73M | 15.1% | Steady Accumulation |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $45.70M | +3.2% | $149.86M | 327.9% | Breakout Inflow |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $70.16B | +2.3% | $2.18B | 3.1% | Steady Accumulation |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $879.23M | +1.9% | $243.81M | 27.7% | Breakout Inflow |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $24.68B | +1.6% | $1.83B | 7.4% | Steady Accumulation |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.54B | +0.3% | $371.32M | 5.7% | Steady Accumulation |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
