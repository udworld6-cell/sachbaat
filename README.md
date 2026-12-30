# SachBaat

**SachBaat** is an offline-first health claim checker for Indian users. A person types or pastes a health claim seen on WhatsApp or social media, and SachBaat finds it in its own local evidence base. It answers with a clear verdict, a plain-language explanation in Hindi and English, and a real source link.

**Built for HackTheCure 2026 by Udipta Patgiri (14, India, solo).**
Track: **Health Education & Misinformation**

- **Live demo (Freebuff Site):** https://sachbaat-acj2dv.freebuff.site/
- **Repository:** https://github.com/udworld6-cell/sachbaat
- **Live demo backup (GitHub Pages):** https://udworld6-cell.github.io/sachbaat/

## What it is

Health misinformation travels fast in family groups, reels and forwards. Claims like "haldi se cancer theek hota hai", "garlic cures high BP" or "raat me pani mat piyo" sound simple and spread easily. SachBaat gives a person a quick, calm way to check the claim before believing it or forwarding it.

The app returns one of five verdicts:

- **True** – the claim matches reliable health advice.
- **Mostly true** – it is partly right, with an important condition or limit.
- **Misleading** – it mixes a real fact with a wrong or incomplete conclusion.
- **False** – reliable evidence does not support it, or it is clearly unsafe.
- **Not enough evidence** – current evidence does not settle the question.

Every verdict shows:

- the claim in Hindi and English,
- an explanation in simple Hindi or English,
- the category,
- a real source link from **WHO, ICMR, MoHFW, UNICEF or NHS**,
- a **Share** button (Web Share, or copy as a fallback),
- a **Read aloud** button that uses the browser's speech synthesis, with a Hindi voice when the app is in Hindi.

If a claim is not in the local evidence base, SachBaat does not guess. It shows a "no match" card with a short checklist for judging health claims.

## Why it matters

- A wrong claim can delay real care, cause fear, or lead to a harmful home remedy.
- Many users have weak data and read messages in Hindi or Hinglish.
- A simple verdict with a trusted source is easier to act on than a long article.
- The app works offline after the first load, so it is still useful on a weak connection.

SachBaat gives general health education. It is not a doctor and does not diagnose or treat anyone.

## Features

- **Check a claim** – type or paste a claim in Hindi (Devanagari), Roman Hindi (Hinglish) or English.
- **8 example chips** – one tap fills the box and checks the claim.
- **Clear result card** – verdict colour and icon, explanation, source link, share and read-aloud buttons.
- **No-match card** – a 5-point checklist when the claim is not in the local list.
- **Myth Busters tab** – all 39 claims grouped into 9 categories. Search by text or filter by category. Each claim opens to show the explanation and source.
- **Hindi + English** toggle for the whole interface, claims, explanations and source labels.
- **Light and dark mode**, following the device theme on first visit.
- **Text size** – normal, large and extra large.
- **High contrast** mode.
- **Keyboard friendly** – skip link, visible focus rings, arrow-key tab navigation, native `<details>` items and large touch targets.
- **Screen reader friendly** – ARIA labels, live regions for results and actions, proper tab roles and translated page language.
- **Saved settings** – language, theme, text size and contrast stay in `localStorage` on the device.
- **Works offline** – a service worker caches the app shell and `data/evidence.json`.
- **No tracking** – no analytics, no cookies, no accounts, no external fonts, no CDN and no third-party scripts in the app.
- **Installable** – web app manifest with 192 px and 512 px icons.

## How to run

There is no build step and there are no packages to install.

From the project folder:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/> in a modern browser.

You can use any static file server. Use a server (not `file://`) so the service worker and the `fetch` of `data/evidence.json` work. Offline caching needs `http://localhost` or `https://`.

Run the self-test with Node.js (no packages needed):

```bash
node test/selftest.js
```

## How it works

1. `js/app.js` loads `data/evidence.json` and renders the examples, claim checker and Myth Busters list.
2. `js/checker.js` normalises the query: lowercases, removes punctuation and extra spaces, keeps Devanagari matras, and removes nukta so spelling variants match.
3. Each claim has Hindi and English/Roman keyword phrases. The checker scores exact phrase hits, with longer phrases worth more than single words. It also allows a small number of spelling mistakes using edit distance (1 edit for 5–7 characters, 2 edits for 8 or more).
4. The best-scoring claim is returned if it reaches the threshold (1.8). Otherwise the app shows the no-match checklist. Nothing is sent to a server; matching happens in the browser.
5. The result card, share text and read-aloud text follow the selected language. The read-aloud path prefers a `hi-IN` voice for Hindi and an `en-IN` voice for English when the browser provides them.
6. `sw.js` caches `index.html`, the CSS and JS, `data/evidence.json`, the manifest and the icons. After the first load, the app reloads and checks claims with the network blocked.

## Evidence base

`data/evidence.json` holds **39 claims** in **9 categories**:

- Food & Nutrition (10)
- Everyday Health (7)
- Vaccines & Medicines (7)
- First Aid & Home Remedies (2)
- Women's Health (3)
- Mental Health (2)
- Tobacco & Smoking (3)
- Tech & Environment (2)
- Infections & Prevention (3)

It covers turmeric and cancer, garlic and blood pressure, lemon water and fat loss, cold water and colds, papaya in pregnancy, mobile tower radiation, vaccine myths, "sugar feeds cancer", ghee and heart health, salt and BP, kadha and immunity, garlic in ears, toothpaste on burns, milk and fish, jaggery vs sugar, hair oil, late-night eating, menstrual taboos, period pain, mental health stigma, tobacco and e-cigarettes, dehydration, antibiotics, ORS and zinc, TB, handwashing, condoms and HIV, raw milk, and more.

Each entry has:

`id`, `category`, `claim_hi`, `claim_en`, `keywords_hi`, `keywords_en`, `verdict`, `verdict_hi`, `explanation_hi`, `explanation_en`, `source_name`, `source_url`

`keywords_en` holds both English and Roman Hindi phrases, so Hinglish queries match the same claim.

### Sources

Every claim links to one of five organisations:

- **WHO** – cancer, hypertension, healthy diet, salt, diabetes, vaccines, COVID-19, mental health, depression, tobacco, antimicrobial resistance, diarrhoea, TB, HIV, drinking water, and electromagnetic fields.
- **NHS** – common cold, dehydration, hair loss, vitiligo, earache, burns, sore throat, period pain, periods, and foods to avoid in pregnancy.
- **ICMR** – Dietary Guidelines for Indians (raw milk).
- **MoHFW** – Universal Immunization Programme (polio drops).
- **UNICEF** – handwashing.

The source URLs were checked while the project was built. Where a specific page could move, the organisation's stable page is used. Health facts are written in plain language and do not invent statistics. If a source page moves later, update `source_url` in `data/evidence.json`.

## Offline and install

- `sw.js` uses a versioned cache name. The current version is in `CACHE_NAME`.
- It caches the app shell on install, removes old `sachbaat-` caches on activate and serves cached files first for same-origin GET requests.
- Navigation requests fall back to the cached `index.html` when the network is unavailable.
- After changing any cached file, change `CACHE_NAME` (for example `sachbaat-v1.0.3`) so browsers get the new version.
- `manifest.json` gives the app its name, short name, theme colour, standalone display and icons.
- Service workers require `https://` or `http://localhost`. On a plain LAN IP over HTTP the app still works online, but the browser may not allow offline caching.

## Accessibility

- Skip link to the main content.
- Semantic header, main, footer, tabs, tab panels and native expandable `<details>` items.
- Visible `:focus-visible` styles and full keyboard support.
- Tab list supports Left/Right/Home/End arrow keys.
- Text size 112.5%, 125% and 143.75% of the base size, with all layout spacing in `rem`.
- High contrast mode with strong borders and pure black/white text in both themes.
- `aria-live` regions for result updates, myth counts and share/read status.
- `prefers-reduced-motion` turns off animations and smooth scrolling.
- Screen reader labels on icon-only controls and language buttons.
- The page `lang` attribute changes with the language toggle.

## Privacy

- The app loads only local files. It has no analytics, cookies, ads, accounts or third-party requests in its own code.
- Health queries are matched in the browser and are never uploaded or stored.
- Only the display choices (language, theme, text size, contrast) are saved in `localStorage` under `sachbaat-settings-v1`.
- Source links open the official organisation page in a new tab only when the user clicks them.

## Project structure

```text
index.html              App shell
css/style.css           Styles, themes, high contrast, responsive layout
js/app.js               UI, language, settings, speech, sharing, Myth Busters
js/checker.js           Text normalising and claim matching (browser + Node)
data/evidence.json      39 claims with sources
sw.js                   Offline cache
manifest.json           Web app manifest
icons/                  Simple generated PNG icons (192 and 512)
test/selftest.js        Node self-test, no packages
README.md               This file
SUBMISSION.md           Devpost description and submission details
LICENSE                 MIT licence
.gitignore              Files kept out of Git
```

## Testing

`test/selftest.js` uses no packages. It checks:

- `data/evidence.json` is an array with at least 30 claims.
- All required fields exist and are not empty.
- `keywords_hi` and `keywords_en` are non-empty arrays.
- Every verdict is one of the five allowed values, and the data covers all five.
- Claim IDs are unique.
- Every `source_url` starts with `https://` and belongs to WHO, ICMR, MoHFW, UNICEF or NHS.
- All five organisations appear in the data.
- All required topic areas are covered.
- **86** sample queries in English, Roman Hindi and Hindi return the expected claim ID.
- Light typo tolerance works (3 cases).
- Unmatched queries return the no-match path (4 cases).
- Text normalising handles punctuation, nukta spelling variants and Hindi punctuation.

## Limits and next steps

- The evidence base is a curated set of 39 common claims, not a full medical encyclopedia. New claims need a reviewed entry in `data/evidence.json`.
- The app gives health education, not a diagnosis. People should ask a doctor or health worker before changing treatment.
- Next steps: add more Indian languages and voice support, add more claims with clinician review, and test the wording with first-time smartphone users in India.

## Licence

SachBaat is free and open-source software, released under the [MIT License](LICENSE).

Copyright (c) 2026 Udipta Patgiri.

---

**Built for HackTheCure 2026 by Udipta Patgiri.**
