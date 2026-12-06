/* SuperCode IDE V5 Universal 32-Language Router (Full 61-Page Parity + RTL + CSL + Deep Links) */
(function () {
  'use strict';

  var COMMON_UI = (window.__SUPERCODE_I18N_DICT__ && window.__SUPERCODE_I18N_DICT__.COMMON_UI) || {};
  var SC_GAL_I18N = (window.__SUPERCODE_I18N_DICT__ && window.__SUPERCODE_I18N_DICT__.SC_GAL_I18N) || {};
  var LANG_BADGES = {"en":"EN","zh":"\u7b80\u4e2d","zh-tw":"\u7e41\u4e2d","es":"ES","pt":"PT","ja":"\u65e5\u672c\u8a9e","ko":"\ud55c\uad6d\uc5b4","de":"DE","fr":"FR","ru":"RU","hi":"HI","id":"ID","it":"IT","vi":"VI","th":"\u0e44\u0e17\u0e22","tr":"TR","ar":"AR","pl":"PL","nl":"NL","sv":"SV","nb":"NB","da":"DA","fi":"FI","cs":"CS","uk":"UK","ro":"RO","hu":"HU","el":"EL","he":"HE","ms":"MS","tl":"FIL","bn":"BN"};
  var PLAY_HL_MAP = {"en":"en-US","zh":"zh-CN","zh-tw":"zh-TW","es":"es-419","pt":"pt-BR","ja":"ja-JP","ko":"ko-KR","de":"de-DE","fr":"fr-FR","ru":"ru-RU","hi":"hi-IN","id":"id","it":"it-IT","vi":"vi","th":"th","tr":"tr-TR","ar":"ar","pl":"pl-PL","nl":"nl-NL","sv":"sv-SE","nb":"no-NO","da":"da-DK","fi":"fi-FI","cs":"cs-CZ","uk":"uk","ro":"ro","hu":"hu-HU","el":"el-GR","he":"iw-IL","ms":"ms","tl":"fil","bn":"bn-BD"};
  var RADIO_WEB_MAP = {"en":"https://hifiradio.app/","zh":"https://hifiradio.app/zh/","zh-tw":"https://hifiradio.app/zh-tw/","es":"https://hifiradio.app/es/","pt":"https://hifiradio.app/pt/","ja":"https://hifiradio.app/ja/","ko":"https://hifiradio.app/ko/","de":"https://hifiradio.app/de/","fr":"https://hifiradio.app/fr/","ru":"https://hifiradio.app/ru/","hi":"https://hifiradio.app/hi/","id":"https://hifiradio.app/id/","it":"https://hifiradio.app/it/","vi":"https://hifiradio.app/vi/","th":"https://hifiradio.app/th/","tr":"https://hifiradio.app/tr/","ar":"https://hifiradio.app/ar/","pl":"https://hifiradio.app/pl/","nl":"https://hifiradio.app/nl/","sv":"https://hifiradio.app/","nb":"https://hifiradio.app/","da":"https://hifiradio.app/","fi":"https://hifiradio.app/","cs":"https://hifiradio.app/","uk":"https://hifiradio.app/uk/","ro":"https://hifiradio.app/","hu":"https://hifiradio.app/","el":"https://hifiradio.app/","he":"https://hifiradio.app/","ms":"https://hifiradio.app/ms/","tl":"https://hifiradio.app/fil/","bn":"https://hifiradio.app/bn/"};
  var RTL_LANGS = { ar: true, he: true };
  var SUPPORTED_LANGS = ["en", "zh", "zh-tw", "es", "pt", "ja", "ko", "de", "fr", "ru", "hi", "id", "it", "vi", "th", "tr", "ar", "pl", "nl", "sv", "nb", "da", "fi", "cs", "uk", "ro", "hu", "el", "he", "ms", "tl", "bn"];
  var PAGE_KEY_MAP = {"index.html":"index","code-editor.html":"code_editor","large-file-editor.html":"large_file","python-ide.html":"python_ide","c-compiler.html":"c_compiler","cpp-ide.html":"cpp_ide","java-ide.html":"java_ide","javascript-ide.html":"js_ide","lua-ide.html":"lua_ide","shell-ide.html":"shell_ide","web-ide.html":"web_ide","sql-ide.html":"sql_ide","git-client.html":"git_client","sftp-client.html":"sftp_client","python-pip-manager.html":"py_pip_manager","python-offline-libraries.html":"py_libraries","python-data-science.html":"py_data_science","python-machine-learning.html":"py_machine_learning","python-web-scraping-automation.html":"py_automation","python-projects-workspace.html":"py_workspace","learn-python-android.html":"py_learn","c-pointers-memory-coursework.html":"c_pointers_lab","c-multifile-header-projects.html":"c_multifile","c-scanf-file-io-console.html":"c_scanf_io","c-posix-systems-programming.html":"c_posix_sys","c-algorithms-data-structures-android.html":"c_dsa_lab","cpp-competitive-programming-stl.html":"cpp_comp_stl","cpp-oop-smart-pointers-modern.html":"cpp_modern_20","cpp-multifile-hpp-builder.html":"cpp_multifile","learn-cpp-offline-android.html":"cpp_learn","cpp-debugging-cmake-git-workflow.html":"cpp_debug_git","java-17-records-oop-android.html":"jv_records_17","java-multiclass-packages-ide.html":"jv_multiclass","java-jdbc-sqlite-file-io.html":"jv_jdbc_sqlite","learn-java-dsa-android.html":"jv_learn_apcs","java-25-project-templates-android.html":"jv_templates_25","javascript-node-core-modules-offline.html":"js_node_core","javascript-es2024-async-console.html":"js_es2024_async","javascript-web-crypto-security.html":"js_crypto_sec","learn-javascript-dsa-android.html":"js_learn_dsa","javascript-json-regex-formatter-android.html":"js_json_regex","php-server-pdo-sqlite-android.html":"web_php_pdo","html-css-js-responsive-preview.html":"web_html_preview","mobile-web-devtools-wasm-studio.html":"web_devtools_wasm","fullstack-web-sftp-deploy-android.html":"web_sftp_deploy","web-canvas-media-export-pwa-android.html":"web_media_pwa","sqlite-db-viewer-editor-android.html":"sql_db_viewer","sql-window-functions-fts5-json.html":"sql_analytics","mysql-postgresql-syntax-android.html":"sql_mysql_compat","sql-python-php-java-lua-integration.html":"sql_polyglot_db","sql-crypto-regex-udf-scripts-android.html":"sql_udf_scripts","lua-game-scripting-metatables-oop.html":"lua_game_oop","lua-builtin-modules-cjson-sqlite.html":"lua_ext_mods","lua-54-bitwise-close-multifile.html":"lua_54_modern","learn-lua-offline-android.html":"lua_learn","lua-android-crypto-regex-http-automation.html":"lua_automation","run-sh-shell-scripts-android-noroot.html":"sh_noroot_runner","shell-awk-sed-grep-log-pipelines.html":"sh_awk_sed_grep","kotlin-coding-app-compiler-android.html":"sh_kotlin_ide","linux-devops-shell-sftp-git-android.html":"sh_devops_sftp","kotlin-coroutines-collections-dsa-android.html":"sh_kotlin_dsa"};
  var PRERENDER_URLS = ["./","code-editor.html","large-file-editor.html","python-ide.html","c-compiler.html","cpp-ide.html","java-ide.html","javascript-ide.html","lua-ide.html","shell-ide.html","web-ide.html","sql-ide.html","git-client.html","sftp-client.html"];
  var ENABLE_DEVICE_LANG_AUTO_DETECT = true;
  var STORAGE_KEY = 'supercode_user_lang_v4';
  var BASE_DOMAIN = 'https://supercodeide.app';
  var pendingLoads = {};

  window.__SUPERCODE_LANG_PACKS__ = window.__SUPERCODE_LANG_PACKS__ || {};

  function normalizeLangCode(raw) {
    if (!raw || typeof raw !== 'string') { return ''; }
    var lower = raw.toLowerCase().trim().replace(/_/g, '-');
    if (SUPPORTED_LANGS.indexOf(lower) !== -1) { return lower; }
    if (lower.indexOf('zh-tw') === 0 || lower.indexOf('zh-hk') === 0 || lower.indexOf('zh-mo') === 0 || lower.indexOf('zh-hant') === 0) { return 'zh-tw'; }
    if (lower.indexOf('zh') === 0) { return 'zh'; }
    if (lower.indexOf('iw') === 0 || lower.indexOf('he') === 0) { return 'he'; }
    if (lower.indexOf('no') === 0 || lower.indexOf('nb') === 0 || lower.indexOf('nn') === 0) { return 'nb'; }
    if (lower.indexOf('fil') === 0 || lower.indexOf('tl') === 0) { return 'tl'; }
    if (lower.indexOf('in') === 0 || lower.indexOf('id') === 0) { return 'id'; }
    var prefix = lower.split('-')[0];
    return SUPPORTED_LANGS.indexOf(prefix) !== -1 ? prefix : '';
  }

  function getCurrentPageInfo() {
    var bodyPage = document.body ? document.body.getAttribute('data-page') : '';
    var path = window.location.pathname || '/';
    var segs = path.split('/').filter(Boolean);
    var last = segs.length ? segs[segs.length - 1] : 'index.html';
    if (SUPPORTED_LANGS.indexOf(last) !== -1) {
      last = 'index.html';
    } else if (last.indexOf('.html') === -1) {
      last = last + '.html';
    }
    return {
      filename: last,
      pageKey: bodyPage || PAGE_KEY_MAP[last] || 'index'
    };
  }

  var NATIVE_LANG_NAMES = {
    en:'English', zh:'简体中文', 'zh-tw':'繁體中文', es:'Español', pt:'Português',
    ja:'日本語', ko:'한국어', de:'Deutsch', fr:'Français', ru:'Русский',
    hi:'हिन्दी', id:'Bahasa Indonesia', it:'Italiano', vi:'Tiếng Việt', th:'ไทย',
    tr:'Türkçe', ar:'العربية', pl:'Polski', nl:'Nederlands', sv:'Svenska',
    nb:'Norsk', da:'Dansk', fi:'Suomi', cs:'Čeština', uk:'Українська',
    ro:'Română', hu:'Magyar', el:'Ελληνικά', he:'עברית', ms:'Bahasa Melayu',
    tl:'Filipino', bn:'বাংলা'
  };

  function detectInitialLanguage() {
    var urlParams = new URLSearchParams(window.location.search);
    var fromUrl = normalizeLangCode(urlParams.get('lang'));
    if (fromUrl) {
      return fromUrl;
    }
    return normalizeLangCode(window.__SUPERCODE_STATIC_LANG__) || 'en';
  }

  function detectBrowserPreferredLang() {
    try {
      var saved = normalizeLangCode(window.localStorage.getItem(STORAGE_KEY));
      if (saved) { return saved; }
    } catch (e) {}
    if (ENABLE_DEVICE_LANG_AUTO_DETECT && window.navigator) {
      var navLangs = window.navigator.languages || [window.navigator.language || window.navigator.userLanguage];
      for (var i = 0; i < navLangs.length; i++) {
        var matched = normalizeLangCode(navLangs[i]);
        if (matched) { return matched; }
      }
    }
    return '';
  }

  function buildCanonicalUrl(filename, lang) {
    if (window.__SUPERCODE_STATIC_CANONICAL__ && (window.__SUPERCODE_STATIC_LANG__ || 'en') === lang) {
      return window.__SUPERCODE_STATIC_CANONICAL__;
    }
    var cleanFile = (!filename || filename === 'index.html') ? '' : filename;
    if (lang === 'en') {
      return cleanFile ? (BASE_DOMAIN + '/' + cleanFile) : (BASE_DOMAIN + '/');
    }
    return cleanFile ? (BASE_DOMAIN + '/' + lang + '/' + cleanFile) : (BASE_DOMAIN + '/' + lang + '/');
  }

  function syncInternalLinks(lang) {
    var validLang = normalizeLangCode(lang) || 'en';
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var rawHref = links[i].getAttribute('href');
      if (!rawHref || rawHref.indexOf('http') === 0 || rawHref.indexOf('intent:') === 0 || rawHref.indexOf('#') === 0 || rawHref.indexOf('mailto:') === 0) {
        continue;
      }
      var parts = rawHref.split('#');
      var basePart = parts[0].split('?')[0];
      var hashPart = parts[1] ? '#' + parts[1] : '';
      if (basePart.indexOf('.html') !== -1) {
        var currentStatic = window.__SUPERCODE_STATIC_LANG__ || 'en';
        var keepClean = (currentStatic === validLang);
        var nextHref = basePart + (keepClean ? '' : '?lang=' + validLang) + hashPart;
        links[i].setAttribute('href', nextHref);
      }
    }
  }

  function syncGalleryMedia(validLang) {
    var d = SC_GAL_I18N[validLang] || SC_GAL_I18N.en;
    var imgs = document.querySelectorAll('#scGpRail img[data-sc-file]');
    for (var i = 0; i < imgs.length; i++) {
      var fn = imgs[i].getAttribute('data-sc-file');
      var pfx = imgs[i].getAttribute('data-sc-prefix') || '';
      var ck = imgs[i].getAttribute('data-sc-cap-key');
      var nextSrc = pfx + 'assets/gallery/' + validLang + '/' + fn;
      if (imgs[i].getAttribute('src') !== nextSrc) { imgs[i].setAttribute('src', nextSrc); }
      if (ck && d[ck]) {
        imgs[i].setAttribute('alt', d[ck]);
        imgs[i].setAttribute('data-cap', d[ck]);
        if (imgs[i].parentElement) { imgs[i].parentElement.setAttribute('aria-label', d[ck]); }
      }
    }
  }

  var pendingDictLoads = null;
  function ensureSharedDicts(cb) {
    if (window.__SUPERCODE_I18N_DICT__ && window.__SUPERCODE_I18N_DICT__.COMMON_UI) {
      COMMON_UI = window.__SUPERCODE_I18N_DICT__.COMMON_UI;
      SC_GAL_I18N = window.__SUPERCODE_I18N_DICT__.SC_GAL_I18N;
      cb();
      return;
    }
    if (pendingDictLoads) { pendingDictLoads.push(cb); return; }
    pendingDictLoads = [cb];
    var s = document.createElement('script');
    var pfx = window.__SUPERCODE_STATIC_LANG__ ? '../assets/' : 'assets/';
    s.src = pfx + 'i18n-dict.js?v=15526';
    s.async = true;
    s.onload = s.onerror = function () {
      if (window.__SUPERCODE_I18N_DICT__) {
        COMMON_UI = window.__SUPERCODE_I18N_DICT__.COMMON_UI || COMMON_UI;
        SC_GAL_I18N = window.__SUPERCODE_I18N_DICT__.SC_GAL_I18N || SC_GAL_I18N;
      }
      var list = pendingDictLoads || [];
      pendingDictLoads = null;
      for (var i = 0; i < list.length; i++) { list[i](); }
    };
    document.head.appendChild(s);
  }

  function loadLocalePack(lang, callback) {
    if (window.__SUPERCODE_LANG_PACKS__[lang]) {
      callback(window.__SUPERCODE_LANG_PACKS__[lang]);
      return;
    }
    if (pendingLoads[lang]) {
      pendingLoads[lang].push(callback);
      return;
    }
    pendingLoads[lang] = [callback];
    var s = document.createElement('script');
    var prefix = window.__SUPERCODE_STATIC_LANG__ ? '../i18n/' : 'i18n/';
    s.src = prefix + lang + '.js';
    s.async = true;
    s.onload = function () {
      var pack = window.__SUPERCODE_LANG_PACKS__[lang] || {};
      var cbs = pendingLoads[lang] || [];
      delete pendingLoads[lang];
      for (var i = 0; i < cbs.length; i++) { cbs[i](pack); }
    };
    s.onerror = function () {
      var cbs = pendingLoads[lang] || [];
      delete pendingLoads[lang];
      for (var i = 0; i < cbs.length; i++) { cbs[i]({}); }
    };
    document.head.appendChild(s);
  }

  function renderDomWithPack(info, validLang, langPack) {
    var pageDict = (langPack && langPack[info.pageKey]) || {};
    var commonDict = COMMON_UI[validLang] || COMMON_UI.en;

    document.documentElement.lang = commonDict.htmlLang || validLang;
    document.documentElement.dir = RTL_LANGS[validLang] ? 'rtl' : 'ltr';
    var canonicalUrl = buildCanonicalUrl(info.filename, validLang);

    if (pageDict.metaTitle) {
      document.title = pageDict.metaTitle;
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) { ogTitle.setAttribute('content', pageDict.metaTitle); }
    }
    if (pageDict.metaDesc) {
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) { metaDesc.setAttribute('content', pageDict.metaDesc); }
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) { ogDesc.setAttribute('content', pageDict.metaDesc); }
    }

    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) { ogUrl.setAttribute('content', canonicalUrl); }
    var canLink = document.querySelector('link[rel="canonical"]');
    if (canLink) { canLink.setAttribute('href', canonicalUrl); }

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var val = (pageDict[key] !== undefined ? pageDict[key] : undefined)
        || (commonDict[key] !== undefined ? commonDict[key] : undefined)
        || (COMMON_UI.en && COMMON_UI.en[key]);
      if (val) { nodes[i].innerHTML = val; }
    }

    var trigSpan = document.getElementById('langTriggerText');
    if (trigSpan) {
      trigSpan.textContent = LANG_BADGES[validLang] || validLang.toUpperCase();
    }

    var langOptions = document.querySelectorAll('.lang-option');
    for (var b = 0; b < langOptions.length; b++) {
      langOptions[b].classList.toggle('active', langOptions[b].getAttribute('data-code') === validLang);
    }

    syncInternalLinks(validLang);
    syncGalleryMedia(validLang);
    var toggleAll = document.getElementById('drawerToggleAll');
    if (toggleAll && commonDict.sitemap_expand_all && commonDict.sitemap_collapse_all) {
      toggleAll.setAttribute('data-expand-label', commonDict.sitemap_expand_all);
      toggleAll.setAttribute('data-collapse-label', commonDict.sitemap_collapse_all);
      var sp = toggleAll.querySelector('span');
      if (sp) { sp.textContent = toggleAll.getAttribute('data-expanded') === 'true' ? commonDict.sitemap_collapse_all : commonDict.sitemap_expand_all; }
    }
    var rLinks = document.querySelectorAll('a[data-radio-promo="true"]');
    var rHl = PLAY_HL_MAP[validLang] || 'en-US';
    for (var r = 0; r < rLinks.length; r++) {
      var rh = rLinks[r].getAttribute('href') || '';
      if (rh.indexOf('hl=') !== -1) { rLinks[r].setAttribute('href', rh.replace(/hl=[^&]+/, 'hl=' + rHl)); }
    }
    var rwLinks = document.querySelectorAll('a[data-radio-web="true"]');
    var rwHref = RADIO_WEB_MAP[validLang] || 'https://hifiradio.app/';
    for (var w = 0; w < rwLinks.length; w++) {
      rwLinks[w].setAttribute('href', rwHref);
      if (commonDict.radio_official_site) {
        rwLinks[w].setAttribute('title', commonDict.radio_official_site);
      }
    }

    if (window.history && window.history.replaceState && !window.__SUPERCODE_STATIC_LANG__) {
      var newUrl = window.location.pathname + (validLang === 'en' ? '' : '?lang=' + validLang) + window.location.hash;
      window.history.replaceState({ lang: validLang }, '', newUrl);
    }
  }

  function buildStaticTargetPath(info, validLang) {
    var inSubdir = Boolean(window.__SUPERCODE_STATIC_LANG__);
    var cleanTargetFile = (info.filename === 'index.html') ? '' : info.filename;
    var hashPart = window.location.hash || '';
    if (validLang === 'en') {
      return (inSubdir ? ('../' + cleanTargetFile) : (cleanTargetFile || './')) + hashPart;
    }
    return (inSubdir ? ('../' + validLang + '/' + cleanTargetFile) : (validLang + '/' + cleanTargetFile)) + hashPart;
  }

  function navigateToStaticLang(info, validLang, useReplace) {
    var inSubdir = Boolean(window.__SUPERCODE_STATIC_LANG__);
    if (validLang !== 'en' && inSubdir && window.__SUPERCODE_STATIC_LANG__ === validLang && !window.location.search) {
      return false;
    }
    var targetUrl = buildStaticTargetPath(info, validLang);
    if (useReplace && window.location.replace) {
      window.location.replace(targetUrl);
    } else {
      window.location.href = targetUrl;
    }
    return true;
  }

  // Zero-cloaking smart root language entry (identical code for all clients & crawlers — ZERO UA sniffing!):
  // - Only activates on bare English root '/' when user has NOT explicitly pinned 'en' in localStorage.
  // - Googlebot US (navigator.language='en-US') & English browsers stay on '/' with 0 redirect.
  // - Non-English browsers (e.g. zh-CN, ja, ko, es, ru) opening bare '/' seamlessly enter '/zh/', '/ja/', etc.
  // - Never redirects away from any localized '/<lang>/' subdirectory (100% safe for cross-locale crawling).
  function trySmartRootLocaleEntry() {
    if (window.location.protocol.indexOf('http') !== 0) { return false; }
    if (window.__SUPERCODE_STATIC_LANG__) { return false; }
    var path = window.location.pathname || '/';
    if (path !== '/' && path !== '/index.html') { return false; }
    var params = new URLSearchParams(window.location.search);
    if (params.has('lang')) { return false; }
    var saved = '';
    try { saved = normalizeLangCode(window.localStorage.getItem(STORAGE_KEY)); } catch (e) {}
    if (saved === 'en') { return false; }
    var targetLang = saved || detectBrowserPreferredLang();
    if (targetLang && targetLang !== 'en') {
      return navigateToStaticLang({ filename: 'index.html', pageKey: 'index' }, targetLang, true);
    }
    return false;
  }

  // Google Search Central compliant non-intrusive language suggestion pill for cross-locale visits
  // Waits until user scrolls past initial first-fold hero so it never obscures the video card at y=0
  function maybeShowLanguageSuggestion() {
    if (window.location.protocol.indexOf('http') !== 0) { return; }
    try {
      if (window.sessionStorage && window.sessionStorage.getItem('sc_lang_suggest_dismissed') === '1') { return; }
    } catch (e) {}
    var currentStatic = normalizeLangCode(window.__SUPERCODE_STATIC_LANG__) || 'en';
    var pref = detectBrowserPreferredLang();
    if (!pref || pref === currentStatic) { return; }
    var targetName = NATIVE_LANG_NAMES[pref];
    if (!targetName) { return; }
    var shown = false;
    function showPill() {
      if (shown) { return; }
      shown = true;
      window.removeEventListener('scroll', onScroll);
      var info = getCurrentPageInfo();
      var targetHref = buildStaticTargetPath(info, pref);
      var pill = document.createElement('aside');
      pill.className = 'sc-lang-suggest';
      pill.setAttribute('aria-label', 'Language suggestion');
      var label = document.createElement('span');
      label.textContent = targetName;
      var go = document.createElement('a');
      go.className = 'sc-lang-suggest__go';
      go.href = targetHref;
      go.textContent = (pref === 'zh') ? '切换中文 →' : ((pref === 'zh-tw') ? '切換繁中 →' : ('Switch →'));
      go.addEventListener('click', function () {
        try { window.localStorage.setItem(STORAGE_KEY, pref); } catch (e) {}
      });
      var closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'sc-lang-suggest__close';
      closeBtn.setAttribute('aria-label', 'Dismiss');
      closeBtn.textContent = '×';
      closeBtn.addEventListener('click', function () {
        pill.remove();
        try {
          if (window.sessionStorage) { window.sessionStorage.setItem('sc_lang_suggest_dismissed', '1'); }
          window.localStorage.setItem(STORAGE_KEY, currentStatic);
        } catch (e) {}
      });
      pill.appendChild(label);
      pill.appendChild(go);
      pill.appendChild(closeBtn);
      document.body.appendChild(pill);
    }
    function onScroll() {
      if ((window.scrollY || window.pageYOffset || 0) > 140) { showPill(); }
    }
    if ((window.scrollY || window.pageYOffset || 0) > 140) {
      showPill();
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
    }
  }

  function applyUniversalLanguage(lang, isManual) {
    var info = getCurrentPageInfo();
    var validLang = normalizeLangCode(lang) || 'en';
    var currentStatic = normalizeLangCode(window.__SUPERCODE_STATIC_LANG__) || 'en';

    var hasLangQuery = (new URLSearchParams(window.location.search)).has('lang');
    if (isManual || hasLangQuery) {
      try { window.localStorage.setItem(STORAGE_KEY, validLang); } catch (e) {}
    }

    // Only navigate when explicitly requested (manual click or explicit legacy ?lang=xx query param)
    if (window.location.protocol.indexOf('http') === 0 && (isManual || hasLangQuery)) {
      if (currentStatic !== validLang || window.location.search) {
        if (navigateToStaticLang(info, validLang, !isManual)) { return; }
      }
    }

    if (!isManual && currentStatic === validLang && !window.location.search) {
      syncInternalLinks(validLang);
      return;
    }

    ensureSharedDicts(function () {
      renderDomWithPack(info, validLang, window.__SUPERCODE_LANG_PACKS__[validLang] || null);
      loadLocalePack(validLang, function (pack) {
        renderDomWithPack(info, validLang, pack);
      });
    });
  }

  function bindAndroidTutorialDeepLinks(validLang) {
    var hl = PLAY_HL_MAP[validLang] || 'en-US';
    var playFallback = 'https://play.google.com/store/apps/details?id=com.phoenixglobal.supercodeeditor&hl=' + hl + '&referrer=utm_source%3Dofficial_web%26utm_medium%3Dtutorial_deeplink';
    var intentUrl = 'intent://supercodeide.app/tutorial?ref=official_web#Intent;scheme=https;package=com.phoenixglobal.supercodeeditor;S.browser_fallback_url=' + encodeURIComponent(playFallback) + ';end';
    var ua = (window.navigator && window.navigator.userAgent) ? window.navigator.userAgent : '';
    var isAndroid = /Android/i.test(ua);
    var tutLinks = document.querySelectorAll('[data-supercode-tutorial]');
    for (var i = 0; i < tutLinks.length; i++) {
      if (isAndroid) {
        tutLinks[i].setAttribute('href', intentUrl);
        tutLinks[i].removeAttribute('target');
      } else {
        tutLinks[i].setAttribute('href', playFallback);
        tutLinks[i].setAttribute('target', '_blank');
        tutLinks[i].setAttribute('rel', 'noopener');
      }
    }
  }

  function hydrateLivePlayStats() {
    if (!window.fetch || window.location.protocol.indexOf('http') !== 0) { return; }
    var statsUrl = window.__SUPERCODE_STATIC_LANG__ ? '../play-stats.json' : 'play-stats.json';
    window.fetch(statsUrl, { cache: 'no-cache' }).then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (data) {
      if (!data) { return; }
      if (data.ratingDisplay) {
        var rNodes = document.querySelectorAll('[data-play-rating]');
        for (var i = 0; i < rNodes.length; i++) { rNodes[i].textContent = data.ratingDisplay; }
      }
      if (data.baseSizeMb) {
        var sNodes = document.querySelectorAll('[data-play-size]');
        for (var j = 0; j < sNodes.length; j++) { sNodes[j].textContent = data.baseSizeMb; }
      }
    }).catch(function () {});
  }

  function injectSeo20Booster() {
    if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
      var specScript = document.createElement('script');
      specScript.type = 'speculationrules';
      specScript.textContent = JSON.stringify({
        prerender: [{ source: 'list', urls: PRERENDER_URLS, eagerness: 'moderate' }]
      });
      document.head.appendChild(specScript);
    }
  }

  function initSitemapAccordion() {
    var drawer = document.getElementById('siteDrawer');
    if (!drawer) { return; }
    var toggleAllBtn = document.getElementById('drawerToggleAll');

    function syncToggleAllState() {
      if (!toggleAllBtn) { return; }
      var nodes = drawer.querySelectorAll('.drawer-node[data-hub]');
      var openCount = 0;
      for (var i = 0; i < nodes.length; i++) {
        if (nodes[i].classList.contains('is-open')) { openCount++; }
      }
      var allOpen = (nodes.length > 0 && openCount === nodes.length);
      toggleAllBtn.setAttribute('data-expanded', allOpen ? 'true' : 'false');
      var span = toggleAllBtn.querySelector('span');
      var expandTxt = toggleAllBtn.getAttribute('data-expand-label') || 'Expand All';
      var collapseTxt = toggleAllBtn.getAttribute('data-collapse-label') || 'Collapse All';
      if (span) { span.textContent = allOpen ? collapseTxt : expandTxt; }
      var svg = toggleAllBtn.querySelector('svg');
      if (svg) {
        svg.innerHTML = allOpen
          ? '<path d="M3.5 8h9" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>'
          : '<path d="M3.5 8h9M8 3.5v9" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>';
      }
    }

    function setNodeOpen(node, open) {
      if (!node) { return; }
      node.classList.toggle('is-open', open);
      var btn = node.querySelector('.drawer-expand-btn');
      var sub = node.querySelector('.drawer-sub');
      if (btn) { btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
      if (sub) {
        if (open) { sub.removeAttribute('hidden'); }
        else { sub.setAttribute('hidden', ''); }
      }
    }

    drawer.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.drawer-expand-btn') : null;
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        var node = btn.closest('.drawer-node');
        if (node) {
          setNodeOpen(node, !node.classList.contains('is-open'));
          syncToggleAllState();
        }
        return;
      }
      var allBtn = e.target && e.target.closest ? e.target.closest('#drawerToggleAll') : null;
      if (allBtn) {
        e.preventDefault();
        e.stopPropagation();
        var expandNext = allBtn.getAttribute('data-expanded') !== 'true';
        var nodes = drawer.querySelectorAll('.drawer-node[data-hub]');
        for (var i = 0; i < nodes.length; i++) { setNodeOpen(nodes[i], expandNext); }
        syncToggleAllState();
      }
    });
    syncToggleAllState();
  }

  function syncDaylightTheme() {
    try {
      var h = new Date().getHours();
      document.documentElement.classList.toggle('sc-daylight', h >= 9 && h < 18);
    } catch (e) {}
  }

  function bootRouter() {
    syncDaylightTheme();
    window.setInterval(syncDaylightTheme, 60000);
    // Wave-15 Google Search Essentials compliance: NEVER auto-redirect root '/' by browser language;
    // keep root '/' 100% stable for all users & crawlers and rely on non-intrusive maybeShowLanguageSuggestion().
    var initialLang = detectInitialLanguage();
    injectSeo20Booster();
    bindAndroidTutorialDeepLinks(initialLang);
    hydrateLivePlayStats();
    initSitemapAccordion();
    var modal = document.getElementById('langModal');
    window.openLangModal = function () {
      if (modal) { modal.classList.add('show'); }
      if (window.__supercodeSyncMobileBar) { window.__supercodeSyncMobileBar(); }
    };
    window.closeLangModal = function () {
      if (modal) { modal.classList.remove('show'); }
      if (window.__supercodeSyncMobileBar) { window.__supercodeSyncMobileBar(); }
    };
    if (modal) {
      modal.addEventListener('click', function (e) { if (e.target === modal) { window.closeLangModal(); } });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('show')) { window.closeLangModal(); }
    });
    window.setLanguage = function (lang) {
      window.closeLangModal();
      applyUniversalLanguage(lang, true);
    };
    applyUniversalLanguage(initialLang, false);
    maybeShowLanguageSuggestion();
  }

  window.SuperCodeI18nRouter = {
    COMMON_UI: COMMON_UI,
    SUPPORTED_LANGS: SUPPORTED_LANGS,
    normalizeLangCode: normalizeLangCode,
    detectInitialLanguage: detectInitialLanguage,
    syncInternalLinks: syncInternalLinks,
    bindAndroidTutorialDeepLinks: bindAndroidTutorialDeepLinks,
    getCurrentPageInfo: getCurrentPageInfo,
    buildCanonicalUrl: buildCanonicalUrl,
    applyUniversalLanguage: applyUniversalLanguage
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootRouter);
  } else {
    bootRouter();
  }
})(); /* End SuperCode V4 Universal 32-Language Router */
