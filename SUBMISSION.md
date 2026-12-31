# HackTheCure 2026 – Devpost submission

## Project name

**SachBaat**

## Tagline

An offline-first health claim checker for India. Check a WhatsApp health claim in Hindi, Hinglish or English and get a clear verdict with a real source.

## Track

**Health Education & Misinformation**

## Built by

**Udipta Patgiri**, 14, India, solo.

## Devpost description (about 200 words)

SachBaat is an offline-first health claim checker for Indian users. A person types or pastes a health claim seen on WhatsApp or social media, such as "haldi se cancer theek hota hai" or "garlic cures high BP". SachBaat searches its own local evidence base of 39 common Indian health claims and returns one clear verdict: True, Mostly true, Misleading, False, or Not enough evidence. Each answer includes a plain-language explanation in Hindi and English, plus a real source link from WHO, ICMR, MoHFW, UNICEF or NHS. It works with Devanagari Hindi, Roman Hindi and English. It also includes Myth Busters, a searchable and filterable list of all claims grouped by category.

SachBaat uses plain HTML, CSS and JavaScript, with no frameworks, build step, external CDN or paid API. A service worker caches the app shell and evidence file, so it works offline after the first load. Users can switch language and theme, choose three text sizes and turn on high contrast; settings stay in localStorage. There is no tracking, analytics or account, and health queries never leave the device. The matcher normalises text and allows small spelling mistakes. A Node self-test checks the data and 86 sample queries. SachBaat is free, fast and made for low-bandwidth users.

## Links

- Repository: https://github.com/udworld6-cell/sachbaat
- Live demo: https://sachbaat-acj2dv.freebuff.site/
- Live demo backup (GitHub Pages): https://udworld6-cell.github.io/sachbaat/
- Demo video (unlisted): https://youtu.be/27_90SS29_Y

## Tech list

- HTML5 (semantic structure, ARIA, accessible tabs)
- CSS3 (custom properties, responsive mobile-first layout, light/dark themes, high contrast, reduced motion)
- Vanilla JavaScript (no framework, no build step)
- Local JSON evidence base (`data/evidence.json`)
- Service Worker + Cache API (offline app shell, versioned cache)
- Web App Manifest (installable app with generated PNG icons)
- Web Speech API (`speechSynthesis`) for read aloud, with Hindi voice selection
- Web Share API with Clipboard API and `execCommand` fallback
- `localStorage` for display and language settings
- Node.js self-test script with no dependencies

No external libraries, fonts, CDNs, keys, paid APIs or analytics are used.

## How to run

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/>.

Run the self-test:

```bash
node test/selftest.js
```

## What is working

- 39 evidence entries across 9 categories, each with Hindi and English text, keywords, verdict, explanation and a source link.
- Matching in Devanagari Hindi, Roman Hindi and English, with light typo tolerance and a no-match checklist.
- Search, Myth Busters tab, category filter and text search.
- Share and read-aloud buttons with a Hindi voice when Hindi is selected.
- Language toggle, light/dark theme, three text sizes, high contrast and saved settings.
- Offline reload and claim checking with the network blocked after the first load.
- Self-test passes all 16 checks, including 86 matching queries.

## What is next

- Add more Indian languages and more reviewed claims.
- Test the wording and flow with first-time smartphone users in India.
- Get clinician review for new claims and add an audio-first mode for low-literacy users.

## Notes for judges

SachBaat gives general health education. It is not a medical device and does not replace a doctor or health worker.
