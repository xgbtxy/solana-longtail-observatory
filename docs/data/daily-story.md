# Solana Long-Tail Observatory — Daily Forensic & Narrative Brief

> **Snapshot Timestamp (UTC):** `2026-12-16T01:49:40.797Z`  
> **Coverage:** **158** live Solana pools ($85.50M reserve depth · $298.02M 24h volume) · **129** SPL/Token-2022 mints audited on Solana Mainnet RPC · **10** CoinGecko narrative sectors · **SOL Benchmark:** $54.89 (-1.4% 24h)  
> **Attribution:** [Data by CoinGecko API](https://www.coingecko.com/en/api) · Interactive Live Terminal: [Solana Long-Tail Observatory](https://xgbtxy.github.io/solana-longtail-observatory/)

---

## 1. Executive Thesis — What the Numbers Actually Mean

Only **42.4%** of active Solana pools hold >$50K in real exit liquidity (Orca Whirlpool leads at 81.0%), while **39.9%** exhibit >15x wash-volume churn (PumpSwap peaks at 63.9%).

- **Liquidity Reality vs Headline Volume:** Across **158** sampled trending, new, and DEX-leading Solana pools, median pool reserve sits at **$24.1K**. Traders sizing >$2,500 orders face >5% price impact on **57.6%** of tracked pools despite **$298.02M** in headline 24h volume.
- **Onchain SPL & Token-2022 Hygiene:** Direct `getMultipleAccounts` RPC inspection across **129** long-tail base mints shows **81.4%** (105 tokens) have revoked **both** Mint and Freeze authorities (**73.6%** deployed via Solana Token-2022), leaving **24** active pools exposed to unilateral supply inflation or account freezing.
- **Narrative Capital Rotation:** **AI Agents** leads 24h momentum at **+3.9%** (9.9% Vol/MCap velocity), opening a **5.4%** dispersion spread over **LST Governance** (**-1.4%**).

---

## 2. Launchpad & DEX Survival Matrix

| Venue / Launchpad | Pools | Median Reserve | >$10K Survival | >$50K Survival | >15x Wash Anomaly | Onchain Hygiene (Mint+Freeze Revoked) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pump.fun** | 38 | $1.6K | 0.0% | 0.0% | 36.8% (14) | 100.0% |
| **PumpSwap** | 36 | $22.5K | 55.6% | 36.1% | 63.9% (23) | 100.0% |
| **Orca Whirlpool** | 21 | $408.6K | 95.2% | 81.0% | 14.3% (3) | 40.0% |
| **Raydium AMM** | 21 | $46.9K | 76.2% | 47.6% | 28.6% (6) | 89.5% |
| **Raydium CLMM** | 21 | $260.2K | 85.7% | 61.9% | 28.6% (6) | 46.2% |
| **Meteora DLMM** | 21 | $80.9K | 81.0% | 66.7% | 52.4% (11) | 30.8% |

---

## 3. Pool-Level Forensics: Survivors vs Wash Loops & Authority Risks

### High-Conviction Organic Survivors (>$50K Depth · Revoked Authorities · <15x Turnover)
- **BOME / SOL** (Raydium AMM) — Reserve **$7.67M**, 24h Vol **$568.4K** (0.07x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt) · [Solscan Mint](https://solscan.io/token/ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82))
- **ZEREBRO / SOL** (Raydium AMM) — Reserve **$1.92M**, 24h Vol **$777.7K** (0.41x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/3sjNoCnkkhWPVXYGDtem8rCciHSGc9jSFZuUAzKbvRVp) · [Solscan Mint](https://solscan.io/token/8x5VqbHA8D7NkD52uNuS5nnt3PwA8pLD34ymskeSo2Wn))
- **Pnut / SOL** (Raydium AMM) — Reserve **$1.27M**, 24h Vol **$1.76M** (1.39x turnover), Forensic Score **100/100**, Mint/Freeze **Revoked** ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/4AZRPNEfCJ7iw28rJu5aUyeQhYcvdcNm8cswyL51AY9i) · [Solscan Mint](https://solscan.io/token/2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump))

### Wash-Volume Anomaly Watchlist (24h Volume / Reserve > 15x)
- **USOV / SOL** (PumpSwap) — **>999x (LP Drained) Vol/Reserve** ($2.37M 24h volume on $1.3K liquidity, 38.36 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/DR76AYKYsbPCT4pv3UCxagWJHFt3UnQaTHa7DaaiXT88) · [Pool](https://solscan.io/account/DR76AYKYsbPCT4pv3UCxagWJHFt3UnQaTHa7DaaiXT88))
- **2HEARTS / SOL** (PumpSwap) — **948.15x Vol/Reserve** ($1.34M 24h volume on $1.4K liquidity, 10.35 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/GauLLFNN2PTvqPqogVWCHC95McrhQ974knpxGkHffpmM) · [Pool](https://solscan.io/account/GauLLFNN2PTvqPqogVWCHC95McrhQ974knpxGkHffpmM))
- **BASILISK / SOL** (PumpSwap) — **841.13x Vol/Reserve** ($1.10M 24h volume on $1.3K liquidity, 16.99 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/EbYamo9t74Pp7wpBei1kdYBq3Veac8GkNgFgAEX1yFG9) · [Pool](https://solscan.io/account/EbYamo9t74Pp7wpBei1kdYBq3Veac8GkNgFgAEX1yFG9))
- **TWO / SOL** (PumpSwap) — **Post-Volume LP Drain** ($19.16M 24h volume, remaining reserve **$0**, 21.96 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/6nuqMPFqxu1fmcJKJ8bo2ejQyCymL1UjTQfgZcWM1i1w) · [Pool](https://solscan.io/account/6nuqMPFqxu1fmcJKJ8bo2ejQyCymL1UjTQfgZcWM1i1w))
- **XPAY / SOL** (PumpSwap) — **Post-Volume LP Drain** ($5.06M 24h volume, remaining reserve **$0**, 271.51 txns/wallet) ([GeckoTerminal](https://www.geckoterminal.com/solana/pools/BGdecFP8CLShdst7TUWBNx95qfnnihJ5LegeY7TfTigx) · [Pool](https://solscan.io/account/BGdecFP8CLShdst7TUWBNx95qfnnihJ5LegeY7TfTigx))

### Onchain Mint / Freeze Authority Alerts (Live Solana Mainnet RPC)
- **ANT / USDC** (Meteora DLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$15.68M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/FJs4LN9SpSUW5gdePMbBitncsLfh7ZvE7r4XaVUQ7LXt))
- **ANT / USDC** (Raydium CLMM) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `ANTB...AyNe`, 24h Vol **$7.49M** ([Solscan Mint](https://solscan.io/token/ANTBTZQ1EUuTxUs3tfeampxdqTWPHmwyJmcWj4xoAyNe) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/4v6geaGFiFfQP9HbrxSLdwFKsda8V7jr99ADYq9NtJV1))
- **EURC / USDC** (Orca Whirlpool) — **Mint Authority ACTIVE + Freeze Authority ACTIVE** on `Hzwq...DKtr`, 24h Vol **$3.73M** ([Solscan Mint](https://solscan.io/token/HzwqbKZw8HxMN6bF2yFZNrht3c2iXXzpKcFu7uBEDKtr) · [GeckoTerminal](https://www.geckoterminal.com/solana/pools/ArisQNcbjXPJD7RgPRvysatX3xcfHPTbcTkfD8kDoZ9i))

---

## 4. Solana Narrative Rotation Quadrant

**Breakout Inflow Leaders (Positive 24h Momentum + Above-Median Turnover):** **Liquid Staking (LST)** (+1.9%, 32.3% velocity), **Solana Meme** (+1.0%, 22.6% velocity), **AI Agent Launchpads** (+0.1%, 15.0% velocity).

| Narrative Sector | Market Cap | 24h Momentum | 24h Volume | Vol/MCap Velocity | Rotation Regime |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **[AI Agents](https://www.coingecko.com/en/categories/ai-agents)** | $2.30B | +3.9% | $228.17M | 9.9% | Steady Accumulation |
| **[DEX & AMM Venues](https://www.coingecko.com/en/categories/decentralized-exchange)** | $23.10B | +2.4% | $2.33B | 10.1% | Steady Accumulation |
| **[Real World Assets (RWA)](https://www.coingecko.com/en/categories/real-world-assets-rwa)** | $68.67B | +2.0% | $2.38B | 3.5% | Steady Accumulation |
| **[Liquid Staking (LST)](https://www.coingecko.com/en/categories/liquid-staking)** | $827.01M | +1.9% | $266.78M | 32.3% | Breakout Inflow |
| **[Solana Meme](https://www.coingecko.com/en/categories/solana-meme-coins)** | $1.58B | +1.0% | $356.90M | 22.6% | Breakout Inflow |
| **[DePIN](https://www.coingecko.com/en/categories/depin)** | $6.19B | +0.5% | $404.54M | 6.5% | Steady Accumulation |
| **[AI Agent Launchpads](https://www.coingecko.com/en/categories/ai-agent-launchpad)** | $575.81M | +0.1% | $86.15M | 15.0% | Breakout Inflow |
| **[DEX Aggregators](https://www.coingecko.com/en/categories/dex-aggregator)** | $783.44M | -0.3% | $70.34M | 9.0% | Cooling Laggard |
| **[Pump.fun Ecosystem](https://www.coingecko.com/en/categories/pump-fun)** | $639.58M | -0.7% | $146.99M | 23.0% | High-Velocity Churn |
| **[LST Governance](https://www.coingecko.com/en/categories/liquid-staking-tokens)** | $36.11M | -1.4% | $152.24M | 421.6% | High-Velocity Churn |

---

*Methodology: Pool reserves, 24h volumes, FDV, and wallet transaction counts are sourced live via [Data by CoinGecko API](https://www.coingecko.com/en/api) (CoinGecko v3 & GeckoTerminal v2 Solana endpoints). Token mint/freeze authorities and Token-2022 extensions are verified directly against Solana Mainnet RPC (`getMultipleAccounts` `jsonParsed`).*
