# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-24T13:02:30.118Z`  
> **Coverage:** **155** live Solana pools ($297.18M reserve depth · $452.00M 24h volume) · **135** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $60.64 (+2.7% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **41.3%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **38.7%** exhibit >15x wash-volume churn (PumpSwap peaks at 62.9%).

- **Liquidity Reality vs Headline Volume:** Across **155** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$33.2K**. Traders sizing >$2,500 orders face >5% price impact on **58.7%** of tracked pools despite **$452.00M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **135** long-tail base mints shows **75.6%** (102 tokens) have revoked **both** Mint and Freeze authorities (**75.6%** deployed via Solana Token-2022), leaving **33** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **AI Agents** leads 24h momentum at **+7.7%** (7.2% Vol/MCap velocity), opening a **15.6%** dispersion spread over **LST Governance** (**-7.9%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **PumpSwap** | 35 | $38.2K | 62.9% | 40.0% | 62.9% (22) | 100.0% |
| **Pump.fun** | 35 | $350.81 | 0.0% | 0.0% | 40.0% (14) | 100.0% |
| **Raydium AMM** | 21 | $26.5K | 85.7% | 28.6% | 42.9% (9) | 80.0% |
| **Meteora DLMM** | 21 | $80.4K | 85.7% | 71.4% | 47.6% (10) | 35.3% |
| **Orca Whirlpool** | 20 | $366.9K | 90.0% | 75.0% | 10.0% (2) | 27.3% |
| **Raydium CLMM** | 20 | $259.4K | 95.0% | 70.0% | 10.0% (2) | 28.6% |
| **Meteora DAMM v2** | 2 | $20.5K | 50.0% | 0.0% | 50.0% (1) | 100.0% |
| **Meteora DBC** | 1 | $5.1K | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **P27 / SOL** (PumpSwap) — Reserve **$208.42M**, 24h Vol **$106.5K** (0x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/GYuB8p21Y2ZrKwtGZa3jpSRQvdQGH6wcqDKcpDTGXqX1) · [Solscan Mint](https://solscan.io/token/G6j9kwezpNDrt9b6ahm9XVpX7dyLjMaxvPT28Exwpump))
- **BOME / SOL** (Raydium AMM) — Reserve **$8.50M**, 24h Vol **$665.7K** (0.08x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **GRIFFAIN / SOL** (Raydium AMM) — Reserve **$1.15M**, 24h Vol **$2.72M** (2.37x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/CpsMssqi3P9VMvNqxrdWVbSBCwyUHbGgNcrw7MorBq3g) · [Solscan Mint](https://solscan.io/token/KENJSUYLASHUMfHyy5o4Hp2FdNqZg1AsUPhfH2kYvEP))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **KEKIUS / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($2.47M 24h volume on $2.0K liquidity, 12.4 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/HuiVESn55KSDiRtiUqBhwDK8wR3R41uch7MdAEiyT84p) · [Pool](https://solscan.io/account/HuiVESn55KSDiRtiUqBhwDK8wR3R41uch7MdAEiyT84p))
- **ELONIUS / SOL** (PumpSwap) — **830.30x Vol/Reserve** ($1.21M 24h volume on $1.5K liquidity, 3.99 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/57ejDqmeyj5ghXMyV1j5MeWn5bjdxUbJZ1FjRRn9SZb7) · [Pool](https://solscan.io/account/57ejDqmeyj5ghXMyV1j5MeWn5bjdxUbJZ1FjRRn9SZb7))
- **NOCLAUDE / SOL** (PumpSwap) — **596.98x Vol/Reserve** ($823.5K 24h volume on $1.4K liquidity, 13.82 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/2f8oMNzs6497PdBJCBmiMcLyWBuv4HdXrSWgQNZNHssy) · [Pool](https://solscan.io/account/2f8oMNzs6497PdBJCBmiMcLyWBuv4HdXrSWgQNZNHssy))
- **FCR / SOL** (PumpSwap) — **Post-Volume LP Drain** ($50.01M 24h volume, remaining reserve **$0**, 1683.08 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/66WUfjkWBw2QLS2ZFvAdd4k58dQADF9RpWV13pwU2caX) · [Pool](https://solscan.io/account/66WUfjkWBw2QLS2ZFvAdd4k58dQADF9RpWV13pwU2caX))
- **FCR / SOL** (PumpSwap) — **Post-Volume LP Drain** ($36.03M 24h volume, remaining reserve **$44.11**, 2443.55 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/hcnoD2yTn5PibJWFYq9uwRystbXZQt88TRCec7ceLZW) · [Pool](https://solscan.io/account/hcnoD2yTn5PibJWFYq9uwRystbXZQt88TRCec7ceLZW))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$13.49M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$8.00M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$5.37M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **DEX Aggregators** (+3.9%, 17.6% velocity), **Liquid Staking (LST)** (+3.5%, 20.1% velocity), **Pump.fun Ecosystem** (+3.3%, 13.4% velocity), **AI Agent Launchpads** (+2.9%, 14.5% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.97B | +7.7% | $213.74M | 7.2% | Steady Accumulation |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $25.73B | +4.6% | $1.71B | 6.7% | Steady Accumulation |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $895.47M | +3.9% | $157.36M | 17.6% | Breakout Inflow |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.75B | +3.6% | $217.43M | 12.5% | Steady Accumulation |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $908.58M | +3.5% | $182.35M | 20.1% | Breakout Inflow |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $643.49M | +3.3% | $85.98M | 13.4% | Breakout Inflow |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $634.69M | +2.9% | $91.87M | 14.5% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.69B | +2.3% | $279.12M | 4.2% | Steady Accumulation |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $70.61B | +0.7% | $2.53B | 3.6% | Steady Accumulation |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $41.97M | -7.9% | $106.80M | 254.5% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
