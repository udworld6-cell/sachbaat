(function () {
  'use strict';

  var STORAGE_KEY = 'sachbaat-settings-v1';

  var CATEGORY_ORDER = [
    'Food & Nutrition',
    'Everyday Health',
    'Vaccines & Medicines',
    'First Aid & Home Remedies',
    "Women's Health",
    'Mental Health',
    'Tobacco & Smoking',
    'Tech & Environment',
    'Infections & Prevention'
  ];

  var CATEGORY_HI = {
    'Food & Nutrition': 'खानपान',
    'Everyday Health': 'रोज़मर्रा की सेहत',
    'Vaccines & Medicines': 'टीके और दवाएं',
    'First Aid & Home Remedies': 'प्राथमिक उपचार और घरेलू नुस्खे',
    "Women's Health": 'महिला स्वास्थ्य',
    'Mental Health': 'मानसिक स्वास्थ्य',
    'Tobacco & Smoking': 'तंबाकू और धूम्रपान',
    'Tech & Environment': 'तकनीक और पर्यावरण',
    'Infections & Prevention': 'संक्रमण और बचाव'
  };

  var EXAMPLES = [
    { id: 'turmeric-cancer', en: 'Haldi se cancer theek hota hai', hi: 'हल्दी से कैंसर ठीक होता है' },
    { id: 'garlic-bp', en: 'Garlic cures high BP', hi: 'लहसुन खाने से हाई बीपी ठीक होता है' },
    { id: 'night-water-harmful', en: 'Raat me pani mat piyo', hi: 'रात में पानी मत पियो' },
    { id: 'sugar-feeds-cancer', en: 'Sugar feeds cancer', hi: 'चीनी से कैंसर बढ़ता है' },
    { id: 'papaya-pregnancy', en: 'Papaya in pregnancy causes miscarriage', hi: 'गर्भावस्था में पपीता खाने से गर्भपात होता है' },
    { id: 'vaccine-autism', en: 'Vaccine causes autism', hi: 'वैक्सीन से ऑटिज़्म होता है' },
    { id: 'mobile-tower-cancer', en: 'Mobile tower radiation causes cancer', hi: 'मोबाइल टावर के रेडिएशन से कैंसर होता है' },
    { id: 'toothpaste-on-burn', en: 'Toothpaste on burns', hi: 'जले पर टूथपेस्ट लगाने से आराम मिलता है' }
  ];

  var I18N = {
    en: {
      doc_title: 'SachBaat – Health Claim Checker',
      skip_link: 'Skip to main content',
      brand_sub: 'Health claims, checked.',
      language_label: 'Language',
      theme_light: 'Light',
      theme_dark: 'Dark',
      theme_to_light: 'Switch to light mode',
      theme_to_dark: 'Switch to dark mode',
      display_label: 'Display',
      text_size_label: 'Text size',
      text_normal: 'Normal text',
      text_large: 'Large text',
      text_xlarge: 'Extra large text',
      contrast_label: 'High contrast',
      hero_eyebrow: 'Offline health claim checker',
      hero_title: 'Check a health claim before you believe or forward it.',
      hero_lead: 'Type or paste a claim from WhatsApp or social media. SachBaat finds it in its local evidence base and explains what the science says.',
      trust_label: 'App features',
      trust_offline: 'Works offline after first load',
      trust_lang: 'Hindi + English',
      trust_privacy: 'No tracking',
      tabs_label: 'Sections',
      tab_check: 'Check a claim',
      tab_myths: 'Myth Busters',
      check_label: 'Type or paste a health claim',
      check_placeholder: 'Example: Raat me pani mat piyo',
      check_hint: 'You can write in Hindi, Hinglish or English.',
      check_button: 'Check this claim',
      examples_title: 'Try an example',
      result_region_label: 'Result',
      welcome_title: 'Your answer will appear here.',
      welcome_body: 'Type a claim above or tap an example. You will see a clear verdict, a simple explanation and a real source.',
      myth_title: 'Myth Busters',
      myth_lead: 'Browse every claim in the evidence base. Search or filter by category.',
      myth_search_label: 'Search claims',
      myth_search_placeholder: 'Search: haldi, BP, neend, vaccine...',
      filter_label: 'Category',
      filter_all: 'All categories',
      clear_filters: 'Clear filters',
      loading_claims: 'Loading claims…',
      myth_count: 'Showing {shown} of {total} claims',
      myth_empty_title: 'No claims match your search.',
      myth_empty_body: 'Try a different word or clear the filters.',
      footer_built: 'Built for HackTheCure 2026 by Udipta Patgiri',
      footer_privacy: 'No accounts. No tracking. Your settings stay on this device.',
      footer_disclaimer: 'This app gives general health information. It is not a substitute for advice from a doctor or health worker.',
      result_you_asked: 'You asked:',
      source_label: 'Source:',
      opens_new_tab: 'opens in a new tab',
      read_aloud: 'Read aloud',
      stop_reading: 'Stop reading',
      share_button: 'Share',
      share_title: 'SachBaat result',
      copied: 'Copied',
      copy_failed: 'Could not copy',
      shared_ok: 'Shared.',
      share_copied_announce: 'Result text copied to the clipboard.',
      share_failed_announce: 'Could not share or copy the text.',
      read_started_announce: 'Reading the result aloud.',
      read_stopped_announce: 'Stopped reading.',
      speak_unsupported: 'Read aloud is not supported in this browser.',
      share_footer: 'Checked with SachBaat – offline health claim checker.',
      verdict_prefix: 'Verdict:',
      no_match_badge: 'No match',
      no_match_title: 'No match in our evidence base yet.',
      no_match_body: 'We could not find this claim in our local list of {count} claims. That does not mean it is true or false. Use the checklist below and ask a health worker before you act on it.',
      checklist_title: 'How to judge a health claim',
      checklist: [
        'Who says it? Look for a named doctor, hospital, WHO, ICMR, MoHFW, UNICEF or NHS.',
        'Is there a date and a real study? Old messages often repeat old rumours.',
        'Does it promise a miracle cure or say "doctors hide this"? Be careful.',
        'Does it try to sell a product or ask you to forward it to many people?',
        'Check with a doctor or health worker before you change any medicine or treatment.'
      ],
      tip_label: 'Tip:',
      no_match_tip: 'Try fewer words, or the main ingredient or disease. For example: "haldi cancer" or "BP salt".',
      load_error_title: 'The evidence base could not load.',
      load_error_body: 'Reload the page. If you are offline, open the app once while online so it can save the data.',
      result_disclaimer: 'This app gives general health information. It is not a substitute for advice from a doctor or health worker.',
      loading_status: 'Loading the evidence base…',
      ready_status: 'Evidence base ready. You can check a claim now.'
    },
    hi: {
      doc_title: 'सचबात – सेहत के दावे की जांच',
      skip_link: 'मुख्य सामग्री पर जाएं',
      brand_sub: 'सेहत के दावे, सच्चाई के साथ।',
      language_label: 'भाषा',
      theme_light: 'लाइट',
      theme_dark: 'डार्क',
      theme_to_light: 'लाइट मोड चालू करें',
      theme_to_dark: 'डार्क मोड चालू करें',
      display_label: 'दिखावट',
      text_size_label: 'अक्षरों का आकार',
      text_normal: 'सामान्य अक्षर',
      text_large: 'बड़े अक्षर',
      text_xlarge: 'बहुत बड़े अक्षर',
      contrast_label: 'हाई कॉन्ट्रास्ट',
      hero_eyebrow: 'ऑफलाइन सेहत दावा जांच',
      hero_title: 'किसी सेहत के दावे पर भरोसा या फॉरवर्ड करने से पहले उसे जांचें।',
      hero_lead: 'व्हाट्सएप या सोशल मीडिया पर देखा कोई दावा लिखें या पेस्ट करें। सचबात उसे अपने लोकल प्रमाण-आधार में ढूंढकर बताता है कि विज्ञान क्या कहता है।',
      trust_label: 'ऐप की खूबियां',
      trust_offline: 'पहली बार खुलने के बाद ऑफलाइन चलता है',
      trust_lang: 'हिंदी + English',
      trust_privacy: 'कोई ट्रैकिंग नहीं',
      tabs_label: 'भाग',
      tab_check: 'दावा जांचें',
      tab_myths: 'भ्रम की पड़ताल',
      check_label: 'सेहत का दावा लिखें या पेस्ट करें',
      check_placeholder: 'उदाहरण: रात में पानी मत पियो',
      check_hint: 'आप हिंदी, हिंग्लिश या English में लिख सकते हैं।',
      check_button: 'इस दावे को जांचें',
      examples_title: 'कोई उदाहरण आज़माएं',
      result_region_label: 'जवाब',
      welcome_title: 'आपका जवाब यहां दिखेगा।',
      welcome_body: 'ऊपर दावा लिखें या किसी उदाहरण पर टैप करें। आपको साफ़ फ़ैसला, आसान भाषा में वजह और भरोसेमंद स्रोत दिखेगा।',
      myth_title: 'भ्रम की पड़ताल',
      myth_lead: 'प्रमाण-आधार के सभी दावे देखें। खोजें या श्रेणी से छानें।',
      myth_search_label: 'दावे खोजें',
      myth_search_placeholder: 'खोजें: हल्दी, बीपी, नींद, वैक्सीन...',
      filter_label: 'श्रेणी',
      filter_all: 'सभी श्रेणियां',
      clear_filters: 'फ़िल्टर हटाएं',
      loading_claims: 'दावे लोड हो रहे हैं…',
      myth_count: '{total} में से {shown} दावे दिख रहे हैं',
      myth_empty_title: 'आपकी खोज से कोई दावा नहीं मिला।',
      myth_empty_body: 'कोई दूसरा शब्द आज़माएं या फ़िल्टर हटाएं।',
      footer_built: 'HackTheCure 2026 के लिए बनाया गया · Udipta Patgiri',
      footer_privacy: 'कोई अकाउंट नहीं। कोई ट्रैकिंग नहीं। आपकी सेटिंग्स इसी डिवाइस पर रहती हैं।',
      footer_disclaimer: 'यह ऐप आम सेहत जानकारी देता है। यह डॉक्टर या स्वास्थ्य कार्यकर्ता की सलाह का विकल्प नहीं है।',
      result_you_asked: 'आपने पूछा:',
      source_label: 'स्रोत:',
      opens_new_tab: 'नए टैब में खुलता है',
      read_aloud: 'सुनें',
      stop_reading: 'सुनना रोकें',
      share_button: 'शेयर करें',
      share_title: 'सचबात का नतीजा',
      copied: 'कॉपी हो गया',
      copy_failed: 'कॉपी नहीं हो सका',
      shared_ok: 'शेयर हो गया।',
      share_copied_announce: 'जवाब का टेक्स्ट कॉपी हो गया।',
      share_failed_announce: 'टेक्स्ट शेयर या कॉपी नहीं हो सका।',
      read_started_announce: 'जवाब पढ़कर सुनाया जा रहा है।',
      read_stopped_announce: 'पढ़ना रुक गया।',
      speak_unsupported: 'इस ब्राउज़र में पढ़कर सुनाने की सुविधा नहीं है।',
      share_footer: 'सचबात से जांचा गया – ऑफलाइन सेहत दावा जांच ऐप।',
      verdict_prefix: 'फ़ैसला:',
      no_match_badge: 'कोई मेल नहीं',
      no_match_title: 'हमारे प्रमाण-आधार में अभी इसका मेल नहीं मिला।',
      no_match_body: 'हमें यह दावा अपने {count} लोकल दावों में नहीं मिला। इसका मतलब यह नहीं कि यह सही है या गलत। नीचे दी सूची से परखें और कोई कदम उठाने से पहले स्वास्थ्य कार्यकर्ता से पूछें।',
      checklist_title: 'सेहत के दावे को कैसे परखें',
      checklist: [
        'कौन कह रहा है? किसी नाम वाले डॉक्टर, अस्पताल, WHO, ICMR, MoHFW, UNICEF या NHS का ज़िक्र देखें।',
        'तारीख और असली शोध है क्या? पुराने संदेश अक्सर पुरानी अफ़वाहें दोहराते हैं।',
        'क्या कोई चमत्कारी इलाज या "डॉक्टर छिपाते हैं" जैसी बात है? सावधान रहें।',
        'क्या कोई प्रोडक्ट बेचा जा रहा है या कई लोगों को फॉरवर्ड करने को कहा गया है?',
        'कोई दवा या इलाज बदलने से पहले डॉक्टर या स्वास्थ्य कार्यकर्ता से सलाह लें।'
      ],
      tip_label: 'सुझाव:',
      no_match_tip: 'कम शब्द लिखें, या मुख्य चीज़ या बीमारी का नाम लिखें। जैसे: "हल्दी कैंसर" या "नमक बीपी"।',
      load_error_title: 'प्रमाण-आधार लोड नहीं हो सका।',
      load_error_body: 'पेज फिर से खोलें। अगर आप ऑफलाइन हैं, तो ऐप को एक बार इंटरनेट पर खोलें ताकि वह डेटा सेव कर सके।',
      result_disclaimer: 'यह ऐप आम सेहत जानकारी देता है। यह डॉक्टर या स्वास्थ्य कार्यकर्ता की सलाह का विकल्प नहीं है।',
      loading_status: 'प्रमाण-आधार लोड हो रहा है…',
      ready_status: 'प्रमाण-आधार तैयार है। अब आप दावा जांच सकते हैं।'
    }
  };

  var ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="m7.8 12.4 2.8 2.8 5.6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    mostly: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" stroke-dasharray="2.8 2.8" stroke-linecap="round"/><path d="m7.8 12.4 2.8 2.8 5.6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.6 21 19.5H3L12 3.6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.2v4.6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="16.7" r="1.15" fill="currentColor"/></svg>',
    falseX: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="m8.6 8.6 6.8 6.8M15.4 8.6l-6.8 6.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    uncertain: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M9.4 9.2a2.8 2.8 0 1 1 4.4 2.2c-1 .75-1.75 1.3-1.75 2.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.15" fill="currentColor"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none"><path d="M20.3 14.1A8.6 8.6 0 0 1 9.9 3.7a8.6 8.6 0 1 0 10.4 10.4Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/><path d="M12 2.8v2.1M12 19.1v2.1M2.8 12h2.1M19.1 12h2.1M5.5 5.5l1.5 1.5M17 17l1.5 1.5M18.5 5.5 17 7M7 17l-1.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 15V4m0 0L8.2 7.8M12 4l3.8 3.8M5 13.5V18a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 10v4h3.2L11 17.5v-11L6.7 10H3.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M14.5 9.3a3.8 3.8 0 0 1 0 5.4M17 6.8a7.4 7.4 0 0 1 0 10.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.8" fill="currentColor"/></svg>',
    checkMark: '<svg class="check-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="m8 12.3 2.6 2.6 5.4-5.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true"><path d="M12 3.5 4.5 6.7v5.4c0 4.2 3 7.2 7.5 8.4 4.5-1.2 7.5-4.2 7.5-8.4V6.7L12 3.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m8.6 11.9 2.3 2.3 4.4-4.6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  var state = {
    lang: 'en',
    theme: 'light',
    textSize: 'normal',
    contrast: false,
    claims: [],
    loaded: false,
    loadError: false,
    activeTab: 'check',
    lastQuery: '',
    lastOutcome: null,
    mythSearch: '',
    category: '',
    speaking: false,
    shareResetTimer: null
  };

  var el = {};
  var speechUtterance = null;

  function t(key) {
    var dict = I18N[state.lang] || I18N.en;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    return I18N.en[key] !== undefined ? I18N.en[key] : key;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function categoryLabel(category) {
    if (state.lang === 'hi' && CATEGORY_HI[category]) return CATEGORY_HI[category];
    return category;
  }

  function verdictSlug(verdict) {
    if (verdict === 'True') return 'true';
    if (verdict === 'Mostly true') return 'mostly-true';
    if (verdict === 'Misleading') return 'misleading';
    if (verdict === 'False') return 'false';
    return 'uncertain';
  }

  function verdictIconKey(verdict) {
    if (verdict === 'True') return 'check';
    if (verdict === 'Mostly true') return 'mostly';
    if (verdict === 'Misleading') return 'warning';
    if (verdict === 'False') return 'falseX';
    return 'uncertain';
  }

  function iconSvg(key) {
    return '<span class="verdict-icon" aria-hidden="true">' + (ICONS[key] || ICONS.uncertain) + '</span>';
  }

  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (error) {
      return false;
    }
  }

  function announce(message) {
    if (!el.liveRegion || !message) return;
    el.liveRegion.textContent = '';
    window.setTimeout(function () {
      if (el.liveRegion) el.liveRegion.textContent = message;
    }, 40);
  }

  function clearShareTimer() {
    if (state.shareResetTimer) {
      window.clearTimeout(state.shareResetTimer);
      state.shareResetTimer = null;
    }
  }

  function readSettings() {
    var saved = {};
    try {
      saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}') || {};
    } catch (error) {
      saved = {};
    }
    var prefersHindi = false;
    var prefersDark = false;
    try {
      prefersHindi = String(navigator.language || '').toLowerCase().indexOf('hi') === 0;
      prefersDark = Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (error) { /* use defaults */ }
    state.lang = (saved.lang === 'hi' || saved.lang === 'en') ? saved.lang : (prefersHindi ? 'hi' : 'en');
    state.theme = (saved.theme === 'dark' || saved.theme === 'light') ? saved.theme : (prefersDark ? 'dark' : 'light');
    state.textSize = (saved.textSize === 'normal' || saved.textSize === 'large' || saved.textSize === 'xlarge') ? saved.textSize : 'normal';
    state.contrast = saved.contrast === true;
  }

  function saveSettings() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        theme: state.theme,
        textSize: state.textSize,
        contrast: state.contrast
      }));
    } catch (error) { /* storage can be blocked; the app still works */ }
  }

  function applyVisualSettings() {
    var root = document.documentElement;
    root.setAttribute('data-theme', state.theme);
    root.setAttribute('data-textsize', state.textSize);
    root.setAttribute('data-contrast', state.contrast ? 'high' : 'normal');

    document.querySelectorAll('.size-btn').forEach(function (btn) {
      var on = btn.getAttribute('data-size') === state.textSize;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (el.contrastToggle) el.contrastToggle.setAttribute('aria-pressed', state.contrast ? 'true' : 'false');

    var isDark = state.theme === 'dark';
    if (el.themeIcon) el.themeIcon.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    if (el.themeLabel) el.themeLabel.textContent = isDark ? t('theme_light') : t('theme_dark');
    if (el.themeToggle) el.themeToggle.setAttribute('aria-label', isDark ? t('theme_to_light') : t('theme_to_dark'));
  }

  function applyStaticTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      node.textContent = t(node.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (node) {
      node.setAttribute('placeholder', t(node.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (node) {
      node.setAttribute('aria-label', t(node.getAttribute('data-i18n-aria-label')));
    });
  }

  function renderExamples() {
    if (!el.exampleChips) return;
    var langKey = state.lang === 'hi' ? 'hi' : 'en';
    el.exampleChips.innerHTML = '';
    EXAMPLES.forEach(function (item) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.textContent = item[langKey];
      button.disabled = !state.loaded;
      button.setAttribute('data-example-id', item.id);
      button.addEventListener('click', function () {
        if (!state.loaded) return;
        if (el.claimInput) el.claimInput.value = item[langKey];
        handleCheck(item[langKey]);
      });
      el.exampleChips.appendChild(button);
    });
  }

  function welcomeMarkup() {
    return '<article class="result-card welcome-card">' +
      '<div class="welcome-icon" aria-hidden="true">' + ICONS.shield + '</div>' +
      '<div><h2>' + escapeHtml(t('welcome_title')) + '</h2><p>' + escapeHtml(t('welcome_body')) + '</p></div>' +
      '</article>';
  }

  function noMatchMarkup(query) {
    var checklist = t('checklist') || [];
    var items = checklist.map(function (item) {
      return '<li>' + ICONS.checkMark + '<span>' + escapeHtml(item) + '</span></li>';
    }).join('');
    var body = String(t('no_match_body')).replace('{count}', String(state.claims.length));
    return '<article class="result-card" data-verdict="no-match" role="group" aria-labelledby="no-match-title">' +
      '<div class="result-top"><span class="verdict-badge" data-verdict="no-match">' + iconSvg('uncertain') + '<span>' + escapeHtml(t('no_match_badge')) + '</span></span></div>' +
      '<p class="result-query"><span class="meta-label">' + escapeHtml(t('result_you_asked')) + '</span>' + escapeHtml(query) + '</p>' +
      '<h2 id="no-match-title" class="no-match-title" tabindex="-1">' + escapeHtml(t('no_match_title')) + '</h2>' +
      '<p class="result-explanation">' + escapeHtml(body) + '</p>' +
      '<h3 class="checklist-title">' + escapeHtml(t('checklist_title')) + '</h3>' +
      '<ul class="checklist">' + items + '</ul>' +
      '<p class="no-match-tip"><strong>' + escapeHtml(t('tip_label')) + '</strong> ' + escapeHtml(t('no_match_tip')) + '</p>' +
      '<p class="result-disclaimer">' + escapeHtml(t('result_disclaimer')) + '</p>' +
      '</article>';
  }

  function matchMarkup(outcome) {
    var claim = outcome.result.claim;
    var isHi = state.lang === 'hi';
    var claimText = isHi ? claim.claim_hi : claim.claim_en;
    var verdictText = isHi ? claim.verdict_hi : claim.verdict;
    var explanation = isHi ? claim.explanation_hi : claim.explanation_en;
    var slug = verdictSlug(claim.verdict);
    var sourceName = claim.source_name;
    var sourceUrl = claim.source_url;
    return '<article class="result-card" data-verdict="' + slug + '" aria-labelledby="result-title">' +
      '<div class="result-top">' +
        '<span class="verdict-badge" data-verdict="' + slug + '">' + iconSvg(verdictIconKey(claim.verdict)) + '<span>' + escapeHtml(verdictText) + '</span></span>' +
        '<span class="category-tag">' + escapeHtml(categoryLabel(claim.category)) + '</span>' +
      '</div>' +
      '<p class="result-query"><span class="meta-label">' + escapeHtml(t('result_you_asked')) + '</span>' + escapeHtml(state.lastQuery) + '</p>' +
      '<h2 id="result-title" class="result-claim" tabindex="-1">' + escapeHtml(claimText) + '</h2>' +
      '<p class="result-explanation">' + escapeHtml(explanation) + '</p>' +
      '<p class="result-source"><span class="meta-label">' + escapeHtml(t('source_label')) + '</span>' +
        '<a href="' + escapeHtml(sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(sourceName) + '<span aria-hidden="true"> ↗</span><span class="sr-only"> (' + escapeHtml(t('opens_new_tab')) + ')</span></a>' +
      '</p>' +
      '<div class="result-actions">' +
        '<button type="button" class="secondary-button" data-action="share">' + ICONS.share + '<span class="btn-label">' + escapeHtml(t('share_button')) + '</span></button>' +
        '<button type="button" class="secondary-button" data-action="speak" aria-pressed="false">' + ICONS.speaker + '<span class="btn-label">' + escapeHtml(t('read_aloud')) + '</span></button>' +
      '</div>' +
      '<p class="result-disclaimer">' + escapeHtml(t('result_disclaimer')) + '</p>' +
      '</article>';
  }

  function renderLoadError() {
    if (!el.resultRegion) return;
    el.resultRegion.innerHTML = '<article class="result-card error-card" data-verdict="false" role="alert">' +
      '<div class="result-top"><span class="verdict-badge" data-verdict="false">' + iconSvg('falseX') + '<span>' + escapeHtml(t('load_error_title')) + '</span></span></div>' +
      '<p class="result-explanation">' + escapeHtml(t('load_error_body')) + '</p>' +
      '</article>';
  }

  function revealResult(selector) {
    if (!el.resultRegion) return;
    try {
      el.resultRegion.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    } catch (error) {
      el.resultRegion.scrollIntoView();
    }
    var target = selector ? el.resultRegion.querySelector(selector) : null;
    if (target) {
      try { target.focus({ preventScroll: true }); } catch (error) { target.focus(); }
    }
  }

  function renderResult(shouldScroll) {
    if (!el.resultRegion) return;
    if (state.loadError) {
      renderLoadError();
      return;
    }
    if (!state.lastOutcome) {
      el.resultRegion.innerHTML = welcomeMarkup();
      return;
    }
    if (state.lastOutcome.type === 'no-match') {
      el.resultRegion.innerHTML = noMatchMarkup(state.lastQuery);
      if (shouldScroll) revealResult('#no-match-title');
      return;
    }
    el.resultRegion.innerHTML = matchMarkup(state.lastOutcome);
    if (shouldScroll) revealResult('#result-title');
  }

  function handleCheck(rawQuery) {
    if (!state.loaded || !window.SachBaatChecker) {
      announce(t(state.loadError ? 'load_error_title' : 'loading_status'));
      return;
    }
    var query = String(rawQuery == null ? '' : rawQuery).trim();
    if (!query) {
      if (el.claimInput) el.claimInput.focus();
      return;
    }
    clearShareTimer();
    stopSpeaking(false);
    state.lastQuery = query;
    var result = window.SachBaatChecker.checkClaim(query, state.claims);
    state.lastOutcome = result.matched ? { type: 'match', result: result } : { type: 'no-match', result: result };
    if (state.activeTab !== 'check') activateTab('check', false);
    renderResult(true);
  }

  function getCategories() {
    var counts = Object.create(null);
    var present = [];
    state.claims.forEach(function (claim) {
      if (!counts[claim.category]) {
        counts[claim.category] = 0;
        present.push(claim.category);
      }
      counts[claim.category] += 1;
    });
    present.sort(function (a, b) {
      var ia = CATEGORY_ORDER.indexOf(a);
      var ib = CATEGORY_ORDER.indexOf(b);
      if (ia === -1) ia = 999;
      if (ib === -1) ib = 999;
      return ia - ib;
    });
    return present.map(function (category) {
      return { category: category, count: counts[category] };
    });
  }

  function renderCategoryOptions() {
    if (!el.categoryFilter) return;
    var categories = getCategories();
    if (state.category && !categories.some(function (item) { return item.category === state.category; })) {
      state.category = '';
    }
    var html = '<option value="">' + escapeHtml(t('filter_all')) + (state.claims.length ? ' (' + state.claims.length + ')' : '') + '</option>';
    categories.forEach(function (item) {
      html += '<option value="' + escapeHtml(item.category) + '">' + escapeHtml(categoryLabel(item.category)) + ' (' + item.count + ')</option>';
    });
    el.categoryFilter.innerHTML = html;
    el.categoryFilter.value = state.category;
    el.categoryFilter.disabled = !state.loaded;
  }

  function normalizeForSearch(text) {
    if (window.SachBaatChecker && typeof window.SachBaatChecker.normalizeText === 'function') {
      return window.SachBaatChecker.normalizeText(text);
    }
    return String(text == null ? '' : text).toLowerCase();
  }

  function getFilteredClaims() {
    var tokens = normalizeForSearch(state.mythSearch).split(' ').filter(Boolean);
    var category = state.category;
    return state.claims.filter(function (claim) {
      if (category && claim.category !== category) return false;
      if (!tokens.length) return true;
      var haystack = normalizeForSearch([
        claim.claim_en,
        claim.claim_hi,
        claim.verdict,
        claim.verdict_hi,
        claim.category,
        categoryLabel(claim.category),
        claim.source_name,
        (claim.keywords_en || []).join(' '),
        (claim.keywords_hi || []).join(' '),
        claim.explanation_en,
        claim.explanation_hi
      ].join(' '));
      return tokens.every(function (token) { return haystack.indexOf(token) !== -1; });
    });
  }

  function renderMythItem(claim) {
    var isHi = state.lang === 'hi';
    var claimText = isHi ? claim.claim_hi : claim.claim_en;
    var verdictText = isHi ? claim.verdict_hi : claim.verdict;
    var explanation = isHi ? claim.explanation_hi : claim.explanation_en;
    var slug = verdictSlug(claim.verdict);
    return '<details class="myth-item" data-claim-id="' + escapeHtml(claim.id) + '">' +
      '<summary class="myth-summary">' +
        '<span class="verdict-dot" data-verdict="' + slug + '" aria-hidden="true"></span>' +
        '<span class="myth-claim">' + escapeHtml(claimText) + '</span>' +
        '<span class="myth-verdict" data-verdict="' + slug + '">' + escapeHtml(verdictText) + '</span>' +
        '<span class="chevron" aria-hidden="true">▾</span>' +
      '</summary>' +
      '<div class="myth-body">' +
        '<p>' + escapeHtml(explanation) + '</p>' +
        '<p class="result-source"><span class="meta-label">' + escapeHtml(t('source_label')) + '</span>' +
          '<a href="' + escapeHtml(claim.source_url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(claim.source_name) + '<span aria-hidden="true"> ↗</span><span class="sr-only"> (' + escapeHtml(t('opens_new_tab')) + ')</span></a>' +
        '</p>' +
      '</div>' +
      '</details>';
  }

  function renderMyths() {
    if (!el.mythList || !el.mythCount) return;
    if (state.loadError) {
      el.mythCount.textContent = '';
      if (el.clearFilters) el.clearFilters.hidden = true;
      el.mythList.innerHTML = '<div class="empty-state"><h3>' + escapeHtml(t('load_error_title')) + '</h3><p>' + escapeHtml(t('load_error_body')) + '</p></div>';
      return;
    }
    if (!state.loaded) {
      el.mythCount.textContent = '';
      if (el.clearFilters) el.clearFilters.hidden = true;
      el.mythList.innerHTML = '<p class="empty-state">' + escapeHtml(t('loading_claims')) + '</p>';
      return;
    }
    var filtered = getFilteredClaims();
    el.mythCount.textContent = String(t('myth_count')).replace('{shown}', String(filtered.length)).replace('{total}', String(state.claims.length));
    var hasFilters = Boolean(state.mythSearch.trim() || state.category);
    if (el.clearFilters) el.clearFilters.hidden = !hasFilters;
    if (!filtered.length) {
      el.mythList.innerHTML = '<div class="empty-state"><h3>' + escapeHtml(t('myth_empty_title')) + '</h3><p>' + escapeHtml(t('myth_empty_body')) + '</p></div>';
      return;
    }
    var groups = getCategories().map(function (entry) {
      return {
        category: entry.category,
        items: filtered.filter(function (claim) { return claim.category === entry.category; })
      };
    }).filter(function (group) { return group.items.length > 0; });
    el.mythList.innerHTML = groups.map(function (group, index) {
      var headingId = 'myth-group-' + index;
      return '<section class="myth-group" aria-labelledby="' + headingId + '">' +
        '<h3 id="' + headingId + '" class="myth-group-title">' + escapeHtml(categoryLabel(group.category)) + ' <span class="group-count">' + group.items.length + '</span></h3>' +
        '<div class="myth-group-list">' + group.items.map(renderMythItem).join('') + '</div>' +
        '</section>';
    }).join('');
  }

  function canSpeak() {
    return typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.SpeechSynthesisUtterance === 'function';
  }

  function pickVoice(langCode) {
    if (!canSpeak()) return null;
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (error) { voices = []; }
    if (!voices.length) return null;
    var wanted = langCode === 'hi' ? 'hi-in' : 'en-in';
    var normalized = voices.map(function (voice) {
      return { voice: voice, lang: String(voice.lang || '').toLowerCase().replace('_', '-') };
    });
    var exact = normalized.find(function (item) { return item.lang === wanted; });
    if (exact) return exact.voice;
    var any = normalized.find(function (item) { return item.lang.split('-')[0] === langCode; });
    return any ? any.voice : null;
  }

  function setSpeakingUI(on) {
    state.speaking = Boolean(on);
    if (!el.resultRegion) return;
    var button = el.resultRegion.querySelector('button[data-action="speak"]');
    if (!button) return;
    button.classList.toggle('is-active', Boolean(on));
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
    var label = button.querySelector('.btn-label');
    if (label) label.textContent = on ? t('stop_reading') : t('read_aloud');
    var svg = button.querySelector('svg');
    if (svg) svg.outerHTML = on ? ICONS.stop : ICONS.speaker;
  }

  function stopSpeaking(announceStopped) {
    if (speechUtterance || (canSpeak() && (window.speechSynthesis.speaking || window.speechSynthesis.pending))) {
      speechUtterance = null;
      try { window.speechSynthesis.cancel(); } catch (error) { /* nothing else to stop */ }
    }
    setSpeakingUI(false);
    if (announceStopped) announce(t('read_stopped_announce'));
  }

  function buildSpeechText() {
    if (!state.lastOutcome || state.lastOutcome.type !== 'match') return '';
    var claim = state.lastOutcome.result.claim;
    if (state.lang === 'hi') {
      var clean = function (text) { return String(text || '').replace(/[\s।.!?]+$/, ''); };
      return clean(claim.claim_hi) + '। ' + t('verdict_prefix') + ' ' + claim.verdict_hi + '। ' + claim.explanation_hi;
    }
    return claim.claim_en + ' ' + t('verdict_prefix') + ' ' + claim.verdict + '. ' + claim.explanation_en;
  }

  function toggleSpeech() {
    if (!canSpeak()) {
      announce(t('speak_unsupported'));
      return;
    }
    if (state.speaking) {
      stopSpeaking(true);
      return;
    }
    var text = buildSpeechText();
    if (!text) return;
    var synth = window.speechSynthesis;
    var langCode = state.lang === 'hi' ? 'hi' : 'en';
    var utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = state.lang === 'hi' ? 'hi-IN' : 'en-IN';
    var voice = pickVoice(langCode);
    if (voice) utterance.voice = voice;
    utterance.rate = 0.95;
    utterance.pitch = 1;
    speechUtterance = utterance;
    utterance.onstart = function () {
      if (speechUtterance === utterance) setSpeakingUI(true);
    };
    utterance.onend = function () {
      if (speechUtterance === utterance) {
        speechUtterance = null;
        setSpeakingUI(false);
      }
    };
    utterance.onerror = function () {
      if (speechUtterance === utterance) {
        speechUtterance = null;
        setSpeakingUI(false);
      }
    };
    try {
      synth.cancel();
      synth.speak(utterance);
      setSpeakingUI(true);
      announce(t('read_started_announce'));
    } catch (error) {
      speechUtterance = null;
      setSpeakingUI(false);
      announce(t('speak_unsupported'));
    }
  }

  function buildShareData() {
    if (!state.lastOutcome || state.lastOutcome.type !== 'match') return null;
    var claim = state.lastOutcome.result.claim;
    var isHi = state.lang === 'hi';
    var claimText = isHi ? claim.claim_hi : claim.claim_en;
    var verdictText = isHi ? claim.verdict_hi : claim.verdict;
    var explanation = isHi ? claim.explanation_hi : claim.explanation_en;
    var lines = [
      claimText,
      t('verdict_prefix') + ' ' + verdictText,
      explanation,
      t('source_label') + ' ' + claim.source_name + ' – ' + claim.source_url,
      '',
      t('share_footer')
    ];
    var pageUrl = '';
    try {
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        pageUrl = window.location.href.split('#')[0];
      }
    } catch (error) { pageUrl = ''; }
    var text = lines.join('\n');
    return {
      title: t('share_title'),
      text: text,
      clipboardText: text + (pageUrl ? '\n' + pageUrl : ''),
      url: pageUrl
    };
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '0';
      area.style.left = '-9999px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      try {
        area.focus();
        area.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(area);
        if (ok) resolve(); else reject(new Error('Copy command failed'));
      } catch (error) {
        document.body.removeChild(area);
        reject(error);
      }
    });
  }

  function setShareFeedback(button, status) {
    if (!button) return;
    var label = button.querySelector('.btn-label');
    if (label) label.textContent = status === 'copied' ? t('copied') : t('copy_failed');
    button.classList.toggle('is-success', status === 'copied');
    clearShareTimer();
    state.shareResetTimer = window.setTimeout(function () {
      state.shareResetTimer = null;
      if (!button || !document.body.contains(button)) return;
      button.classList.remove('is-success');
      var currentLabel = button.querySelector('.btn-label');
      if (currentLabel) currentLabel.textContent = t('share_button');
    }, 2600);
  }

  function shareResult(button) {
    var share = buildShareData();
    if (!share) return;
    if (typeof navigator.share === 'function') {
      var payload = { title: share.title, text: share.text };
      if (share.url) payload.url = share.url;
      navigator.share(payload).then(function () {
        announce(t('shared_ok'));
      }).catch(function (error) {
        if (error && error.name === 'AbortError') return;
        copyToClipboard(share.clipboardText).then(function () {
          setShareFeedback(button, 'copied');
          announce(t('share_copied_announce'));
        }).catch(function () {
          setShareFeedback(button, 'failed');
          announce(t('share_failed_announce'));
        });
      });
      return;
    }
    copyToClipboard(share.clipboardText).then(function () {
      setShareFeedback(button, 'copied');
      announce(t('share_copied_announce'));
    }).catch(function () {
      setShareFeedback(button, 'failed');
      announce(t('share_failed_announce'));
    });
  }

  function setLanguage(lang, persist) {
    state.lang = lang === 'hi' ? 'hi' : 'en';
    document.documentElement.lang = state.lang;
    document.title = t('doc_title');
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    applyStaticTranslations();
    applyVisualSettings();
    if (state.speaking || speechUtterance) stopSpeaking(false);
    clearShareTimer();
    renderExamples();
    renderCategoryOptions();
    renderMyths();
    renderResult(false);
    if (persist !== false) saveSettings();
  }

  function activateTab(name, moveFocus) {
    state.activeTab = name === 'myths' ? 'myths' : 'check';
    document.querySelectorAll('[role="tab"]').forEach(function (tab) {
      var selected = tab.getAttribute('data-tab') === state.activeTab;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
      var panel = document.getElementById('panel-' + tab.getAttribute('data-tab'));
      if (panel) panel.hidden = !selected;
    });
    if (moveFocus) {
      var activeTab = document.querySelector('[role="tab"][data-tab="' + state.activeTab + '"]');
      if (activeTab) activeTab.focus();
    }
    if (state.activeTab === 'myths') renderMyths();
  }

  function loadEvidence() {
    if (typeof fetch !== 'function') {
      state.loadError = true;
      state.loaded = false;
      renderCategoryOptions();
      renderMyths();
      renderLoadError();
      return;
    }
    fetch('./data/evidence.json').then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    }).then(function (data) {
      if (!Array.isArray(data) || data.length === 0) throw new Error('Evidence data is empty or invalid.');
      state.claims = data;
      state.loaded = true;
      state.loadError = false;
      if (el.checkButton) el.checkButton.disabled = false;
      if (el.mythSearch) el.mythSearch.disabled = false;
      if (el.categoryFilter) el.categoryFilter.disabled = false;
      renderExamples();
      renderCategoryOptions();
      renderMyths();
      renderResult(false);
      announce(t('ready_status'));
    }).catch(function (error) {
      state.claims = [];
      state.loaded = false;
      state.loadError = true;
      if (el.checkButton) el.checkButton.disabled = true;
      if (el.mythSearch) el.mythSearch.disabled = true;
      if (el.categoryFilter) el.categoryFilter.disabled = true;
      renderExamples();
      renderCategoryOptions();
      renderMyths();
      renderLoadError();
      if (window.console && console.error) console.error('SachBaat: could not load evidence.json', error);
    });
  }

  function cacheElements() {
    el.themeToggle = document.getElementById('theme-toggle');
    el.themeIcon = document.getElementById('theme-icon');
    el.themeLabel = document.getElementById('theme-label');
    el.contrastToggle = document.getElementById('contrast-toggle');
    el.checkForm = document.getElementById('check-form');
    el.claimInput = document.getElementById('claim-input');
    el.checkButton = document.getElementById('check-button');
    el.exampleChips = document.getElementById('example-chips');
    el.resultRegion = document.getElementById('result-region');
    el.mythSearch = document.getElementById('myth-search');
    el.categoryFilter = document.getElementById('category-filter');
    el.clearFilters = document.getElementById('clear-filters');
    el.mythCount = document.getElementById('myth-count');
    el.mythList = document.getElementById('myth-list');
    el.liveRegion = document.getElementById('live-region');
    if (el.mythSearch) el.mythSearch.disabled = true;
    if (el.categoryFilter) el.categoryFilter.disabled = true;
  }

  function bindEvents() {
    if (el.checkForm) {
      el.checkForm.addEventListener('submit', function (event) {
        event.preventDefault();
        handleCheck(el.claimInput ? el.claimInput.value : '');
      });
    }
    if (el.claimInput) {
      el.claimInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
          event.preventDefault();
          handleCheck(el.claimInput.value);
        }
      });
    }
    if (el.resultRegion) {
      el.resultRegion.addEventListener('click', function (event) {
        var target = event.target;
        var button = target && target.closest ? target.closest('button[data-action]') : null;
        if (!button || !el.resultRegion.contains(button)) return;
        var action = button.getAttribute('data-action');
        if (action === 'share') shareResult(button);
        else if (action === 'speak') toggleSpeech();
      });
    }
    if (el.themeToggle) {
      el.themeToggle.addEventListener('click', function () {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyVisualSettings();
        saveSettings();
      });
    }
    if (el.contrastToggle) {
      el.contrastToggle.addEventListener('click', function () {
        state.contrast = !state.contrast;
        applyVisualSettings();
        saveSettings();
      });
    }
    document.querySelectorAll('.size-btn').forEach(function (button) {
      button.addEventListener('click', function () {
        var size = button.getAttribute('data-size');
        if (state.textSize === size) return;
        state.textSize = size;
        applyVisualSettings();
        saveSettings();
      });
    });
    document.querySelectorAll('.lang-btn').forEach(function (button) {
      button.addEventListener('click', function () {
        var lang = button.getAttribute('data-lang');
        if (state.lang === lang) return;
        setLanguage(lang, true);
      });
    });

    var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab.getAttribute('data-tab'), false);
      });
      tab.addEventListener('keydown', function (event) {
        var nextIndex = index;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;
        else return;
        event.preventDefault();
        activateTab(tabs[nextIndex].getAttribute('data-tab'), true);
      });
    });

    if (el.mythSearch) {
      el.mythSearch.addEventListener('input', function () {
        state.mythSearch = el.mythSearch.value;
        renderMyths();
      });
    }
    if (el.categoryFilter) {
      el.categoryFilter.addEventListener('change', function () {
        state.category = el.categoryFilter.value;
        renderMyths();
      });
    }
    if (el.clearFilters) {
      el.clearFilters.addEventListener('click', function () {
        state.mythSearch = '';
        state.category = '';
        if (el.mythSearch) {
          el.mythSearch.value = '';
          el.mythSearch.focus();
        }
        renderCategoryOptions();
        renderMyths();
      });
    }
    window.addEventListener('pagehide', function () { stopSpeaking(false); });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    function registerNow() {
      navigator.serviceWorker.register('./sw.js').catch(function (error) {
        if (window.console && console.warn) console.warn('SachBaat: offline cache was not registered.', error);
      });
    }
    if (document.readyState === 'complete') registerNow();
    else window.addEventListener('load', registerNow);
  }

  function init() {
    cacheElements();
    readSettings();
    bindEvents();
    setLanguage(state.lang, false);
    loadEvidence();
    registerServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
