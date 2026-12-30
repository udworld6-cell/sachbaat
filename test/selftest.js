'use strict';

/**
 * SachBaat self-test. No packages needed.
 * Run from the project folder: node test/selftest.js
 */

const fs = require('fs');
const path = require('path');
const checker = require(path.join(__dirname, '..', 'js', 'checker.js'));

const ROOT = path.join(__dirname, '..');
const DATA_PATH = path.join(ROOT, 'data', 'evidence.json');
const REQUIRED_FIELDS = [
  'id', 'claim_hi', 'claim_en', 'keywords_hi', 'keywords_en',
  'verdict', 'verdict_hi', 'explanation_hi', 'explanation_en',
  'source_name', 'source_url', 'category'
];
const ALLOWED_VERDICTS = ['True', 'Mostly true', 'Misleading', 'False', 'Not enough evidence'];
const ALLOWED_SOURCE_HOSTS = ['who.int', 'nhs.uk', 'icmr.gov.in', 'mohfw.gov.in', 'unicef.org'];
const REQUIRED_TOPIC_IDS = [
  'turmeric-cancer', 'garlic-bp', 'lemon-water-fat-loss', 'cold-water-colds',
  'papaya-pregnancy', 'mobile-tower-cancer', 'vaccine-autism', 'sugar-feeds-cancer',
  'ghee-heart', 'salt-bp', 'kadha-covid', 'garlic-in-ear', 'toothpaste-on-burn',
  'milk-fish-vitiligo', 'jaggery-diabetes', 'hair-oil-growth', 'night-eating-weight',
  'period-impure', 'mental-illness-dangerous', 'depression-weakness', 'smoking-safe',
  'dehydration-thirst'
];

// [query, expected claim id, language]
const MATCH_TESTS = [
  ['Haldi se cancer theek hota hai', 'turmeric-cancer', 'roman'],
  ['हल्दी से कैंसर ठीक होता है', 'turmeric-cancer', 'hindi'],
  ['Garlic cures high BP', 'garlic-bp', 'english'],
  ['लहसुन खाने से हाई बीपी ठीक होता है', 'garlic-bp', 'hindi'],
  ['lehsun khane se high bp', 'garlic-bp', 'roman'],
  ['Lemon water burns belly fat', 'lemon-water-fat-loss', 'english'],
  ['नींबू पानी से चर्बी घटती है', 'lemon-water-fat-loss', 'hindi'],
  ['Sugar feeds cancer', 'sugar-feeds-cancer', 'english'],
  ['Cheeni se cancer badhta hai', 'sugar-feeds-cancer', 'roman'],
  ['Is ghee good for heart', 'ghee-heart', 'english'],
  ['Ghee is good for heart', 'ghee-heart', 'roman'],
  ['Salt raises blood pressure', 'salt-bp', 'english'],
  ['नमक से ब्लड प्रेशर बढ़ता है', 'salt-bp', 'hindi'],
  ['Milk and fish cause vitiligo', 'milk-fish-vitiligo', 'english'],
  ['दूध और मछली साथ खाने से सफेद दाग होते हैं', 'milk-fish-vitiligo', 'hindi'],
  ['Jaggery vs sugar diabetes', 'jaggery-diabetes', 'english'],
  ['क्या गुड़ डायबिटीज में चीनी से अच्छा है', 'jaggery-diabetes', 'hindi'],
  ['Eating at night makes you fat', 'night-eating-weight', 'english'],
  ['रात में खाना खाने से मोटापा बढ़ता है', 'night-eating-weight', 'hindi'],
  ['Diabetes is caused only by sugar', 'diabetes-sugar-only', 'english'],
  ['डायबिटीज चीनी से होती है', 'diabetes-sugar-only', 'hindi'],
  ['Cold water causes colds', 'cold-water-colds', 'english'],
  ['ठंडा पानी पीने से सर्दी होती है', 'cold-water-colds', 'hindi'],
  ['Hair oil for hair growth', 'hair-oil-growth', 'english'],
  ['Baalon me tel lagane se baal badhte hain', 'hair-oil-growth', 'roman'],
  ['Only drink water when thirsty', 'dehydration-thirst', 'english'],
  ['गर्मी में सिर्फ प्यास लगने पर पानी पीना काफी है', 'dehydration-thirst', 'hindi'],
  ['Boiling water kills germs', 'boiling-water-germs', 'english'],
  ['पानी उबालने से कीटाणु मर जाते हैं', 'boiling-water-germs', 'hindi'],
  ['Raw milk is healthier than boiled milk', 'raw-milk-healthier', 'english'],
  ['कच्चा दूध पीना ज्यादा फायदेमंद है', 'raw-milk-healthier', 'hindi'],
  ['High BP always has symptoms', 'bp-no-symptoms', 'english'],
  ['हाई बीपी के लक्षण हमेशा दिखते हैं', 'bp-no-symptoms', 'hindi'],
  ['Raat me pani mat piyo', 'night-water-harmful', 'roman'],
  ['क्या रात में पानी पीना नुकसानदेह है', 'night-water-harmful', 'hindi'],
  ['Vaccine causes autism', 'vaccine-autism', 'english'],
  ['क्या टीका लगाने से ऑटिज्म होता है', 'vaccine-autism', 'hindi'],
  ['Vaccine microchip changes DNA', 'vaccine-dna-microchip', 'english'],
  ['वैक्सीन में माइक्रोचिप होती है', 'vaccine-dna-microchip', 'hindi'],
  ['Polio drops cause infertility', 'polio-vaccine-infertility', 'english'],
  ['पोलियो की खुराक से बांझपन होता है', 'polio-vaccine-infertility', 'hindi'],
  ['Do antibiotics cure a cold', 'antibiotics-cold', 'english'],
  ['सर्दी में एंटीबायोटिक लेना जरूरी है', 'antibiotics-cold', 'hindi'],
  ['ORS for diarrhoea', 'ors-diarrhoea', 'english'],
  ['दस्त में ORS देने से क्या होता है', 'ors-diarrhoea', 'hindi'],
  ['Kadha cures COVID-19', 'kadha-covid', 'english'],
  ['काढ़ा पीने से कोरोना ठीक होता है', 'kadha-covid', 'hindi'],
  ['Kadha boosts immunity', 'kadha-covid', 'english'],
  ['Kadha with honey soothes sore throat', 'kadha-throat-soothe', 'english'],
  ['गले की खराश में काढ़ा आराम देता है', 'kadha-throat-soothe', 'hindi'],
  ['Garlic in ear cures ear pain', 'garlic-in-ear', 'english'],
  ['कान में लहसुन रखने से दर्द ठीक होता है', 'garlic-in-ear', 'hindi'],
  ['Toothpaste on burns', 'toothpaste-on-burn', 'english'],
  ['जले पर टूथपेस्ट लगाने से आराम मिलता है', 'toothpaste-on-burn', 'hindi'],
  ['Papaya in pregnancy causes miscarriage', 'papaya-pregnancy', 'english'],
  ['क्या प्रेग्नेंसी में पपीता खाना चाहिए', 'papaya-pregnancy', 'hindi'],
  ['Periods make women impure', 'period-impure', 'english'],
  ['मासिक धर्म में मंदिर जाना चाहिए या नहीं', 'period-impure', 'hindi'],
  ['Severe period pain is normal', 'severe-period-pain', 'english'],
  ['पीरियड में तेज़ दर्द होना सामान्य है', 'severe-period-pain', 'hindi'],
  ['People with mental illness are dangerous', 'mental-illness-dangerous', 'english'],
  ['मानसिक बीमारी वाले लोग खतरनाक होते हैं', 'mental-illness-dangerous', 'hindi'],
  ['Depression is just weakness', 'depression-weakness', 'english'],
  ['डिप्रेशन सिर्फ कमजोरी है', 'depression-weakness', 'hindi'],
  ['Smoking is safe', 'smoking-safe', 'english'],
  ['सिगरेट पीना सुरक्षित है', 'smoking-safe', 'hindi'],
  ['Is gutkha safe', 'chew-tobacco-harmless', 'english'],
  ['गुटखा खाना सुरक्षित है', 'chew-tobacco-harmless', 'hindi'],
  ['Vaping is safe', 'e-cigarette-safe', 'english'],
  ['ई-सिगरेट सुरक्षित है', 'e-cigarette-safe', 'hindi'],
  ['Mobile tower radiation causes cancer', 'mobile-tower-cancer', 'english'],
  ['मोबाइल टावर के रेडिएशन से कैंसर होता है', 'mobile-tower-cancer', 'hindi'],
  ['Mobile phone use causes brain cancer', 'mobile-phone-brain-cancer', 'english'],
  ['मोबाइल फोन से दिमाग का कैंसर होता है', 'mobile-phone-brain-cancer', 'hindi'],
  ['TB is hereditary', 'tb-hereditary', 'english'],
  ['टीबी माता-पिता से बच्चों में आती है', 'tb-hereditary', 'hindi'],
  ['Washing hands with soap prevents diarrhoea', 'handwashing-soap', 'english'],
  ['साबुन से हाथ धोने से दस्त कम होते हैं', 'handwashing-soap', 'hindi'],
  ['Condoms protect against HIV', 'condom-hiv', 'english'],
  ['कंडोम यौन संक्रमण से बचाता है', 'condom-hiv', 'hindi'],
  ['Papaya pregnancy me nuksan karta hai', 'papaya-pregnancy', 'roman'],
  ['Kadha peene se corona theek hota hai', 'kadha-covid', 'roman'],
  ['Mobile tower se cancer hota hai', 'mobile-tower-cancer', 'roman'],
  ['Gud diabetes me theek hai', 'jaggery-diabetes', 'roman'],
  ['Doodh machli se safed daag', 'milk-fish-vitiligo', 'roman'],
  ['Period me mandir nahi jana chahiye', 'period-impure', 'roman']
];

const TYPO_TESTS = [
  ['Haldii se cancer theek hota hai', 'turmeric-cancer'],
  ['Garlic cure high BP', 'garlic-bp'],
  ['Vaccines cause autisim', 'vaccine-autism']
];

const NO_MATCH_TESTS = [
  'Does eating mango at night cause acne?',
  'क्या आम खाने से मुँहासे होते हैं?',
  'My neighbour likes blue cars.',
  '   ...!!!   '
];

const NORMALISE_TESTS = [
  ['  HALDI, se... CANCER!!  ', 'haldi se cancer'],
  ['कमज़ोरी', 'कमजोरी'],
  ['हल्दी से कैंसर।', 'हल्दी से कैंसर']
];

let passed = 0;
let failed = 0;
const failures = [];
const lines = [];

function record(ok, label, detail) {
  if (ok) {
    passed += 1;
    lines.push('  PASS  ' + label);
  } else {
    failed += 1;
    lines.push('  FAIL  ' + label + (detail ? ' -- ' + detail : ''));
    failures.push(label + (detail ? ': ' + detail : ''));
  }
}

function nonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function hostAllowed(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' &&
      ALLOWED_SOURCE_HOSTS.some((host) => parsed.hostname === host || parsed.hostname.endsWith('.' + host));
  } catch (error) {
    return false;
  }
}

lines.push('SachBaat self-test');
lines.push('==================');

let claims = [];
try {
  claims = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
} catch (error) {
  console.error('Could not read data/evidence.json: ' + error.message);
  process.exit(1);
}

lines.push('');
lines.push('Data checks');
record(Array.isArray(claims), 'evidence.json is an array');
record(Array.isArray(claims) && claims.length >= 30, 'at least 30 claims', 'found ' + (Array.isArray(claims) ? claims.length : 0));

const ids = new Set();
let fieldsOk = true;
let keywordsOk = true;
let verdictsOk = true;
let englishOk = true;
let sourcesOk = true;
let hostOk = true;
const missingDetails = [];
const hostDetails = [];

for (const claim of Array.isArray(claims) ? claims : []) {
  for (const field of REQUIRED_FIELDS) {
    if (!(field in claim)) {
      fieldsOk = false;
      missingDetails.push((claim.id || '?') + ': missing ' + field);
    } else if (field === 'keywords_hi' || field === 'keywords_en') {
      if (!Array.isArray(claim[field]) || claim[field].length === 0 || claim[field].some((word) => !nonEmptyString(word))) {
        keywordsOk = false;
        missingDetails.push((claim.id || '?') + ': bad ' + field);
      }
    } else if (!nonEmptyString(claim[field])) {
      fieldsOk = false;
      missingDetails.push((claim.id || '?') + ': empty ' + field);
    }
  }
  if (nonEmptyString(claim.id)) {
    if (ids.has(claim.id)) {
      fieldsOk = false;
      missingDetails.push('duplicate id ' + claim.id);
    }
    ids.add(claim.id);
  }
  if (!ALLOWED_VERDICTS.includes(claim.verdict)) {
    verdictsOk = false;
    missingDetails.push((claim.id || '?') + ': bad verdict');
  }
  if (nonEmptyString(claim.explanation_en) && claim.explanation_en.length > 0) {
    // Keep the check explicit: explanation_en is required, but no fixed length.
  } else {
    englishOk = false;
  }
  if (typeof claim.source_url !== 'string' || !claim.source_url.startsWith('https://')) {
    sourcesOk = false;
  }
  if (!hostAllowed(claim.source_url)) {
    hostOk = false;
    hostDetails.push((claim.id || '?') + ': ' + claim.source_url);
  }
}

record(fieldsOk, 'all required fields are present and non-empty', missingDetails.join('; '));
record(keywordsOk, 'keywords_hi and keywords_en are non-empty arrays', missingDetails.join('; '));
record(verdictsOk, 'all verdicts are one of the five allowed values');
record(ids.size === (Array.isArray(claims) ? claims.length : 0), 'claim ids are unique');
record(sourcesOk, 'every source_url starts with https://');
record(hostOk, 'every source is WHO, ICMR, MoHFW, UNICEF or NHS', hostDetails.join('; '));

const hostSet = new Set();
for (const claim of Array.isArray(claims) ? claims : []) {
  try {
    hostSet.add(new URL(claim.source_url).hostname);
  } catch (error) { /* already checked */ }
}
const hasWHO = [...hostSet].some((h) => h.endsWith('who.int'));
const hasNHS = [...hostSet].some((h) => h.endsWith('nhs.uk'));
const hasICMR = [...hostSet].some((h) => h.endsWith('icmr.gov.in'));
const hasMoHFW = [...hostSet].some((h) => h.endsWith('mohfw.gov.in'));
const hasUNICEF = [...hostSet].some((h) => h.endsWith('unicef.org'));
record(hasWHO && hasNHS && hasICMR && hasMoHFW && hasUNICEF, 'uses all five source organisations', [...hostSet].join(', '));

const foundVerdicts = new Set((Array.isArray(claims) ? claims : []).map((claim) => claim.verdict));
const coversVerdicts = ALLOWED_VERDICTS.every((verdict) => foundVerdicts.has(verdict));
record(coversVerdicts, 'dataset covers all five verdict types', [...foundVerdicts].join(', '));

const missingTopics = REQUIRED_TOPIC_IDS.filter((id) => !ids.has(id));
record(missingTopics.length === 0, 'covers all required topic areas', missingTopics.join(', '));

lines.push('');
lines.push('Matcher checks');
const langCounts = { english: 0, roman: 0, hindi: 0 };
let matchPassed = 0;
for (const [query, expected, lang] of MATCH_TESTS) {
  const result = checker.checkClaim(query, claims);
  const got = result.matched && result.claim ? result.claim.id : '(no match)';
  if (got === expected) {
    matchPassed += 1;
    langCounts[lang] += 1;
  } else {
    failures.push('Query "' + query + '" -> expected ' + expected + ', got ' + got + ' (score ' + result.score + ')');
  }
}
record(matchPassed === MATCH_TESTS.length,
  'sample queries return the expected claim (' + matchPassed + '/' + MATCH_TESTS.length + ')',
  'English ' + langCounts.english + ', Roman Hindi ' + langCounts.roman + ', Hindi ' + langCounts.hindi);
record(langCounts.english >= 20 && langCounts.roman >= 10 && langCounts.hindi >= 20,
  'queries cover English, Roman Hindi and Hindi',
  JSON.stringify(langCounts));

lines.push('  Info  matched languages: English ' + langCounts.english + ', Roman Hindi ' + langCounts.roman + ', Hindi ' + langCounts.hindi + ' (out of ' + MATCH_TESTS.length + ' tests)');

let typoPassed = 0;
const typoFailures = [];
for (const [query, expected] of TYPO_TESTS) {
  const result = checker.checkClaim(query, claims);
  const got = result.matched && result.claim ? result.claim.id : '(no match)';
  if (got === expected) typoPassed += 1;
  else typoFailures.push(query + ' -> ' + got);
}
record(typoPassed === TYPO_TESTS.length, 'light typo tolerance (' + typoPassed + '/' + TYPO_TESTS.length + ')', typoFailures.join('; '));

let noMatchPassed = 0;
const noMatchFailures = [];
for (const query of NO_MATCH_TESTS) {
  const result = checker.checkClaim(query, claims);
  if (result.matched === false && result.claim === null) noMatchPassed += 1;
  else noMatchFailures.push('"' + query + '" matched ' + (result.claim ? result.claim.id : '?'));
}
record(noMatchPassed === NO_MATCH_TESTS.length, 'unmatched queries return the no-match path (' + noMatchPassed + '/' + NO_MATCH_TESTS.length + ')', noMatchFailures.join('; '));

let normalisePassed = 0;
const normaliseFailures = [];
for (const [input, expected] of NORMALISE_TESTS) {
  const got = checker.normalizeText(input);
  if (got === expected) normalisePassed += 1;
  else normaliseFailures.push('"' + input + '" -> "' + got + '", expected "' + expected + '"');
}
record(normalisePassed === NORMALISE_TESTS.length, 'text normalisation (' + normalisePassed + '/' + NORMALISE_TESTS.length + ')', normaliseFailures.join('; '));

lines.push('');
if (failed > 0) {
  lines.push('Failures');
  for (const failure of failures) lines.push('  - ' + failure);
  lines.push('');
}
lines.push('RESULT: ' + (failed === 0 ? 'PASS' : 'FAIL') + ' - ' + passed + '/' + (passed + failed) + ' checks passed');

console.log(lines.join('\n'));
if (failed > 0) {
  process.exitCode = 1;
}
