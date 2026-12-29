# GOLD AI TRADER — Starter Prototype

This is a mobile-friendly Progressive Web App (PWA) starter. It is designed to be edited and deployed from an iPhone or iPad using GitHub's website.

## Current features
- Mobile-first XAUUSD dashboard layout
- Risk/position-size estimate calculator
- Local paper-trade journal (saved only in this browser/device)
- PWA manifest and basic offline cache

## Important limitations
- No live XAUUSD price feed
- No AI model connection
- No FTMO/cTrader connection
- No live or automated orders
- Example market values/signals are intentionally not fabricated

Do not add broker passwords, API tokens, or account secrets to front-end files. A future cTrader integration must use a secure server-side component and verified OAuth/API authorization. Keep all testing on demo until strategy logic, broker specifications, FTMO rules, and risk limits are independently verified.

## Free deployment from iPhone/iPad with GitHub Pages
1. Sign in or create an account at https://github.com/
2. Create a new **public** repository named `gold-ai-trader`.
3. Upload the files from this folder to the repository root (not the ZIP itself).
4. Open repository **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch `main` and folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. The site URL will look like `https://YOUR-USERNAME.github.io/gold-ai-trader/`.
8. Open that URL in Safari on iPhone/iPad. Use Share → Add to Home Screen.

GitHub Pages is suitable for this static prototype. It is not a secure place to host broker credentials or a 24/7 trading execution service.

## Risk calculator assumption
Estimated lots = risk amount / (stop distance × contract units per lot). This simplified formula is illustrative only. Confirm the actual cTrader symbol's contract size, tick value, volume step, account currency conversion, commissions, and broker-specific calculation before using any result.

## Next build stages
1. Add a trusted live market data provider.
2. Implement deterministic and testable strategy rules.
3. Add backtesting and spread/slippage simulation.
4. Build a secure server-side cTrader demo connector.
5. Add independent risk guardrails, trade limits, and emergency stop.
6. Only after extensive demo validation consider enabling execution.
