# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-18T11:51:33.253Z`  
> **Coverage:** **159** live Solana pools ($89.26M reserve depth · $284.64M 24h volume) · **127** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $55.28 (-3.0% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **44.0%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 85.0%), while **35.8%** exhibit >15x wash-volume churn (PumpSwap peaks at 57.9%).

- **Liquidity Reality vs Headline Volume:** Across **159** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$26.6K**. Traders sizing >$2,500 orders face >5% price impact on **56.0%** of tracked pools despite **$284.64M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **127** long-tail base mints shows **84.3%** (107 tokens) have revoked **both** Mint and Freeze authorities (**78.0%** deployed via Solana Token-2022), leaving **20** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **LST Governance** leads 24h momentum at **+31.5%** (203.9% Vol/MCap velocity), opening a **34.0%** dispersion spread over **DEX & AMM Venues** (**-2.5%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **PumpSwap** | 38 | $13.5K | 60.5% | 39.5% | 57.9% (22) | 100.0% |
| **Pump.fun** | 37 | $1.4K | 2.7% | 0.0% | 37.8% (14) | 100.0% |
| **Raydium AMM** | 22 | $69.1K | 86.4% | 59.1% | 22.7% (5) | 100.0% |
| **Meteora DLMM** | 21 | $91.2K | 90.5% | 71.4% | 28.6% (6) | 23.1% |
| **Orca Whirlpool** | 20 | $220.9K | 100.0% | 85.0% | 5.0% (1) | 44.4% |
| **Raydium CLMM** | 20 | $130.5K | 70.0% | 50.0% | 45.0% (9) | 44.4% |
| **Meteora DAMM v2** | 1 | $0.0800 | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$8.07M**, 24h Vol **$651.7K** (0.08x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **ZEREBRO / SOL** (Raydium AMM) — Reserve **$2.04M**, 24h Vol **$552.7K** (0.27x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3sjNoCnkkhWPVXYGDtem8rCciHSGc9jSFZuUAzKbvRVp) · [Solscan Mint](https://solscan.io/token/8x5VqbHA8D7NkD52uNuS5nnt3PwA8pLD34ymskeSo2Wn))
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$4.13M**, 24h Vol **$3.74M** (0.9x turnover), Forensic Score **95/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **Gem / SOL** (PumpSwap) — **811.44x Vol/Reserve** ($1.18M 24h volume on $1.5K liquidity, 4.48 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8QKrvxp4t9auW3gH6jJBcsajCSsvgcNgeaVNAtEJu3bi) · [Pool](https://solscan.io/account/8QKrvxp4t9auW3gH6jJBcsajCSsvgcNgeaVNAtEJu3bi))
- **Claude / SOL** (PumpSwap) — **795.41x Vol/Reserve** ($1.36M 24h volume on $1.7K liquidity, 4.99 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/BcB5pjfesiXgtPzPZmeRafeHxkBBgXwaiNPzJcmKVr77) · [Pool](https://solscan.io/account/BcB5pjfesiXgtPzPZmeRafeHxkBBgXwaiNPzJcmKVr77))
- **XMAS / SOL** (PumpSwap) — **651.26x Vol/Reserve** ($963.7K 24h volume on $1.5K liquidity, 8.75 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4fgZnCbYArdSiYggErqUacyREYeFhMXn1DEva38rGbRP) · [Pool](https://solscan.io/account/4fgZnCbYArdSiYggErqUacyREYeFhMXn1DEva38rGbRP))
- **GEN / SOL** (PumpSwap) — **Post-Volume LP Drain** ($19.64M 24h volume, remaining reserve **$0**, 32.19 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/9razy4kqj8AYAmU8p1w1REg1xerio5Lz12Ld6rz83oqe) · [Pool](https://solscan.io/account/9razy4kqj8AYAmU8p1w1REg1xerio5Lz12Ld6rz83oqe))
- **XPAY / SOL** (PumpSwap) — **Post-Volume LP Drain** ($4.71M 24h volume, remaining reserve **$0.0100**, 251.21 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/37mztgkhN8MnR3hjXYuVLaXQht6AxrnpMgRkHZiNcTQY) · [Pool](https://solscan.io/account/37mztgkhN8MnR3hjXYuVLaXQht6AxrnpMgRkHZiNcTQY))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **SKHY / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `SKHY...9EQ3`, 24h Vol **$12.57M** ([Solscan Mint](https://solscan.io/token/SKHYhSjuRWHgikq8eRKbtBbpABgJSkd7ytQV14i9EQ3) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/DPAU7wDyMXDgNAfzQYMfyNqmTjzcoRsSPA2LeGH71hgi))
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$5.59M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **MU / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `MUxE...Gay1`, 24h Vol **$5.03M** ([Solscan Mint](https://solscan.io/token/MUxEsUKSMACyw5fZf68wxf5FLnZVhtU9CwH8uNNGay1) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/13MEx6gjRadJNUdmToaGSzgeWHLH7FzScUQS9Mc5nYF5))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **LST Governance** (+31.5%, 203.9% velocity), **Liquid Staking (LST)** (+1.6%, 21.7% velocity), **AI Agent Launchpads** (+0.9%, 16.0% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $52.79M | +31.5% | $107.61M | 203.9% | Breakout Inflow |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $872.92M | +1.6% | $189.35M | 21.7% | Breakout Inflow |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.54B | +0.9% | $209.85M | 8.3% | Steady Accumulation |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $613.60M | +0.9% | $98.32M | 16.0% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.46B | -0.5% | $398.25M | 6.2% | Cooling Laggard |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.66B | -0.6% | $295.34M | 17.8% | High-Velocity Churn |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $656.89M | -0.9% | $123.22M | 18.8% | High-Velocity Churn |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $817.19M | -1.0% | $57.15M | 7.0% | Cooling Laggard |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $68.83B | -1.1% | $2.39B | 3.5% | Cooling Laggard |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $23.92B | -2.5% | $1.64B | 6.8% | Cooling Laggard |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
