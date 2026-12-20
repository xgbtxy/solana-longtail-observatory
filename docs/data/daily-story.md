# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-20T11:29:21.662Z`  
> **Coverage:** **154** live Solana pools ($88.90M reserve depth · $215.39M 24h volume) · **119** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $59.82 (-0.4% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **41.6%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 71.4%), while **31.2%** exhibit >15x wash-volume churn (PumpSwap peaks at 60.6%).

- **Liquidity Reality vs Headline Volume:** Across **154** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$19.4K**. Traders sizing >$2,500 orders face >5% price impact on **58.4%** of tracked pools despite **$215.39M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **119** long-tail base mints shows **85.7%** (102 tokens) have revoked **both** Mint and Freeze authorities (**75.6%** deployed via Solana Token-2022), leaving **17** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **AI Agents** leads 24h momentum at **+2.3%** (8.4% Vol/MCap velocity), opening a **9.4%** dispersion spread over **Pump.fun Ecosystem** (**-7.1%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 38 | $1.3K | 0.0% | 0.0% | 34.2% (13) | 100.0% |
| **PumpSwap** | 33 | $32.5K | 63.6% | 42.4% | 60.6% (20) | 100.0% |
| **Orca Whirlpool** | 21 | $278.6K | 90.5% | 71.4% | 4.8% (1) | 66.7% |
| **Raydium CLMM** | 20 | $133.8K | 60.0% | 50.0% | 30.0% (6) | 28.6% |
| **Raydium AMM** | 20 | $55.2K | 80.0% | 55.0% | 25.0% (5) | 88.9% |
| **Meteora DLMM** | 20 | $85.7K | 80.0% | 70.0% | 10.0% (2) | 41.7% |
| **Meteora DBC** | 1 | $16.8K | 100.0% | 0.0% | 0.0% (0) | 100.0% |
| **Meteora DAMM v2** | 1 | $0.720 | 0.0% | 0.0% | 100.0% (1) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **jellyjelly / SOL** (Raydium AMM) — Reserve **$2.66M**, 24h Vol **$11.95M** (4.49x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3bC2e2RxcfvF9oP22LvbaNsVwoS2T98q6ErCRoayQYdq) · [Solscan Mint](https://solscan.io/token/FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump))
- **Pnut / SOL** (Raydium AMM) — Reserve **$976.2K**, 24h Vol **$790.6K** (0.81x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4AZRPNEfCJ7iw28rJu5aUyeQhYcvdcNm8cswyL51AY9i) · [Solscan Mint](https://solscan.io/token/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump))
- **USELESS / SOL** (Raydium AMM) — Reserve **$2.83M**, 24h Vol **$2.07M** (0.73x turnover), Forensic Score **95/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp) · [Solscan Mint](https://solscan.io/token/Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **DECLAUDE / SOL** (PumpSwap) — **829.33x Vol/Reserve** ($1.38M 24h volume on $1.7K liquidity, 8.36 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/BgipFw4n815GdYPQr8RcRTAVS9TNAJcdN6PAqAQBvgDw) · [Pool](https://solscan.io/account/BgipFw4n815GdYPQr8RcRTAVS9TNAJcdN6PAqAQBvgDw))
- **Claudn't / SOL** (PumpSwap) — **711.60x Vol/Reserve** ($957.4K 24h volume on $1.3K liquidity, 5.41 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/55F4usdxC8zzqiBhchUQHn1QParD6xToA6DaC8gjJ1z5) · [Pool](https://solscan.io/account/55F4usdxC8zzqiBhchUQHn1QParD6xToA6DaC8gjJ1z5))
- **SANTABALLS / SOL** (PumpSwap) — **659.60x Vol/Reserve** ($917.8K 24h volume on $1.4K liquidity, 13.54 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/Dr1mJLGqasC82NzNiqtTikFPGiJEh4zLmquitie9qj6G) · [Pool](https://solscan.io/account/Dr1mJLGqasC82NzNiqtTikFPGiJEh4zLmquitie9qj6G))
- **GEMINI HEL / SOL** (PumpSwap) — **Post-Volume LP Drain** ($25.58M 24h volume, remaining reserve **$0**, 32.81 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/BupsQ5CbmVL5RkSQBe2RbmrKn9U3KzuyKNoHU3fkWd1W) · [Pool](https://solscan.io/account/BupsQ5CbmVL5RkSQBe2RbmrKn9U3KzuyKNoHU3fkWd1W))
- **TENEO / SOL** (PumpSwap) — **Post-Volume LP Drain** ($4.44M 24h volume, remaining reserve **$0.0100**, 238.53 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/8NbytZ8XmmYrTmf4PVp9CBBS7SJtAcCuTMsZswqTyonh) · [Pool](https://solscan.io/account/8NbytZ8XmmYrTmf4PVp9CBBS7SJtAcCuTMsZswqTyonh))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$1.84M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **HYPE / SOL** (Meteora DLMM) — **Mint Authority ACTIVE** on `98sM...Mh5g`, 24h Vol **$1.78M** ([Solscan Mint](https://solscan.io/token/98sMhvDwXj1RQi5c5Mndm3vPe9cBqPrbLaufMXFNMh5g) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/6oQ9wVex4mKZti2GsGCfD8FWTMMC9PLQkztRU5cd6MK8))
- **SPCX / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `SPCX...imGb`, 24h Vol **$642.4K** ([Solscan Mint](https://solscan.io/token/SPCXxcqXj6e5dJDVNovHN8744zkbhM2bYudU45BimGb) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FjuBy7jjf9DXj9d3R7cHpvcnoFW2iQxf7F7P3vqx4Jza))

---

## 4. Solana Narrative Rotation Quadrant

**Regime Note:** Zero tracked narratives simultaneously cleared positive 24h momentum and above-median velocity — signaling defensive consolidation rather than broad breakout chasing.

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.74B | +2.3% | $231.83M | 8.4% | Steady Accumulation |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $71.64B | +1.7% | $827.73M | 1.2% | Steady Accumulation |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $25.14B | -0.3% | $1.28B | 5.1% | Cooling Laggard |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.74B | -0.8% | $200.43M | 11.5% | High-Velocity Churn |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $900.13M | -1.1% | $154.59M | 17.2% | High-Velocity Churn |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.76B | -2.1% | $269.61M | 4.0% | Cooling Laggard |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $846.05M | -2.4% | $45.05M | 5.3% | Cooling Laggard |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $635.52M | -3.5% | $143.54M | 22.6% | High-Velocity Churn |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $45.03M | -4.2% | $89.29M | 198.3% | High-Velocity Churn |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $646.24M | -7.1% | $105.90M | 16.4% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
