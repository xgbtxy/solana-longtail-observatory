# Solana Long-Tail Observatory

**Live Interactive Terminal:** [https://xgbtxy.github.io/solana-longtail-observatory/](https://xgbtxy.github.io/solana-longtail-observatory/)  
**Live Snapshot Feed (`JSON`):** [https://xgbtxy.github.io/solana-longtail-observatory/data/snapshot.json](https://xgbtxy.github.io/solana-longtail-observatory/data/snapshot.json)  
**Daily Research Story (`Markdown`):** [https://xgbtxy.github.io/solana-longtail-observatory/data/daily-story.md](https://xgbtxy.github.io/solana-longtail-observatory/data/daily-story.md)  
**Data Attribution:** [**Data by CoinGecko API**](https://www.coingecko.com/en/api) + **Solana Mainnet JSON-RPC**

> **Superteam × CoinGecko Bounty Submission**  
> **Track:** `Long Tail: Analytics, Data & Media with Coingecko Data`  
> **Timeline Declaration:** **Built from 1 Dec onwards** (fresh greenfield build created specifically for this hackathon).

---

## Why This Exists — Turning Raw Market Numbers Into Forensic Insight

Headline 24-hour DEX volume on Solana routinely masks razor-thin exit liquidity, recycled wash-trading loops, post-pump LP drains, and unrevoked token authorities. Flat token leaderboards show *numbers*; **Solana Long-Tail Observatory** shows *what the numbers mean*—and turns every snapshot into embeddable charts and publishable research stories in one click:

1. **Launchpad & DEX Liquidity Survival Matrix:** Compares real exit-liquidity survival cohorts (`>$10K`, `>$50K`, `>$250K`), median pool depth, and `>15x` wash-turnover rates across `Pump.fun`, `PumpSwap`, `Raydium AMM`, `Raydium CLMM`, `Meteora DLMM`, and `Orca Whirlpool`.
2. **Wash-Volume, Sybil Loop & LP-Drain Forensics:** Flags pools where `24h Volume / Pool Reserve > 15x`, cross-checks wallet trade concentration (`24h Txns / Unique Traders > 25`), measures valuation fragility (`FDV / Reserve > 50x`), and separates ongoing wash loops from post-volume drained LPs (`<$500` remaining reserve after `>$10K` volume).
3. **Live Solana Mainnet RPC Authority Audits:** Performs batched `getMultipleAccounts` (`jsonParsed`) inspections on extracted SPL Token and **Token-2022** base mints to verify whether `mintAuthority` and `freezeAuthority` are genuinely revoked onchain—plus detects Token-2022 `permanentDelegate`, `transferHook`, and `transferFeeConfig` extensions while cleanly separating canonical wrapped/custodial majors (`SOL`, `USDC`, `USDT`, `cbBTC`, `WETH`, `JLP`).
4. **Solana Narrative Rotation Quadrant:** Maps CoinGecko category capital flows across **24h Market-Cap Momentum (%)** vs. **Volume / Market-Cap Velocity (%)** to classify sectors into *Breakout Inflow*, *High-Velocity Churn*, *Steady Accumulation*, or *Cooling Laggard*.
5. **Writer Embed Studio, CSV/JSON Export & Deterministic Story Engine:** Gives Substack, Mirror, Ghost, X, and Telegram writers frameless `<iframe>` embeds (`?embed=survival`, `?embed=narratives`, `?embed=pool&addr=<pool>`), 1-click SVG / 2x Retina PNG chart downloads, 1-click filtered `CSV` & `JSON` exports, shareable filter URLs (`?narrative=...&q=...&dex=...&verdict=...`), and zero-hallucination daily research briefs.

---

## Live Observatory Screenshots

### 1. Launchpad Survival Matrix & Onchain Pool Forensics
![Launchpad Survival Forensics](./docs/assets/shot-survival.png)

### 2. Solana Narrative Rotation Quadrant & Ecosystem Velocity Leaders
![Solana Narrative Rotation](./docs/assets/shot-narratives.png)

### 3. Writer Embed Studio & Frameless Attribution-Compliant Cards
![Writer Embed Studio](./docs/assets/shot-embed.png)

---

## How CoinGecko API is Used

All market, liquidity, transaction-cohort, and narrative figures are fetched live from **CoinGecko API** ([https://www.coingecko.com/en/api](https://www.coingecko.com/en/api)) and **GeckoTerminal Solana Onchain API v2** with zero fabricated or mocked numbers:

| Pipeline Stage | Endpoint Used | Purpose in Observatory |
| :--- | :--- | :--- |
| **Trending & New Discovery** | `GET https://api.geckoterminal.com/api/v2/networks/solana/trending_pools` & `/new_pools?include=base_token,quote_token,dex` | Captures active retail attention & newly launched long-tail Solana pools with `reserve_in_usd`, `fdv_usd`, `volume_usd.h24`, and `transactions.h24` (`buys`, `sells`, `unique_traders`). |
| **Venue Cohort Sampling** | `GET https://api.geckoterminal.com/api/v2/networks/solana/dexes/{dex}/pools` (`pumpswap`, `pump-fun`, `raydium`, `raydium-clmm`, `meteora`, `orca`) | Builds balanced launchpad/DEX cohorts for the **Launchpad Survival Matrix** and **Wash-Volume Ratio** comparisons. |
| **Optional Pro / Analyst Megafilter** | `GET https://pro-api.coingecko.com/api/v3/onchain/networks/solana/pools/megafilter` (`x-cg-pro-api-key`) or Demo (`x-cg-demo-api-key`) | Automatically upgrades throughput and multi-venue pool coverage whenever `COINGECKO_PRO_API_KEY` or `COINGECKO_DEMO_API_KEY` is provided in `.env`. |
| **Narrative Sector Rotation** | `GET https://api.coingecko.com/api/v3/coins/categories` | Extracts live 24h market-cap momentum and 24h volume velocity across Solana & cross-Solana categories (`solana-meme-coins`, `pump-fun`, `ai-agents`, `ai-agent-launchpad`, `depin`, `real-world-assets-rwa`, `decentralized-exchange`, `dex-aggregator`, `liquid-staking`, `liquid-staking-tokens`). |
| **Ecosystem Benchmark & Movers** | `GET https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&category=solana-ecosystem` | Tracks the live `SOL` benchmark alongside top non-stablecoin 24h gainers and volume/mcap turnover leaders. |

- **Prominent Attribution Everywhere:** `"Data by CoinGecko API"` linking to `https://www.coingecko.com/en/api` is rendered in the observatory header, footer, every SVG/PNG chart graphic, every `?embed=...` card, and every generated Data Story.

---

## How Solana is Used

- **Live Solana Mainnet RPC Forensics (`getMultipleAccounts` `jsonParsed`):** `scripts/collect.mjs` (and the browser's live refresh engine) extracts unique base/subject token mint addresses from all sampled Solana DEX pools and queries `SOLANA_RPC_URL` (`https://api.mainnet-beta.solana.com`) in batches of up to 90 accounts per RPC call.
- **SPL Token & Token-2022 Inspection:** Parses both `TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA` (SPL Token) and `TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb` (Token-2022) mint accounts to verify:
  - `mintAuthority === null` (**Mint Revoked / Fixed Supply**)
  - `freezeAuthority === null` (**Freeze Revoked / Blacklist-Proof**)
  - Token-2022 Extensions (`permanentDelegate`, `transferHook`, `defaultAccountState`, `transferFeeConfig`)
- **Direct Onchain Actionability:** Every pool row and embed card links directly to **Solscan** (pool account + token mint) and **Jupiter** (`https://jup.ag/swap/SOL-<mint>`).

---

## Forensic Scoring Methodology (`0–100`)

Each pool receives a deterministic, transparent `0–100` **Forensic Quality Score** computed in [`docs/lib/analytics.mjs`](./docs/lib/analytics.mjs):
- **Exit Reserve Depth (`0–35 pts`):** `>=$250K` (`35`), `>=$50K` (`26`), `>=$10K` (`16`), `<$10K` (`5`)
- **Onchain Authority Hygiene (`0–30 pts`):** Mint Revoked (`+15`) + Freeze Revoked (`+15`), `-6` if risky Token-2022 hooks/delegates are active
- **Organic Turnover Sanity (`0–20 pts`):** `Vol/Reserve <= 8x` (`20`), `8x–15x` (`12`), `15x–40x` (`4`), `>40x` (`0`)
- **Valuation Backing (`0–15 pts`):** `FDV/Reserve <= 15x` (`15`), `15x–50x` (`10`), `>50x` (`3`)

---

## Quickstart — Run End-to-End Locally (Zero Dependencies)

Requires **Node.js 20+** only (`0` external npm packages to install).

```bash
# 1. Clone the repository
git clone https://github.com/xgbtxy/solana-longtail-observatory.git
cd solana-longtail-observatory

# 2. (Optional) Configure CoinGecko Demo/Pro API key or custom Solana RPC URL
cp .env.example .env

# 3. Pull live Solana DEX pools, CoinGecko narratives & Solana Mainnet RPC mint audits
npm run collect

# 4. Regenerate deterministic daily Markdown brief, 5-post X thread & Telegram digest
npm run story

# 5. Run the 24-test automated verification suite (Node built-in test runner)
npm test

# 6. Launch the local observatory web server at http://127.0.0.1:4173
npm start
```

### Live Frameless Embed URLs

- **Launchpad Survival Card:** `https://xgbtxy.github.io/solana-longtail-observatory/?embed=survival`
- **Narrative Quadrant Card:** `https://xgbtxy.github.io/solana-longtail-observatory/?embed=narratives`
- **Single-Pool Forensic Card:** `https://xgbtxy.github.io/solana-longtail-observatory/?embed=pool&addr=<SOLANA_POOL_ADDRESS>`

---

## Repository Structure

```text
solana-longtail-observatory/
├── .env.example                 # Clean API & Solana RPC placeholders (never commit secrets)
├── DEMO_SCRIPT_3MIN.md          # 150-second narration & click-path guide for demo video
├── docs/                        # Static GitHub Pages web observatory (zero build step)
│   ├── index.html               # 4-tab interactive observatory + ?embed=... frameless mode
│   ├── styles.css               # Institutional dark quant styling
│   ├── app.js                   # Pure SVG chart builders, filters, PNG/SVG export & live refresh
│   ├── assets/                  # Verified screenshots rendered from the live observatory
│   ├── data/                    # Live snapshot.json, daily-story.md & daily-story.json
│   └── lib/
│       ├── analytics.mjs        # Shared forensic math, survival matrix & quadrant engine
│       └── story-engine.mjs     # Deterministic Research Brief, X Thread & TG Digest builder
├── scripts/
│   ├── collect.mjs              # Live CoinGecko/GeckoTerminal + Solana Mainnet RPC collector
│   ├── generate_story.mjs       # Standalone CLI to rebuild daily stories from snapshot.json
│   └── serve.mjs                # Zero-dependency local HTTP preview server
├── tests/
│   └── observatory.test.mjs     # 24 automated node:test assertions (math, exports, guards, secrets, attribution)
└── .github/workflows/
    ├── ci.yml                   # Automated test gate on every push & PR
    └── refresh-snapshot.yml     # Daily UTC 06:00 live snapshot & story auto-refresh with threshold rollback guard
```

---

## License & Attribution

Released under the [MIT License](./LICENSE). Market, pool, and category data powered by [**Data by CoinGecko API**](https://www.coingecko.com/en/api).
