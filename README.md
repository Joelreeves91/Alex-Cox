# PT62 Anatomy

Study app for the OSSM Diploma in Soft Tissue Therapy, cohort PT62.

## Deploy
Put this whole folder (`index.html` plus the `img` folder) in a GitHub repo and connect it to Netlify. There is no build step; the publish directory is the repo root.

## Install on a phone
Android (Chrome): open the site, then tap **Install as an app** on the home screen of the app, or Chrome menu > **Install app**.
iPhone (Safari): Share > **Add to Home Screen**.
Once installed it opens full screen and works offline.

## Updating
After changing anything in `img` or `icons`, bump `CACHE` in `sw.js` (e.g. `pt62-v2`) so installed copies pick up the new files. Changes to `index.html` alone load automatically when online.

## Editing
Muscle tiers, attachments and actions are in the `MUSCLES` list near the top of the script in `index.html`. Each muscle has `tier:"detail"` (orange on the sheet) or `tier:"general"` (white on the sheet).

Movements, contraindications, injuries, techniques and SOAP cards are the `MOVES`, `CONTRA`, `INJ`, `TECH` and `SOAP` lists in the same script. Edit or add cards there to match OSSM's handouts; progress dots follow each card's position in its list.

## Credits
See `CREDITS.md`.
