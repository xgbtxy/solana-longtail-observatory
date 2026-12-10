# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-10T21:45:29.542Z`  
> **Coverage:** **157** live Solana pools ($114.40M reserve depth · $424.13M 24h volume) · **127** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $58.76 (-5.3% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **47.1%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 81.0%), while **36.3%** exhibit >15x wash-volume churn (PumpSwap peaks at 52.9%).

- **Liquidity Reality vs Headline Volume:** Across **157** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$43.5K**. Traders sizing >$2,500 orders face >5% price impact on **52.9%** of tracked pools despite **$424.13M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **127** long-tail base mints shows **81.9%** (104 tokens) have revoked **both** Mint and Freeze authorities (**70.1%** deployed via Solana Token-2022), leaving **23** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **AI Agents** leads 24h momentum at **+0.9%** (11.7% Vol/MCap velocity), opening a **6.0%** dispersion spread over **LST Governance** (**-5.0%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 35 | $1.6K | 0.0% | 0.0% | 42.9% (15) | 100.0% |
| **PumpSwap** | 34 | $26.3K | 64.7% | 35.3% | 52.9% (18) | 100.0% |
| **Raydium AMM** | 24 | $652.7K | 91.7% | 66.7% | 20.8% (5) | 95.5% |
| **Orca Whirlpool** | 21 | $734.0K | 95.2% | 81.0% | 19.0% (4) | 36.4% |
| **Meteora DLMM** | 21 | $134.3K | 95.2% | 71.4% | 52.4% (11) | 36.4% |
| **Raydium CLMM** | 20 | $332.8K | 90.0% | 70.0% | 20.0% (4) | 33.3% |
| **Meteora DAMM v2** | 1 | $0.240 | 0.0% | 0.0% | 0.0% (0) | 100.0% |
| **Meteora DBC** | 1 | $0 | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$8.04M**, 24h Vol **$345.9K** (0.04x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$3.63M**, 24h Vol **$1.47M** (0.4x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **ZEREBRO / SOL** (Raydium AMM) — Reserve **$2.02M**, 24h Vol **$317.6K** (0.16x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3sjNoCnkkhWPVXYGDtem8rCciHSGc9jSFZuUAzKbvRVp) · [Solscan Mint](https://solscan.io/token/8x5VqbHA8D7NkD52uNuS5nnt3PwA8pLD34ymskeSo2Wn))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **HOLD / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($3.62M 24h volume on $1.6K liquidity, 14.66 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/HpHVgYFGpr7oH5v3w8DEJP2GiyRAyWa4xe77T51LNd9E) · [Pool](https://solscan.io/account/HpHVgYFGpr7oH5v3w8DEJP2GiyRAyWa4xe77T51LNd9E))
- **REVBTC / SOL** (PumpSwap) — **987.42x Vol/Reserve** ($1.48M 24h volume on $1.5K liquidity, 13.08 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/6Vu44AUTKggQQWPd7iRigip827qvTXkwo7Lx7Jz6byDP) · [Pool](https://solscan.io/account/6Vu44AUTKggQQWPd7iRigip827qvTXkwo7Lx7Jz6byDP))
- **Cupsey / SOL** (PumpSwap) — **970.35x Vol/Reserve** ($1.44M 24h volume on $1.5K liquidity, 13.96 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DfSgsP9SNCWN4NjuGXvZ7VTkqjC54CHSpp3QB5fsYddF) · [Pool](https://solscan.io/account/DfSgsP9SNCWN4NjuGXvZ7VTkqjC54CHSpp3QB5fsYddF))
- **GTA 7 VII / SOL** (PumpSwap) — **Post-Volume LP Drain** ($50.94M 24h volume, remaining reserve **$0.120**, 33.57 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/BWMoGuPgHTjqojkyHrJoiY2yH7sVGm2H6JisUHvxGxuf) · [Pool](https://solscan.io/account/BWMoGuPgHTjqojkyHrJoiY2yH7sVGm2H6JisUHvxGxuf))
- **STRN / SOL** (PumpSwap) — **Post-Volume LP Drain** ($29.67M 24h volume, remaining reserve **$0.0200**, 2229.06 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2rL51cFwMgqjdxGnkRkkznu3W6McDu1Vmr6dDhCGqmZ9) · [Pool](https://solscan.io/account/2rL51cFwMgqjdxGnkRkkznu3W6McDu1Vmr6dDhCGqmZ9))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **MU / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `MUxE...Gay1`, 24h Vol **$14.71M** ([Solscan Mint](https://solscan.io/token/MUxEsUKSMACyw5fZf68wxf5FLnZVhtU9CwH8uNNGay1) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/13MEx6gjRadJNUdmToaGSzgeWHLH7FzScUQS9Mc5nYF5))
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$14.29M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$8.01M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **AI Agent Launchpads** (+0.7%, 26.7% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.53B | +0.9% | $295.86M | 11.7% | Steady Accumulation |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $613.17M | +0.7% | $163.99M | 26.7% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.32B | -1.5% | $436.88M | 6.9% | Cooling Laggard |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $67.69B | -1.9% | $2.85B | 4.2% | Cooling Laggard |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.65B | -2.1% | $255.73M | 15.5% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $875.18M | -2.5% | $203.92M | 23.3% | High-Velocity Churn |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $686.42M | -2.7% | $92.26M | 13.4% | High-Velocity Churn |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $838.24M | -3.1% | $69.04M | 8.2% | Cooling Laggard |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $22.89B | -3.2% | $1.57B | 6.8% | Cooling Laggard |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $35.25M | -5.0% | $146.08M | 414.4% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
