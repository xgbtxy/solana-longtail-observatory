# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-31T13:45:30.248Z`  
> **Coverage:** **151** live Solana pools ($88.26M reserve depth · $337.09M 24h volume) · **119** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $62.53 (+3.8% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **40.4%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 75.0%), while **39.7%** exhibit >15x wash-volume churn (PumpSwap peaks at 64.5%).

- **Liquidity Reality vs Headline Volume:** Across **151** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$20.2K**. Traders sizing >$2,500 orders face >5% price impact on **59.6%** of tracked pools despite **$337.09M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **119** long-tail base mints shows **84.0%** (100 tokens) have revoked **both** Mint and Freeze authorities (**66.4%** deployed via Solana Token-2022), leaving **19** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **DEX & AMM Venues** leads 24h momentum at **+6.8%** (8.0% Vol/MCap velocity), opening a **8.0%** dispersion spread over **Liquid Staking (LST)** (**-1.3%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 33 | $1.4K | 3.0% | 0.0% | 57.6% (19) | 100.0% |
| **PumpSwap** | 31 | $27.2K | 71.0% | 41.9% | 64.5% (20) | 100.0% |
| **Raydium AMM** | 21 | $109.8K | 85.7% | 52.4% | 14.3% (3) | 73.7% |
| **Orca Whirlpool** | 20 | $366.5K | 90.0% | 75.0% | 5.0% (1) | 50.0% |
| **Raydium CLMM** | 20 | $54.0K | 70.0% | 50.0% | 30.0% (6) | 63.6% |
| **Meteora DLMM** | 20 | $84.3K | 60.0% | 60.0% | 50.0% (10) | 44.4% |
| **Meteora DAMM v2** | 3 | $1.8K | 33.3% | 0.0% | 33.3% (1) | 100.0% |
| **Meteora DBC** | 2 | $14.7K | 50.0% | 0.0% | 0.0% (0) | 100.0% |
| **Raydium Launchlab** | 1 | $4.4K | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **POPCAT / SOL** (Raydium AMM) — Reserve **$2.10M**, 24h Vol **$4.44M** (2.11x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/FRhB8L7Y9Qq41qZXYLtC2nw8An1RJfLLxRF2x9RwLLMo) · [Solscan Mint](https://solscan.io/token/7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr))
- **TROLL / SOL** (PumpSwap) — Reserve **$2.01M**, 24h Vol **$587.1K** (0.29x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4w2cysotX6czaUGmmWg13hDpY4QEMG2CzeKYEQyK9Ama) · [Solscan Mint](https://solscan.io/token/5UUH9RTDiSpq6HKS6bp4NdU9PNJpXRXuiw6ShBTBhgH2))
- **CHILLGUY / SOL** (Raydium AMM) — Reserve **$918.2K**, 24h Vol **$387.7K** (0.42x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/93tjgwff5Ac5ThyMi8C4WejVVQq4tuMeMuYW1LEYZ7bu) · [Solscan Mint](https://solscan.io/token/Df6yfrKC8kZE3KNkrHERKzAetSxbrWeniQfyJY4Jpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **POPEMAX / SOL** (PumpSwap) — **633.79x Vol/Reserve** ($837.2K 24h volume on $1.3K liquidity, 9.24 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/7GibsHGNmAhyUteBaHZpJp22SjC7Y7BJaUcXE3vvEJQV) · [Pool](https://solscan.io/account/7GibsHGNmAhyUteBaHZpJp22SjC7Y7BJaUcXE3vvEJQV))
- **HANDS / SOL** (PumpSwap) — **343.63x Vol/Reserve** ($1.95M 24h volume on $5.7K liquidity, 11.93 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/7vNVDbLWz5qcpChVhC3t9zxz9inWd9uo2qdMgRE5fLaF) · [Pool](https://solscan.io/account/7vNVDbLWz5qcpChVhC3t9zxz9inWd9uo2qdMgRE5fLaF))
- **SOCK / SOL** (PumpSwap) — **271.40x Vol/Reserve** ($4.89M 24h volume on $18.0K liquidity, 13.63 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/HyMgQzmmG4TwUY59CXMPsdiPFsXbyeQHsrStH2bV5tx9) · [Pool](https://solscan.io/account/HyMgQzmmG4TwUY59CXMPsdiPFsXbyeQHsrStH2bV5tx9))
- **QUANT / SOL** (PumpSwap) — **Post-Volume LP Drain** ($28.26M 24h volume, remaining reserve **$0**, 30.08 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/6XMA2zG2kR7Epk5hVzXh4kj3r29tNvZWzfUbkUDPNYSz) · [Pool](https://solscan.io/account/6XMA2zG2kR7Epk5hVzXh4kj3r29tNvZWzfUbkUDPNYSz))
- **XPAY / SOL** (PumpSwap) — **Post-Volume LP Drain** ($4.01M 24h volume, remaining reserve **$0.0100**, 250.76 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/CUN2rU8bT5LDAf869kbNtA7RVEcUS9aeRdBv1sdzMCJu) · [Pool](https://solscan.io/account/CUN2rU8bT5LDAf869kbNtA7RVEcUS9aeRdBv1sdzMCJu))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$6.10M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$5.56M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$5.10M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Solana Meme** (+1.8%, 14.3% velocity), **LST Governance** (+0.6%, 447.4% velocity), **AI Agent Launchpads** (+0.0%, 17.4% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $26.73B | +6.8% | $2.12B | 8.0% | Steady Accumulation |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $774.52M | +4.0% | $108.05M | 13.9% | Steady Accumulation |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.84B | +1.8% | $263.40M | 14.3% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.53B | +1.0% | $467.22M | 7.2% | Steady Accumulation |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $35.86M | +0.6% | $160.40M | 447.4% | Breakout Inflow |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $70.55B | +0.3% | $2.51B | 3.6% | Steady Accumulation |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $617.06M | +0.0% | $107.10M | 17.4% | Breakout Inflow |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $3.09B | -0.5% | $254.92M | 8.2% | Cooling Laggard |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $891.65M | -0.5% | $141.41M | 15.9% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $877.03M | -1.3% | $240.90M | 27.5% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
