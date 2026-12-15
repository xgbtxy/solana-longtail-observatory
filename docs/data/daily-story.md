# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-15T00:06:33.958Z`  
> **Coverage:** **154** live Solana pools ($104.72M reserve depth · $323.25M 24h volume) · **122** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $55.86 (-2.8% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **44.2%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **34.4%** exhibit >15x wash-volume churn (Meteora DLMM peaks at 60.0%).

- **Liquidity Reality vs Headline Volume:** Across **154** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$32.9K**. Traders sizing >$2,500 orders face >5% price impact on **55.8%** of tracked pools despite **$323.25M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **122** long-tail base mints shows **86.9%** (106 tokens) have revoked **both** Mint and Freeze authorities (**68.9%** deployed via Solana Token-2022), leaving **16** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Real World Assets (RWA)** leads 24h momentum at **+70.2%** (3.6% Vol/MCap velocity), opening a **75.7%** dispersion spread over **AI Agents** (**-5.5%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 37 | $1.4K | 0.0% | 0.0% | 37.8% (14) | 100.0% |
| **PumpSwap** | 33 | $33.1K | 69.7% | 39.4% | 57.6% (19) | 100.0% |
| **Raydium AMM** | 22 | $172.4K | 90.9% | 68.2% | 13.6% (3) | 100.0% |
| **Orca Whirlpool** | 20 | $340.8K | 90.0% | 75.0% | 10.0% (2) | 55.6% |
| **Raydium CLMM** | 20 | $270.5K | 95.0% | 65.0% | 10.0% (2) | 36.4% |
| **Meteora DLMM** | 20 | $94.0K | 75.0% | 60.0% | 60.0% (12) | 50.0% |
| **Meteora DAMM v2** | 1 | $21.6K | 100.0% | 0.0% | 100.0% (1) | 100.0% |
| **Raydium Launchlab** | 1 | $1.7K | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$7.75M**, 24h Vol **$518.8K** (0.07x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$3.43M**, 24h Vol **$465.2K** (0.14x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **ZEREBRO / SOL** (Raydium AMM) — Reserve **$2.01M**, 24h Vol **$236.8K** (0.12x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3sjNoCnkkhWPVXYGDtem8rCciHSGc9jSFZuUAzKbvRVp) · [Solscan Mint](https://solscan.io/token/8x5VqbHA8D7NkD52uNuS5nnt3PwA8pLD34ymskeSo2Wn))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **Snowloop / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.89M 24h volume on $1.7K liquidity, 16.69 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/9gVJrN9UtQ5qkqTwXiU5AimGP2v9mgbGoDBNC7d8V3ZX) · [Pool](https://solscan.io/account/9gVJrN9UtQ5qkqTwXiU5AimGP2v9mgbGoDBNC7d8V3ZX))
- **BCAT / SOL** (PumpSwap) — **994.41x Vol/Reserve** ($1.26M 24h volume on $1.3K liquidity, 4.74 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/GvVyYhRkiFSeT88KhjaQjRRbPY6mCeVksRViv8FKwp7t) · [Pool](https://solscan.io/account/GvVyYhRkiFSeT88KhjaQjRRbPY6mCeVksRViv8FKwp7t))
- **Dogeball / SOL** (PumpSwap) — **952.47x Vol/Reserve** ($1.31M 24h volume on $1.4K liquidity, 10.92 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DMrQLfghg2VTDkZ9Qxbepp4fYrnU6JNBP4jPgJqHHUnT) · [Pool](https://solscan.io/account/DMrQLfghg2VTDkZ9Qxbepp4fYrnU6JNBP4jPgJqHHUnT))
- **Starknet / SOL** (PumpSwap) — **Post-Volume LP Drain** ($37.41M 24h volume, remaining reserve **$0**, 39.86 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/6a2cRBZkxCWxbYo7s1ihXUwa8vpWmo2CFJo4rRwGPTFR) · [Pool](https://solscan.io/account/6a2cRBZkxCWxbYo7s1ihXUwa8vpWmo2CFJo4rRwGPTFR))
- **XPAY / SOL** (PumpSwap) — **Post-Volume LP Drain** ($4.21M 24h volume, remaining reserve **$0**, 28.25 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4mHUCtuuwLTDn6yD8rMBo3ZdHitVcSz2kB2CSDgFmJUz) · [Pool](https://solscan.io/account/4mHUCtuuwLTDn6yD8rMBo3ZdHitVcSz2kB2CSDgFmJUz))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$11.22M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ANT / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$6.38M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/4v6geaGFiFfQP9HbrxSLdwFKsda8V7jr99ADYq9NtJV1))
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$5.57M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))

---

## 4. Solana Narrative Rotation Quadrant

**Regime Note:** Zero tracked narratives simultaneously cleared positive 24h momentum and above-median velocity — signaling defensive consolidation rather than broad breakout chasing.

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $67.36B | +70.2% | $2.46B | 3.6% | Steady Accumulation |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $36.82M | -0.6% | $91.89M | 249.6% | High-Velocity Churn |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $22.80B | -1.8% | $1.82B | 8.0% | Cooling Laggard |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $824.55M | -2.4% | $150.15M | 18.2% | High-Velocity Churn |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.20B | -2.9% | $354.06M | 5.7% | Cooling Laggard |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $578.63M | -3.5% | $83.81M | 14.5% | High-Velocity Churn |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.57B | -4.1% | $437.76M | 27.9% | High-Velocity Churn |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $648.49M | -4.1% | $95.04M | 14.7% | High-Velocity Churn |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $809.66M | -5.3% | $70.10M | 8.7% | Cooling Laggard |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.22B | -5.5% | $180.51M | 8.1% | Cooling Laggard |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
