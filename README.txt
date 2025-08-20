# Scoon — One Front Page (Complete Minimal Web)

## How to run (local)
- Open `index.html` in your browser (double-click).
- Or use VS Code + Live Server.

## How to test a specific date
- Add `?date=2025-08-19` to the URL.
- Language override for testing: `?lang=es` or `?lang=zh` (UI only).

## Data
- Put daily content in `/data/YYYY-MM-DD.json`.
- Lights data: `/data/lights-YYYY-MM-DD.json` with {"countries": {"JP": 123, ...}} (ISO2 codes).

## Languages
- Public UI & content: English (`en`), Simplified Chinese (`zh`), Spanish (`es`).
- Japanese (`ja`) is included in JSON for operator review but is not used by UI.

## Region rotation
- If `region.name` is absent, the client picks a region by UTC weekday:
  Sun Oceania / Mon North America / Tue Europe / Wed East & Southeast Asia / Thu Africa / Fri Middle East & Central Asia / Sat South America.

## Lights (capitals)
- Dots placed on the capital of each country code in `js/capitals.js`.
- Size scales with daily counts.
- Extend `CAPITALS` as new countries appear in your logs.