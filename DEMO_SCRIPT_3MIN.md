# 3-Minute Demo Narration & Click-Path Script (`DEMO_SCRIPT_3MIN.md`)

**Target Track:** Superteam × CoinGecko — `Long Tail: Analytics, Data & Media with Coingecko Data`  
**Target Runtime:** ~150 seconds (2 min 30 sec, leaving 30s buffer under the 3-minute cap)  
**Live Terminal URL:** `https://xgbtxy.github.io/solana-longtail-observatory/`

---

## [0:00 – 0:22] Hook: Headline Volume Lies, Exit Depth Tells the Truth
- **On Screen:** Open `https://xgbtxy.github.io/solana-longtail-observatory/` on **Tab 1 — Launchpad Survival Forensics**. Point to the **LIVE THESIS** banner and the 6-card KPI strip at the top.
- **Narration:**
  > "Every day on Solana, hundreds of millions in long-tail DEX volume flashes across trending feeds—yet half of those pools can't absorb a $2,500 exit without massive slippage, wash-loop churn, or unilateral mint risk.
  > **Solana Long-Tail Observatory** turns raw CoinGecko and Solana Mainnet RPC data into forensic insight that traders, analysts, and crypto newsletter writers can read, verify, and embed in one click."

## [0:22 – 1:00] Tab 1: Launchpad Survival Matrix, Wash-Volume Flags & Solana RPC Hygiene
- **On Screen:**
  1. Hover over the **Launchpad & DEX Cohort Survival vs. Wash-Volume Matrix** SVG chart (`Pump.fun`, `PumpSwap`, `Raydium AMM`, `Raydium CLMM`, `Meteora DLMM`, `Orca Whirlpool`).
  2. Click **`PumpSwap`** in the **Venue Forensic Scorecard** to filter the live Pool Forensics table, then switch the Verdict filter to **`Wash Anomalies (>15x Vol/Liq)`**.
  3. Point to the **Solana RPC Authority** badges (`Mint ✓ Freeze ✓` vs `Mint ACTIVE` + `Token-2022` badges) and click a **Solscan ↗** or **GT ↗** link.
- **Narration:**
  > "First, instead of a flat leaderboard, we group live CoinGecko and GeckoTerminal Solana pools by venue. You immediately see the structural split: bonding-curve launchpads like Pump.fun and PumpSwap enforce 100% programmatic mint-and-freeze revocation, yet exhibit the highest >15x wash-turnover ratios and post-volume LP drains.
  > Every pool in this table pairs CoinGecko liquidity, FDV fragility, and unique-wallet trade concentration with live batched `getMultipleAccounts` calls to Solana Mainnet RPC—auditing both classic SPL and Token-2022 mints for active mint authorities, freeze authorities, and transfer-fee hooks."

## [1:00 – 1:35] Tab 2: Solana Narrative Rotation Quadrant
- **On Screen:** Click **Tab 2 — Solana Narrative Rotation**. Show the **Narrative Rotation Quadrant SVG** (`Breakout Inflow`, `High-Velocity Churn`, `Steady Accumulation`, `Cooling Laggard`) and scroll briefly to **Top Solana Ecosystem 24h Gainers** and **Volume/MCap Velocity Leaders**.
- **Narration:**
  > "Second, zooming out from individual pools to macro capital flow: we pull CoinGecko's `/coins/categories` and `solana-ecosystem` market feeds to plot 24h Market-Cap Momentum against Volume-to-Market-Cap Velocity.
  > Instead of guessing which narrative is heating up, analysts immediately see which sectors are in true **Breakout Inflow** versus **High-Velocity Churn** or **Steady Accumulation**, alongside the exact dispersion spread between leading and lagging Solana sectors."

## [1:35 – 2:08] Tab 3: Writer Embed Studio (Substack / Mirror / Ghost Ready)
- **On Screen:**
  1. Click **Tab 3 — Writer Embed Studio**.
  2. Switch the widget dropdown between **Launchpad Survival**, **Narrative Quadrant**, and **Single-Pool Forensic Scorecard**.
  3. Click **Open ↗** to show the ultra-clean `?embed=pool&addr=...` frameless card in a new tab (highlighting the clickable `Data by CoinGecko API` badge), then click **Export 2x Retina PNG**.
- **Narration:**
  > "Third, this track is about turning data into media people share. In the **Writer Embed Studio**, researchers can pick any chart—or any individual Solana pool—and grab a frameless `<iframe>` embed URL or export a 2x Retina PNG and crisp SVG with CoinGecko attribution baked directly into the graphic."

## [2:08 – 2:30] Tab 4: Deterministic Daily Data Story & Live Refresh
- **On Screen:** Click **Tab 4 — Shareable Data Story**. Show the **5-Post X Thread**, **Telegram Channel Digest**, and **Executive Markdown Brief** (`daily-story.md`), click **Copy Full Thread**, and point to the **Refresh Live API** button in the header.
- **Narration:**
  > "Finally, our deterministic story engine synthesizes every verified snapshot—refreshed automatically every 6 hours via GitHub Actions or live in-browser—into a zero-hallucination 5-part X thread, Telegram channel digest, and Markdown research brief with direct GeckoTerminal and Solscan links.
  > Everything is zero-dependency open-source ESM, backed by automated tests, and powered by CoinGecko API and Solana Mainnet."
