# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-22T13:18:30.797Z`  
> **Coverage:** **156** live Solana pools ($81.79M reserve depth · $541.49M 24h volume) · **127** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $57.04 (-1.2% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **39.7%** of active Solana pools hold >$50K in real exit liquidity (Raydium CLMM leads at 70.0%), while **41.7%** exhibit >15x wash-volume churn (PumpSwap peaks at 72.2%).

- **Liquidity Reality vs Headline Volume:** Across **156** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$20.7K**. Traders sizing >$2,500 orders face >5% price impact on **60.3%** of tracked pools despite **$541.49M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **127** long-tail base mints shows **82.7%** (105 tokens) have revoked **both** Mint and Freeze authorities (**80.3%** deployed via Solana Token-2022), leaving **22** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Real World Assets (RWA)** leads 24h momentum at **+70.2%** (3.8% Vol/MCap velocity), opening a **73.9%** dispersion spread over **Solana Meme** (**-3.7%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **PumpSwap** | 36 | $15.1K | 58.3% | 36.1% | 72.2% (26) | 100.0% |
| **Pump.fun** | 35 | $1.3K | 0.0% | 0.0% | 40.0% (14) | 100.0% |
| **Raydium AMM** | 21 | $31.7K | 76.2% | 47.6% | 28.6% (6) | 88.9% |
| **Orca Whirlpool** | 20 | $192.9K | 70.0% | 65.0% | 25.0% (5) | 57.1% |
| **Raydium CLMM** | 20 | $261.8K | 95.0% | 70.0% | 15.0% (3) | 30.8% |
| **Meteora DLMM** | 20 | $76.9K | 70.0% | 55.0% | 55.0% (11) | 42.9% |
| **Meteora DAMM v2** | 3 | $1.3K | 33.3% | 33.3% | 0.0% (0) | 100.0% |
| **Meteora DBC** | 1 | $0 | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$2.55M**, 24h Vol **$1.49M** (0.59x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **GRIFFAIN / SOL** (Raydium AMM) — Reserve **$1.21M**, 24h Vol **$1.02M** (0.85x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/CpsMssqi3P9VMvNqxrdWVbSBCwyUHbGgNcrw7MorBq3g) · [Solscan Mint](https://solscan.io/token/KENJSUYLASHUMfHyy5o4Hp2FdNqZg1AsUPhfH2kYvEP))
- **USELESS / SOL** (Raydium AMM) — Reserve **$2.58M**, 24h Vol **$961.0K** (0.37x turnover), Forensic Score **95/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp) · [Solscan Mint](https://solscan.io/token/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **CC / SOL** (PumpSwap) — **919.44x Vol/Reserve** ($1.31M 24h volume on $1.4K liquidity, 10.03 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DQNTZfY8DbcDkXyT9qL1bBoMEFx1dKBGg7d63HUGzH1r) · [Pool](https://solscan.io/account/DQNTZfY8DbcDkXyT9qL1bBoMEFx1dKBGg7d63HUGzH1r))
- **SPEPE / SOL** (PumpSwap) — **452.61x Vol/Reserve** ($749.3K 24h volume on $1.7K liquidity, 11.91 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8NN5gZTdtkvkqJPaUpa6m1qSo561iR1pErkyE9GuxTbV) · [Pool](https://solscan.io/account/8NN5gZTdtkvkqJPaUpa6m1qSo561iR1pErkyE9GuxTbV))
- **NBC / SOL** (PumpSwap) — **320.23x Vol/Reserve** ($347.4K 24h volume on $1.1K liquidity, 54.48 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8aJMHSuuChfQKLraVCvvARSqJDCfGbSitsE95wqoRAqB) · [Pool](https://solscan.io/account/8aJMHSuuChfQKLraVCvvARSqJDCfGbSitsE95wqoRAqB))
- **P27 / SOL** (PumpSwap) — **Post-Volume LP Drain** ($86.55M 24h volume, remaining reserve **$0**, 4810.29 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2ZVEJq2TZDnhu8wJs4uE6FnMXT8AM435YodNzP6MkKAD) · [Pool](https://solscan.io/account/2ZVEJq2TZDnhu8wJs4uE6FnMXT8AM435YodNzP6MkKAD))
- **USFF / SOL** (PumpSwap) — **Post-Volume LP Drain** ($40.05M 24h volume, remaining reserve **$0**, 178.33 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8N7gBqi4zJYFRvyPYshLD9B8PRj9vAPBG7FgGDUQgmaB) · [Pool](https://solscan.io/account/8N7gBqi4zJYFRvyPYshLD9B8PRj9vAPBG7FgGDUQgmaB))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$5.72M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/4v6geaGFiFfQP9HbrxSLdwFKsda8V7jr99ADYq9NtJV1))
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$4.30M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **NVDAx / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `Xsc9...9qEh`, 24h Vol **$2.84M** ([Solscan Mint](https://solscan.io/token/Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/49iMatQtoyabsYAQc8GafVq6aeBFVDxSRH44oiatyyw6))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **LST Governance** (+3.9%, 247.1% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $68.60B | +70.2% | $2.59B | 3.8% | Steady Accumulation |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $44.38M | +3.9% | $109.66M | 247.1% | Breakout Inflow |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $610.05M | -0.4% | $96.33M | 15.8% | High-Velocity Churn |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $600.53M | -1.1% | $89.66M | 14.9% | High-Velocity Churn |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $826.14M | -1.3% | $243.68M | 29.5% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $859.81M | -1.3% | $181.29M | 21.1% | High-Velocity Churn |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.48B | -1.5% | $292.47M | 4.5% | Cooling Laggard |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $24.28B | -1.6% | $1.22B | 5.0% | Cooling Laggard |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.64B | -2.3% | $197.26M | 7.5% | Cooling Laggard |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.61B | -3.7% | $210.31M | 13.1% | Cooling Laggard |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
