# huguenot.co.kr

Website for Huguenot Healthcare (위그노 헬스케어).

## The site

The live corporate site (Korean by default, English toggle).

- Pages: `index.html` (Home), `about.html`, `services.html` (What we do), `contact.html`. Vercel `cleanUrls` serves them as `/`, `/about`, `/services`, `/contact`.
- Shared styles and script: `assets/site.css`, `assets/site.js`. Plain HTML/CSS/JS, no build step.
- Korean and English: every piece of copy exists twice, as `lang="ko"` and `lang="en"` elements. The KO/EN toggle in the header shows one language (remembered in the browser; `?lang=en` or `?lang=ko` also works).
- The footer links to the Huguenot OS portal (https://huguenot-os.vercel.app).

### Still to fill in

Search for `TODO` comments:

- Contact details (phone, email, address, hours) on `/contact`.
- Business information in the footer (대표자, 사업자등록번호, 의약품 도매업 허가번호, 주소).
- Team section on `/about`.
- Management sign-off on brand copy (mission, vision and values are drafts in the strategy document) and a legal review of the clinic opening support wording.

## Run it

- **Locally:** `python3 -m http.server 8000` in this folder, then open http://localhost:8000.
- **On Vercel:** Framework preset: Other, no build command, output directory `.`.
