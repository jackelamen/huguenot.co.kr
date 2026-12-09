# huguenot.co.kr

Website for Huguenot Healthcare (위그노 헬스케어).

## This branch: corporate site PREVIEW

`preview/corporate-site` holds a first draft of the full corporate site, for internal review only. It is not meant to be merged to production as is.

- Pages: `index.html` (Home), `about.html`, `services.html` (What we do), `contact.html`. Vercel `cleanUrls` serves them as `/`, `/about`, `/services`, `/contact`.
- Shared styles and script: `assets/site.css`, `assets/site.js`. Plain HTML/CSS/JS, no build step.
- Korean and English: every piece of copy exists twice, as `lang="ko"` and `lang="en"` elements. The KO/EN toggle in the header shows one language (remembered in the browser; `?lang=en` or `?lang=ko` also works). Default follows the browser language, falling back to Korean.
- Placeholders are styled with a dashed gold border (`.placeholder`, `.placeholder-inline`) and marked with `PLACEHOLDER` comments so they are easy to find.

### Before launch

- Remove `<meta name="robots" content="noindex, nofollow">` and the `.preview-bar` from every page.
- Fill in every placeholder (business information in the footer, contact details, team).
- Get management sign-off on brand copy (slogan, mission, vision, values are still drafts in the strategy document).

## Run it

- **Locally:** `python3 -m http.server 8000` in this folder, then open http://localhost:8000.
- **On Vercel:** Framework preset: Other, no build command, output directory `.`.
