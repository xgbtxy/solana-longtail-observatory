# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-17T12:12:31.529Z`  
> **Coverage:** **154** live Solana pools ($97.23M reserve depth · $287.92M 24h volume) · **119** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $57.08 (+3.2% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **40.9%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 80.0%), while **40.3%** exhibit >15x wash-volume churn (PumpSwap peaks at 57.1%).

- **Liquidity Reality vs Headline Volume:** Across **154** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$19.9K**. Traders sizing >$2,500 orders face >5% price impact on **59.1%** of tracked pools despite **$287.92M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **119** long-tail base mints shows **83.2%** (99 tokens) have revoked **both** Mint and Freeze authorities (**79.0%** deployed via Solana Token-2022), leaving **20** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **LST Governance** leads 24h momentum at **+8.7%** (506.6% Vol/MCap velocity), opening a **5.6%** dispersion spread over **Real World Assets (RWA)** (**+3.1%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **PumpSwap** | 35 | $19.7K | 60.0% | 31.4% | 57.1% (20) | 100.0% |
| **Pump.fun** | 35 | $1.4K | 0.0% | 0.0% | 40.0% (14) | 100.0% |
| **Raydium AMM** | 21 | $111.9K | 76.2% | 61.9% | 28.6% (6) | 84.2% |
| **Meteora DLMM** | 21 | $78.7K | 90.5% | 61.9% | 47.6% (10) | 38.5% |
| **Orca Whirlpool** | 20 | $343.2K | 95.0% | 80.0% | 10.0% (2) | 44.4% |
| **Raydium CLMM** | 20 | $48.8K | 50.0% | 50.0% | 50.0% (10) | 33.3% |
| **Meteora DAMM v2** | 1 | $1.78 | 0.0% | 0.0% | 0.0% (0) | 100.0% |
| **Meteora DBC** | 1 | $0 | 0.0% | 0.0% | 0.0% (0) | 100.0% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$8.12M**, 24h Vol **$763.7K** (0.09x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **ZEREBRO / SOL** (Raydium AMM) — Reserve **$1.98M**, 24h Vol **$281.5K** (0.14x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3sjNoCnkkhWPVXYGDtem8rCciHSGc9jSFZuUAzKbvRVp) · [Solscan Mint](https://solscan.io/token/8x5VqbHA8D7NkD52uNuS5nnt3PwA8pLD34ymskeSo2Wn))
- **Pnut / SOL** (Raydium AMM) — Reserve **$937.2K**, 24h Vol **$2.02M** (2.16x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4AZRPNEfCJ7iw28rJu5aUyeQhYcvdcNm8cswyL51AY9i) · [Solscan Mint](https://solscan.io/token/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **BROKBTC / SOL** (PumpSwap) — **960.38x Vol/Reserve** ($1.45M 24h volume on $1.5K liquidity, 11.91 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/85eEPG4CQ2oCpYZo1YkwgxFUYPnyADMvrwgEQmzbi5NC) · [Pool](https://solscan.io/account/85eEPG4CQ2oCpYZo1YkwgxFUYPnyADMvrwgEQmzbi5NC))
- **SOL / USDC** (Raydium CLMM) — **874.74x Vol/Reserve** ($1.05M 24h volume on $1.2K liquidity, 10.43 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/FzobyRrbyomzHJfgCLSzgkZzdpa6fimYj3A7fopf7hvX) · [Pool](https://solscan.io/account/FzobyRrbyomzHJfgCLSzgkZzdpa6fimYj3A7fopf7hvX))
- **DOOMSDAY / SOL** (PumpSwap) — **774.10x Vol/Reserve** ($1.05M 24h volume on $1.4K liquidity, 3.89 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4owyTjiWF9vpjn6pbF5F3pMrigkiYVVfT8BPwGSJoAt5) · [Pool](https://solscan.io/account/4owyTjiWF9vpjn6pbF5F3pMrigkiYVVfT8BPwGSJoAt5))
- **TENEO / SOL** (PumpSwap) — **Post-Volume LP Drain** ($4.91M 24h volume, remaining reserve **$0.0300**, 258.19 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/GtCKu4zjVFx25LjzG4Ci1NWCf64TiMUBLXxQm3PSC8FB) · [Pool](https://solscan.io/account/GtCKu4zjVFx25LjzG4Ci1NWCf64TiMUBLXxQm3PSC8FB))
- **FOLIO / SOL** (PumpSwap) — **Post-Volume LP Drain** ($4.81M 24h volume, remaining reserve **$0.0500**, 267.04 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/razr5hytpA3isVaNYsFN36ussNicKfpvU2opaAnp3RN) · [Pool](https://solscan.io/account/razr5hytpA3isVaNYsFN36ussNicKfpvU2opaAnp3RN))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$10.25M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ZEC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$8.22M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/GTHKH8s82ZR8GTSFZ1dUu6wfdxhy59wpMShxzG5zjiPm))
- **ZEC / SOL** (Orca Whirlpool) — **Mint Authority ACTIVE** on `A7bd...QXaS`, 24h Vol **$5.94M** ([Solscan Mint](https://solscan.io/token/A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/2TAgfogn8JRwwTnsGKUa6WUT5Xdv1iMEzfEDMor68X9C))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **LST Governance** (+8.7%, 506.6% velocity), **Pump.fun Ecosystem** (+6.5%, 22.1% velocity), **AI Agent Launchpads** (+6.0%, 12.7% velocity), **Solana Meme** (+5.7%, 22.3% velocity), **Liquid Staking (LST)** (+4.5%, 29.3% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $40.11M | +8.7% | $203.17M | 506.6% | Breakout Inflow |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $832.23M | +6.6% | $63.38M | 7.6% | Steady Accumulation |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $681.16M | +6.5% | $150.19M | 22.1% | Breakout Inflow |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $609.26M | +6.0% | $77.14M | 12.7% | Breakout Inflow |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.68B | +5.7% | $375.46M | 22.3% | Breakout Inflow |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.52B | +4.8% | $210.36M | 8.3% | Steady Accumulation |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $867.31M | +4.5% | $254.31M | 29.3% | Breakout Inflow |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $24.56B | +4.2% | $1.91B | 7.8% | Steady Accumulation |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.51B | +4.1% | $357.78M | 5.5% | Steady Accumulation |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $69.58B | +3.1% | $1.99B | 2.9% | Steady Accumulation |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
