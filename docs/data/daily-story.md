# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2027-01-01T14:19:18.773Z`  
> **Coverage:** **133** live Solana pools ($1.27B reserve depth · $261.70M 24h volume) · **111** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $60.95 (-2.5% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **39.8%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **42.1%** exhibit >15x wash-volume churn (Meteora DLMM peaks at 55.0%).

- **Liquidity Reality vs Headline Volume:** Across **133** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$11.8K**. Traders sizing >$2,500 orders face >5% price impact on **60.2%** of tracked pools despite **$261.70M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **111** long-tail base mints shows **83.8%** (93 tokens) have revoked **both** Mint and Freeze authorities (**74.8%** deployed via Solana Token-2022), leaving **18** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Liquid Staking (LST)** leads 24h momentum at **+1.6%** (20.0% Vol/MCap velocity), opening a **4.5%** dispersion spread over **AI Agent Launchpads** (**-2.9%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 40 | $1.6K | 2.5% | 0.0% | 47.5% (19) | 100.0% |
| **PumpSwap** | 31 | $64.0K | 83.9% | 61.3% | 54.8% (17) | 100.0% |
| **Raydium AMM** | 21 | $23.2K | 66.7% | 47.6% | 23.8% (5) | 68.4% |
| **Orca Whirlpool** | 20 | $360.2K | 90.0% | 75.0% | 20.0% (4) | 45.5% |
| **Meteora DLMM** | 20 | $12.4K | 50.0% | 45.0% | 55.0% (11) | 44.4% |
| **Meteora DAMM v2** | 1 | $24.57 | 0.0% | 0.0% | 0.0% (0) | 0.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **P27 / SOL** (PumpSwap) — Reserve **$1.20B**, 24h Vol **$292.3K** (0x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4Ksz6X1bR3rDEFeFL9vZ17pUcbsHfmY1XB2r93AhmM6C) · [Solscan Mint](https://solscan.io/token/tj6pJuu4KU2SfiPWNJiKXKzu7UUGbRf5WDDm7nopump))
- **POPCAT / SOL** (Raydium AMM) — Reserve **$2.28M**, 24h Vol **$1.18M** (0.52x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/FRhB8L7Y9Qq41qZXYLtC2nw8An1RJfLLxRF2x9RwLLMo) · [Solscan Mint](https://solscan.io/token/7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr))
- **TROLL / SOL** (PumpSwap) — Reserve **$1.99M**, 24h Vol **$397.3K** (0.2x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4w2cysotX6czaUGmmWg13hDpY4QEMG2CzeKYEQyK9Ama) · [Solscan Mint](https://solscan.io/token/5UUH9RTDiSpq6HKS6bp4NdU9PNJpXRXuiw6ShBTBhgH2))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **10M / SOL** (PumpSwap) — **780.88x Vol/Reserve** ($2.87M 24h volume on $3.7K liquidity, 12.31 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/CNSv1RKR2q8pKvfJqxzEo69Xct414wEUceeYJ5YkESxn) · [Pool](https://solscan.io/account/CNSv1RKR2q8pKvfJqxzEo69Xct414wEUceeYJ5YkESxn))
- **FIRST2027 / SOL** (PumpSwap) — **332.80x Vol/Reserve** ($1.17M 24h volume on $3.5K liquidity, 13.42 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2wpEKYCoZC9VSqLWPrsfFD8VKTm2n9KvWsBZDpwRgLP7) · [Pool](https://solscan.io/account/2wpEKYCoZC9VSqLWPrsfFD8VKTm2n9KvWsBZDpwRgLP7))
- **RUSH / USDC** (Meteora DLMM) — **163.56x Vol/Reserve** ($609.1K 24h volume on $3.7K liquidity, 3.34 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/FvknZCLZJqvRcnDNDtujSDwTb7XSTfu8w1WyGhZyxi7L) · [Pool](https://solscan.io/account/FvknZCLZJqvRcnDNDtujSDwTb7XSTfu8w1WyGhZyxi7L))
- **P27 / SOL** (PumpSwap) — **Post-Volume LP Drain** ($78.92M 24h volume, remaining reserve **$0**, 2798.67 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/9Z9utgiFHXgkpMQ5N645t3Eh23FZyjttxhowMpyqwU7i) · [Pool](https://solscan.io/account/9Z9utgiFHXgkpMQ5N645t3Eh23FZyjttxhowMpyqwU7i))
- **FOLIO / SOL** (PumpSwap) — **Post-Volume LP Drain** ($1.43M 24h volume, remaining reserve **$0.0200**, 94.45 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/B3afM96xamSDYyaoAhZxwjg3FnVxLunxw2zaRXheUxSQ) · [Pool](https://solscan.io/account/B3afM96xamSDYyaoAhZxwjg3FnVxLunxw2zaRXheUxSQ))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$4.86M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$3.53M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **SPCX / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `SPCX...imGb`, 24h Vol **$1.74M** ([Solscan Mint](https://solscan.io/token/SPCXxcqXj6e5dJDVNovHN8744zkbhM2bYudU45BimGb) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/4XhCWxdmoRrUX4Kde4RQ2bmWWgNLur5DQJn9Jzt8pN3e))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Liquid Staking (LST)** (+1.6%, 20.0% velocity), **Pump.fun Ecosystem** (+0.8%, 14.5% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $889.57M | +1.6% | $177.76M | 20.0% | Breakout Inflow |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $3.14B | +1.2% | $190.43M | 6.1% | Steady Accumulation |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $776.49M | +0.8% | $112.86M | 14.5% | Breakout Inflow |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $26.94B | +0.6% | $1.53B | 5.7% | Steady Accumulation |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $70.53B | -0.1% | $1.40B | 2.0% | Cooling Laggard |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.83B | -0.3% | $255.43M | 14.0% | High-Velocity Churn |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $886.45M | -0.4% | $111.37M | 12.6% | High-Velocity Churn |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $35.40M | -1.2% | $98.16M | 277.3% | High-Velocity Churn |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.44B | -1.9% | $327.48M | 5.1% | Cooling Laggard |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $599.72M | -2.9% | $68.18M | 11.4% | Cooling Laggard |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
