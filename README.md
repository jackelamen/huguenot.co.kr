# huguenot.co.kr

Website for Huguenot Healthcare (위그노 헬스케어).

## Current state: temporary homepage

`index.html` is a placeholder "website coming soon" page in English and Korean. It is plain HTML and CSS in a single file, with the logo and icons in `assets/`. No build step and no dependencies.

To replace it with the real site, overwrite `index.html` (and add whatever the new site needs), or replace the repository contents entirely. Nothing else depends on it.

To add contact details, replace the `CONTACT` comment in `index.html` and fill it in.

## Run it

- **Locally:** `python3 -m http.server 8000` in this folder, then open http://localhost:8000.
- **On Vercel:** import this repo (Framework preset: Other, no build command, output directory `.`). Every push to `main` deploys.
