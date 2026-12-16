# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-16T16:34:30.141Z`  
> **Coverage:** **155** live Solana pools ($89.22M reserve depth · $269.10M 24h volume) · **122** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $53.43 (-3.3% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **43.2%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **40.6%** exhibit >15x wash-volume churn (PumpSwap peaks at 62.5%).

- **Liquidity Reality vs Headline Volume:** Across **155** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$22.6K**. Traders sizing >$2,500 orders face >5% price impact on **56.8%** of tracked pools despite **$269.10M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **122** long-tail base mints shows **83.6%** (102 tokens) have revoked **both** Mint and Freeze authorities (**73.8%** deployed via Solana Token-2022), leaving **20** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **AI Agents** leads 24h momentum at **+2.1%** (8.7% Vol/MCap velocity), opening a **4.4%** dispersion spread over **DEX Aggregators** (**-2.3%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 35 | $1.2K | 0.0% | 0.0% | 40.0% (14) | 100.0% |
| **PumpSwap** | 32 | $20.4K | 62.5% | 40.6% | 62.5% (20) | 100.0% |
| **Raydium AMM** | 22 | $117.9K | 90.9% | 68.2% | 18.2% (4) | 90.0% |
| **Meteora DLMM** | 22 | $67.2K | 77.3% | 59.1% | 59.1% (13) | 30.8% |
| **Orca Whirlpool** | 20 | $191.7K | 80.0% | 75.0% | 20.0% (4) | 77.8% |
| **Raydium CLMM** | 20 | $156.1K | 70.0% | 55.0% | 35.0% (7) | 22.2% |
| **Meteora DAMM v2** | 2 | $15.3K | 50.0% | 0.0% | 50.0% (1) | 100.0% |
| **Stonkfun** | 1 | $2.0K | 0.0% | 0.0% | 0.0% (0) | 100.0% |
| **Meteora DBC** | 1 | $0 | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$7.61M**, 24h Vol **$565.9K** (0.07x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **ZEREBRO / SOL** (Raydium AMM) — Reserve **$1.89M**, 24h Vol **$374.5K** (0.2x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3sjNoCnkkhWPVXYGDtem8rCciHSGc9jSFZuUAzKbvRVp) · [Solscan Mint](https://solscan.io/token/8x5VqbHA8D7NkD52uNuS5nnt3PwA8pLD34ymskeSo2Wn))
- **Pnut / SOL** (Raydium AMM) — Reserve **$1.12M**, 24h Vol **$3.50M** (3.12x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4AZRPNEfCJ7iw28rJu5aUyeQhYcvdcNm8cswyL51AY9i) · [Solscan Mint](https://solscan.io/token/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **BitBalls / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($1.80M 24h volume on $1.4K liquidity, 17.49 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8QKm39V2nWb5rXUaHkyYfczfCVXXkcyXk5sXTjdUmMDv) · [Pool](https://solscan.io/account/8QKm39V2nWb5rXUaHkyYfczfCVXXkcyXk5sXTjdUmMDv))
- **Looksmaxing / SOL** (PumpSwap) — **897.02x Vol/Reserve** ($1.18M 24h volume on $1.3K liquidity, 13.29 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/CwfY5yoi4YVXGXjrcUHbHrbWXjVRBxpi7xuH4ak8gQKM) · [Pool](https://solscan.io/account/CwfY5yoi4YVXGXjrcUHbHrbWXjVRBxpi7xuH4ak8gQKM))
- **Anthropig / SOL** (PumpSwap) — **728.19x Vol/Reserve** ($841.5K 24h volume on $1.2K liquidity, 5.55 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2s651AAbtyWoLv4ugdnhayJjgnXnwb42wN8uzrYvTuz7) · [Pool](https://solscan.io/account/2s651AAbtyWoLv4ugdnhayJjgnXnwb42wN8uzrYvTuz7))
- **TENEO / SOL** (PumpSwap) — **Post-Volume LP Drain** ($4.95M 24h volume, remaining reserve **$0.0200**, 267.72 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/5v4Hmo99xCiABcCubECB47vCVKkQVV3UqvyxivoeRvDW) · [Pool](https://solscan.io/account/5v4Hmo99xCiABcCubECB47vCVKkQVV3UqvyxivoeRvDW))
- **QOGE / SOL** (PumpSwap) — **Post-Volume LP Drain** ($2.73M 24h volume, remaining reserve **$0.0600**, 140.79 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/yPL9tmvebhFJDAMcnzRpS71kRXZLJ2yCdeaU8rgVKj2) · [Pool](https://solscan.io/account/yPL9tmvebhFJDAMcnzRpS71kRXZLJ2yCdeaU8rgVKj2))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$9.05M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ANT / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$5.78M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/4v6geaGFiFfQP9HbrxSLdwFKsda8V7jr99ADYq9NtJV1))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$3.32M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **LST Governance** (+1.4%, 564.3% velocity), **Solana Meme** (+0.0%, 26.8% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.30B | +2.1% | $201.26M | 8.7% | Steady Accumulation |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $37.26M | +1.4% | $210.23M | 564.3% | Breakout Inflow |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.56B | +0.0% | $419.23M | 26.8% | Breakout Inflow |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $22.78B | -0.4% | $2.07B | 9.1% | Cooling Laggard |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $638.99M | -0.4% | $166.42M | 26.0% | High-Velocity Churn |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $67.05B | -0.7% | $2.32B | 3.5% | Cooling Laggard |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.13B | -0.9% | $305.96M | 5.0% | Cooling Laggard |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $564.53M | -1.2% | $72.81M | 12.9% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $807.12M | -1.6% | $289.99M | 35.9% | High-Velocity Churn |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $766.89M | -2.3% | $61.58M | 8.0% | Cooling Laggard |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
