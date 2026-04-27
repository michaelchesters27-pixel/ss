# Trend Continuation Scanner v3 — Idea Logic Fixed

Deploy-ready GitHub / Netlify / Supabase package.

## What changed in v3
- Keeps the same dashboard and background-running Netlify/Supabase architecture.
- Fixes the main reason the scanner could sit around 33% for days: the H1 bias filter was too strict and the M15 impulse detector ignored the immediately previous M15 candle, which is often the actual expansion candle before a pullback.
- Upgrades the old trend continuation logic to:
  - **H1 bias filter**
  - **M15 impulse + pullback into value**
  - **M5 sweep / reclaim trigger**
  - **Buy Stop / Sell Stop** ideas only
- Adds a proper **runtime settings panel** so you can adjust behaviour without rebuilding.
- Adds **cooldown**, **max ideas per session**, **repeat-direction blocking**, and **closed-candle enforcement**.
- Adds **Target Mode**:
  - **Single TP** with **Set RR**
  - **Dual TP** with **TP1 / TP2 RR**

## Default live profile (locked defaults)
- Pair: **EUR/USD only**
- Active windows (UK time): **08:00-11:00** and **13:00-16:30**
- Active scan cadence: **every 5 minutes**
- Monitor mode (UK time): **16:30-22:00**, **every 2 hours**, no new ideas
- Weekends: **off**
- Closed-candle enforcement: **on** for M15 and M5
- Default cooldown after a trade idea: **30 minutes**
- Default trigger tuning: slightly less restrictive body/wick and reclaim rules so genuine continuation setups can pass.
- Default target mode: **Single TP**
- Default Set RR: **2.0R**

## Runtime settings included
- Session windows and scan cadence
- H1 EMA fast / slow
- H1 flat-market filter and EMA separation / slope thresholds
- M15 impulse lookback and minimum impulse ATR multiple
- Pullback min / max retrace and value-zone tolerance
- M5 sweep lookback and trigger body / wick thresholds
- Entry / stop buffers and validity window
- Cooldown minutes
- Max ideas per session
- Block repeat same-direction ideas per session
- Target Mode, Set RR, TP1 RR, TP2 RR

## Deploy
1. Push this folder to a new GitHub repo.
2. Create a new Netlify site from that repo.
3. Add these Netlify environment variables:
   - `APP_TIMEZONE`
   - `TWELVEDATA_API_KEY`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. In Supabase SQL editor, run `supabase/sql/schema.sql`.
5. Deploy the site.
6. Open the site. The frontend is only the dashboard. The scans run in the background on Netlify.

## Netlify variable names
- `APP_TIMEZONE`
- `TWELVEDATA_API_KEY`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Notes
- The scanner keeps working when the laptop is closed because the scans run in Netlify scheduled functions.
- Settings are stored in Supabase and can be changed from the dashboard.
- The same Supabase schema from the continuation scanner is reused, so setup stays simple.
