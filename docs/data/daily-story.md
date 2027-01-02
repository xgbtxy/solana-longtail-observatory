# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2027-01-02T12:53:29.524Z`  
> **Coverage:** **153** live Solana pools ($904.37M reserve depth · $573.45M 24h volume) · **124** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $57.45 (-5.1% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **39.2%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **38.6%** exhibit >15x wash-volume churn (PumpSwap peaks at 69.7%).

- **Liquidity Reality vs Headline Volume:** Across **153** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$19.4K**. Traders sizing >$2,500 orders face >5% price impact on **60.8%** of tracked pools despite **$573.45M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **124** long-tail base mints shows **82.3%** (102 tokens) have revoked **both** Mint and Freeze authorities (**75.8%** deployed via Solana Token-2022), leaving **22** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **Real World Assets (RWA)** leads 24h momentum at **-0.1%** (1.8% Vol/MCap velocity), opening a **8.4%** dispersion spread over **DEX Aggregators** (**-8.5%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 39 | $1.4K | 2.6% | 0.0% | 41.0% (16) | 100.0% |
| **PumpSwap** | 33 | $36.5K | 84.8% | 39.4% | 69.7% (23) | 100.0% |
| **Orca Whirlpool** | 20 | $345.7K | 90.0% | 75.0% | 15.0% (3) | 50.0% |
| **Raydium CLMM** | 20 | $289.3K | 90.0% | 65.0% | 10.0% (2) | 46.2% |
| **Raydium AMM** | 20 | $28.0K | 75.0% | 45.0% | 30.0% (6) | 72.2% |
| **Meteora DLMM** | 20 | $53.8K | 65.0% | 50.0% | 45.0% (9) | 50.0% |
| **Stonkfun** | 1 | $1.7K | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **UGR / SOL** (PumpSwap) — Reserve **$805.28M**, 24h Vol **$160.3K** (0x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Dr4SV2shW6o4NW7HHEPXzTQ4yWQPxgBTAihTguF5gJCs) · [Solscan Mint](https://solscan.io/token/MBcHpJ6HUkgVfWeJgUiryMBzgHLv2rEsqmMvA7qpump))
- **POPCAT / SOL** (Raydium AMM) — Reserve **$2.13M**, 24h Vol **$2.19M** (1.03x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/FRhB8L7Y9Qq41qZXYLtC2nw8An1RJfLLxRF2x9RwLLMo) · [Solscan Mint](https://solscan.io/token/7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr))
- **TROLL / SOL** (PumpSwap) — Reserve **$1.85M**, 24h Vol **$616.3K** (0.33x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4w2cysotX6czaUGmmWg13hDpY4QEMG2CzeKYEQyK9Ama) · [Solscan Mint](https://solscan.io/token/5UUH9RTDiSpq6HKS6bp4NdU9PNJpXRXuiw6ShBTBhgH2))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **P27 / SOL** (PumpSwap) — **615.66x Vol/Reserve** ($947.2K 24h volume on $1.5K liquidity, 34.92 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4YVVfuzJhdR5jGKvsgC8UFGotUwbD2kGPAQBfCVdDmB5) · [Pool](https://solscan.io/account/4YVVfuzJhdR5jGKvsgC8UFGotUwbD2kGPAQBfCVdDmB5))
- **2027SH / SOL** (PumpSwap) — **510.40x Vol/Reserve** ($1.28M 24h volume on $2.5K liquidity, 17.24 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/HEk3pNc9GPPDDjomShiEAmPbZsxZb1SbAnvjy3FdKxC4) · [Pool](https://solscan.io/account/HEk3pNc9GPPDDjomShiEAmPbZsxZb1SbAnvjy3FdKxC4))
- **Max / SOL** (Raydium CLMM) — **315.21x Vol/Reserve** ($388.8K 24h volume on $1.2K liquidity, 5.85 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/FWqEHWQ7ZWKnEg8KWGaS3eHB7t5NiAZfeDdkQC45CEcz) · [Pool](https://solscan.io/account/FWqEHWQ7ZWKnEg8KWGaS3eHB7t5NiAZfeDdkQC45CEcz))
- **UGR / SOL** (PumpSwap) — **Post-Volume LP Drain** ($325.11M 24h volume, remaining reserve **$0**, 4393.16 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2Pgou6HxW4i6W2U4eDL7ePA2LeEZz7zYJeVz8vpNzBoM) · [Pool](https://solscan.io/account/2Pgou6HxW4i6W2U4eDL7ePA2LeEZz7zYJeVz8vpNzBoM))
- **72 / SOL** (Pump.fun) — **Post-Volume LP Drain** ($154.5K 24h volume, remaining reserve **$0**, 4.18 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/EenKpoBQWuj58Mg7D9wXUKxkeRNhidZ13sKp7UNcVpic) · [Pool](https://solscan.io/account/EenKpoBQWuj58Mg7D9wXUKxkeRNhidZ13sKp7UNcVpic))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$6.34M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$4.75M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **SPCX / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `SPCX...imGb`, 24h Vol **$3.37M** ([Solscan Mint](https://solscan.io/token/SPCXxcqXj6e5dJDVNovHN8744zkbhM2bYudU45BimGb) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FjuBy7jjf9DXj9d3R7cHpvcnoFW2iQxf7F7P3vqx4Jza))

---

## 4. Solana Narrative Rotation Quadrant

**Regime Note:** Zero tracked narratives simultaneously cleared positive 24h momentum and above-median velocity — signaling defensive consolidation rather than broad breakout chasing.

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $70.32B | -0.1% | $1.28B | 1.8% | Cooling Laggard |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $766.25M | -0.1% | $146.89M | 19.2% | High-Velocity Churn |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.99B | -1.6% | $236.79M | 7.9% | Cooling Laggard |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.15B | -4.3% | $320.77M | 5.2% | Cooling Laggard |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.72B | -4.5% | $293.78M | 17.1% | High-Velocity Churn |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $33.51M | -5.1% | $88.16M | 263.1% | High-Velocity Churn |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $25.15B | -5.8% | $1.56B | 6.2% | Cooling Laggard |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $828.49M | -6.6% | $155.31M | 18.8% | High-Velocity Churn |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $557.52M | -7.1% | $76.27M | 13.7% | High-Velocity Churn |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $811.58M | -8.5% | $67.47M | 8.3% | Cooling Laggard |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
