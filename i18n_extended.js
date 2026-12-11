/* SuperCode IDE V5 Universal 32-Language Router (Full 61-Page Parity + RTL + CSL + Deep Links) */
(function () {
  'use strict';

  var COMMON_UI = (window.__SUPERCODE_I18N_DICT__ && window.__SUPERCODE_I18N_DICT__.COMMON_UI) || {};
  var SC_GAL_I18N = (window.__SUPERCODE_I18N_DICT__ && window.__SUPERCODE_I18N_DICT__.SC_GAL_I18N) || {};
  var LANG_BADGES = {"en":"EN","zh":"\u7b80\u4e2d","zh-tw":"\u7e41\u4e2d","es":"ES","pt":"PT","ja":"\u65e5\u672c\u8a9e","ko":"\ud55c\uad6d\uc5b4","de":"DE","fr":"FR","ru":"RU","hi":"HI","id":"ID","it":"IT","vi":"VI","th":"\u0e44\u0e17\u0e22","tr":"TR","ar":"AR","pl":"PL","nl":"NL","sv":"SV","nb":"NB","da":"DA","fi":"FI","cs":"CS","uk":"UK","ro":"RO","hu":"HU","el":"EL","he":"HE","ms":"MS","tl":"FIL","bn":"BN"};
  var PLAY_HL_MAP = {"en":"en","zh":"zh_CN","zh-tw":"zh_TW","es":"es_419","pt":"pt_BR","ja":"ja","ko":"ko","de":"de","fr":"fr","ru":"ru","hi":"hi","id":"id","it":"it","vi":"vi","th":"th","tr":"tr","ar":"ar","pl":"pl","nl":"nl","sv":"sv","nb":"no","da":"da","fi":"fi","cs":"cs","uk":"uk","ro":"ro","hu":"hu","el":"el","he":"he","ms":"ms","tl":"fil","bn":"bn"};
  var RTL_LANGS = { ar: true, he: true };
  var SUPPORTED_LANGS = ["en", "zh", "zh-tw", "es", "pt", "ja", "ko", "de", "fr", "ru", "hi", "id", "it", "vi", "th", "tr", "ar", "pl", "nl", "sv", "nb", "da", "fi", "cs", "uk", "ro", "hu", "el", "he", "ms", "tl", "bn"];
  var PAGE_KEY_MAP = {"index.html":"index","code-editor.html":"code_editor","large-file-editor.html":"large_file","python-ide.html":"python_ide","c-compiler.html":"c_compiler","cpp-ide.html":"cpp_ide","java-ide.html":"java_ide","javascript-ide.html":"js_ide","lua-ide.html":"lua_ide","shell-ide.html":"shell_ide","web-ide.html":"web_ide","sql-ide.html":"sql_ide","git-client.html":"git_client","sftp-client.html":"sftp_client","python-pip-manager.html":"py_pip_manager","python-offline-libraries.html":"py_libraries","python-data-science.html":"py_data_science","python-machine-learning.html":"py_machine_learning","python-web-scraping-automation.html":"py_automation","python-projects-workspace.html":"py_workspace","learn-python-android.html":"py_learn","c-pointers-memory-coursework.html":"c_pointers_lab","c-multifile-header-projects.html":"c_multifile","c-scanf-file-io-console.html":"c_scanf_io","c-posix-systems-programming.html":"c_posix_sys","c-algorithms-data-structures-android.html":"c_dsa_lab","cpp-competitive-programming-stl.html":"cpp_comp_stl","cpp-oop-smart-pointers-modern.html":"cpp_modern_20","cpp-multifile-hpp-builder.html":"cpp_multifile","learn-cpp-offline-android.html":"cpp_learn","cpp-debugging-cmake-git-workflow.html":"cpp_debug_git","java-17-records-oop-android.html":"jv_records_17","java-multiclass-packages-ide.html":"jv_multiclass","java-jdbc-sqlite-file-io.html":"jv_jdbc_sqlite","learn-java-dsa-android.html":"jv_learn_apcs","java-25-project-templates-android.html":"jv_templates_25","javascript-node-core-modules-offline.html":"js_node_core","javascript-es2024-async-console.html":"js_es2024_async","javascript-web-crypto-security.html":"js_crypto_sec","learn-javascript-dsa-android.html":"js_learn_dsa","javascript-json-regex-formatter-android.html":"js_json_regex","php-server-pdo-sqlite-android.html":"web_php_pdo","html-css-js-responsive-preview.html":"web_html_preview","mobile-web-devtools-wasm-studio.html":"web_devtools_wasm","fullstack-web-sftp-deploy-android.html":"web_sftp_deploy","web-canvas-media-export-pwa-android.html":"web_media_pwa","sqlite-db-viewer-editor-android.html":"sql_db_viewer","sql-window-functions-fts5-json.html":"sql_analytics","mysql-postgresql-syntax-android.html":"sql_mysql_compat","sql-python-php-java-lua-integration.html":"sql_polyglot_db","sql-crypto-regex-udf-scripts-android.html":"sql_udf_scripts","lua-game-scripting-metatables-oop.html":"lua_game_oop","lua-builtin-modules-cjson-sqlite.html":"lua_ext_mods","lua-54-bitwise-close-multifile.html":"lua_54_modern","learn-lua-offline-android.html":"lua_learn","lua-android-crypto-regex-http-automation.html":"lua_automation","run-sh-shell-scripts-android-noroot.html":"sh_noroot_runner","shell-awk-sed-grep-log-pipelines.html":"sh_awk_sed_grep","kotlin-coding-app-compiler-android.html":"sh_kotlin_ide","linux-devops-shell-sftp-git-android.html":"sh_devops_sftp","kotlin-coroutines-collections-dsa-android.html":"sh_kotlin_dsa"};
  var PRERENDER_URLS = ["./","code-editor.html","large-file-editor.html","python-ide.html","c-compiler.html","cpp-ide.html","java-ide.html","javascript-ide.html","lua-ide.html","shell-ide.html","web-ide.html","sql-ide.html","git-client.html","sftp-client.html"];
  var ENABLE_DEVICE_LANG_AUTO_DETECT = true;
  var STORAGE_KEY = 'supercode_user_lang_v4';
  var STORAGE_OS_KEY = 'supercode_os_lang_v5';
  var BASE_DOMAIN = 'https://supercodeide.app';
  var pendingLoads = {};

  window.__SUPERCODE_LANG_PACKS__ = window.__SUPERCODE_LANG_PACKS__ || {};

  function normalizeLangCode(raw) {
    if (!raw || typeof raw !== 'string') { return ''; }
    var lower = raw.toLowerCase().trim().replace(/_/g, '-');
    if (SUPPORTED_LANGS.indexOf(lower) !== -1) { return lower; }
    var prefix = lower.split('-')[0];
    if (prefix === 'zh') {
      if (lower.indexOf('zh-tw') === 0 || lower.indexOf('zh-hk') === 0 || lower.indexOf('zh-mo') === 0 || lower.indexOf('zh-hant') === 0) { return 'zh-tw'; }
      return 'zh';
    }
    if (prefix === 'iw' || prefix === 'he') { return 'he'; }
    if (prefix === 'no' || prefix === 'nb' || prefix === 'nn') { return 'nb'; }
    if (prefix === 'fil' || prefix === 'tl') { return 'tl'; }
    if (prefix === 'in' || prefix === 'id') { return 'id'; }
    return SUPPORTED_LANGS.indexOf(prefix) !== -1 ? prefix : '';
  }

  function getSiteContext() {
    var body = document.body;
    var rootAttr = body ? body.getAttribute('data-site-root') : null;
    var secAttr = body ? body.getAttribute('data-section') : null;
    if (rootAttr !== null) {
      return { siteRoot: rootAttr, section: secAttr || '' };
    }
    // Infer siteRoot from the script tag loading i18n_extended.js (works on domain root, subpath /ASO/web-supercode/, and file://)
    var siteRoot = window.__SUPERCODE_STATIC_LANG__ ? '../' : '';
    var scripts = document.getElementsByTagName('script');
    for (var i = 0; i < scripts.length; i++) {
      var s = scripts[i].getAttribute('src') || '';
      var idx = s.indexOf('i18n_extended.js');
      if (idx !== -1) {
        siteRoot = s.slice(0, idx);
        break;
      }
    }
    var path = window.location.pathname || '/';
    var section = '';
    if (/\/guide(?:\/(?:index\.html)?)?$/i.test(path)) {
      section = 'guide/';
    } else if (/\/articles\/(?:[^\/]*)$/i.test(path)) {
      section = 'articles/';
    }
    return { siteRoot: siteRoot, section: section };
  }

  function getCurrentPageInfo() {
    var bodyPage = document.body ? document.body.getAttribute('data-page') : '';
    var ctx = getSiteContext();
    var path = window.location.pathname || '/';
    var segs = path.split('/').filter(Boolean);
    var last = segs.length ? segs[segs.length - 1] : 'index.html';
    if (ctx.section === 'guide/' || last === 'guide') {
      return { filename: 'index.html', pageKey: 'guide', section: 'guide/', siteRoot: ctx.siteRoot };
    }
    if (ctx.section === 'articles/') {
      var artFile = (last === 'articles' || SUPPORTED_LANGS.indexOf(last) !== -1) ? 'index.html' : (last.indexOf('.html') === -1 ? last + '.html' : last);
      return { filename: artFile, pageKey: bodyPage || 'articles', section: 'articles/', siteRoot: ctx.siteRoot };
    }
    if (SUPPORTED_LANGS.indexOf(last) !== -1) {
      last = 'index.html';
    } else if (last.indexOf('.html') === -1) {
      last = last + '.html';
    }
    return {
      filename: last,
      pageKey: bodyPage || PAGE_KEY_MAP[last] || 'index',
      section: '',
      siteRoot: ctx.siteRoot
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

  function detectDeviceSystemLang() {
    if (!ENABLE_DEVICE_LANG_AUTO_DETECT || !window.navigator) { return 'en'; }
    var navLangs = window.navigator.languages || [window.navigator.language || window.navigator.userLanguage];
    for (var i = 0; i < navLangs.length; i++) {
      var matched = normalizeLangCode(navLangs[i]);
      if (matched) { return matched; }
    }
    return 'en';
  }

  function detectBrowserPreferredLang() {
    var sysLang = detectDeviceSystemLang();
    try {
      var savedOs = normalizeLangCode(window.localStorage.getItem(STORAGE_OS_KEY));
      var savedManual = normalizeLangCode(window.localStorage.getItem(STORAGE_KEY));
      if (savedManual && savedOs && savedOs === sysLang) {
        return savedManual;
      }
      if (savedOs && savedOs !== sysLang) {
        window.localStorage.removeItem(STORAGE_KEY);
      }
      window.localStorage.setItem(STORAGE_OS_KEY, sysLang);
    } catch (e) {}
    return sysLang;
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
    var pfx = getSiteContext().siteRoot + 'assets/';
    s.src = pfx + 'i18n-dict.js?v=15533';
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
    var prefix = getSiteContext().siteRoot + 'i18n/';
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

    if (window.history && window.history.replaceState && !window.__SUPERCODE_STATIC_LANG__) {
      var newUrl = window.location.pathname + (validLang === 'en' ? '' : '?lang=' + validLang) + window.location.hash;
      window.history.replaceState({ lang: validLang }, '', newUrl);
    }
  }

  function buildStaticTargetPath(info, validLang) {
    var isFileProto = (window.location.protocol === 'file:');
    var cleanTargetFile = (info.filename === 'index.html') ? (isFileProto ? 'index.html' : '') : info.filename;
    var hashPart = window.location.hash || '';
    var rootPfx = (info.siteRoot !== undefined) ? info.siteRoot : (window.__SUPERCODE_STATIC_LANG__ ? '../' : '');
    var sec = info.section || '';
    var langDir = (validLang === 'en') ? '' : (validLang + '/');
    var target = rootPfx + langDir + sec + cleanTargetFile;
    if (!target) { target = isFileProto ? 'index.html' : './'; }
    return target + hashPart;
  }

  function navigateToStaticLang(info, validLang, useReplace) {
    var currentStatic = normalizeLangCode(window.__SUPERCODE_STATIC_LANG__) || 'en';
    if (currentStatic === validLang && !window.location.search) {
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

  // Real-time device system language auto-sync (ZERO UA sniffing, English fallback):
  // - Reads navigator.languages in real time; falls back to 'en' if unsupported.
  // - If user manually picks a language in the modal, remembers it alongside current OS language.
  // - If user later switches their device OS language (or on 'languagechange'), automatically re-syncs!
  // - On English root pages (no __SUPERCODE_STATIC_LANG__), redirects seamlessly to <lang>/... when sysLang !== 'en'.
  // - On localized <lang>/ pages, respects explicit direct URLs UNLESS user switched OS language after prior visit.
  function syncWithDeviceSystemLanguage(fromEvent) {
    if (window.location.protocol.indexOf('http') !== 0) { return false; }
    var params = new URLSearchParams(window.location.search);
    if (params.has('lang')) { return false; }
    var info = getCurrentPageInfo();
    var isMultilingualPage = Boolean(PAGE_KEY_MAP[info.filename] || info.section === 'guide/' || info.section === 'articles/');
    if (!isMultilingualPage) { return false; }
    var currentStatic = normalizeLangCode(window.__SUPERCODE_STATIC_LANG__) || 'en';
    var sysLang = detectDeviceSystemLang();
    var savedManual = '';
    var savedOs = '';
    try {
      savedManual = normalizeLangCode(window.localStorage.getItem(STORAGE_KEY));
      savedOs = normalizeLangCode(window.localStorage.getItem(STORAGE_OS_KEY));
    } catch (e) {}

    var osChanged = Boolean(fromEvent || (savedOs && savedOs !== sysLang));
    if (osChanged) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
        window.localStorage.setItem(STORAGE_OS_KEY, sysLang);
      } catch (e) {}
      savedManual = '';
    } else if (!savedOs) {
      try { window.localStorage.setItem(STORAGE_OS_KEY, sysLang); } catch (e) {}
    }

    // If user manually locked a language for this OS language, never override it on page load
    if (savedManual && !osChanged) {
      if (!window.__SUPERCODE_STATIC_LANG__ && savedManual !== currentStatic) {
        return navigateToStaticLang(info, savedManual, true);
      }
      return false;
    }

    // Auto-sync when entering bare English URLs (or whenever OS language just changed!)
    if (osChanged && sysLang !== currentStatic) {
      return navigateToStaticLang(info, sysLang, true);
    }
    if (!window.__SUPERCODE_STATIC_LANG__ && sysLang !== 'en') {
      return navigateToStaticLang(info, sysLang, true);
    }
    return false;
  }

  function applyUniversalLanguage(lang, isManual) {
    var info = getCurrentPageInfo();
    var validLang = normalizeLangCode(lang) || 'en';
    var currentStatic = normalizeLangCode(window.__SUPERCODE_STATIC_LANG__) || 'en';

    var hasLangQuery = (new URLSearchParams(window.location.search)).has('lang');
    if (isManual || hasLangQuery) {
      try {
        window.localStorage.setItem(STORAGE_KEY, validLang);
        window.localStorage.setItem(STORAGE_OS_KEY, detectDeviceSystemLang());
      } catch (e) {}
    }

    // Navigate directly to static localized HTML on manual selection (both HTTP/HTTPS and local file://!)
    if (isManual || (window.location.protocol.indexOf('http') === 0 && hasLangQuery)) {
      if (currentStatic !== validLang || window.location.search) {
        if (navigateToStaticLang(info, validLang, !isManual)) { return; }
      }
    }

    // Never overwrite pre-rendered static localized HTML on its own locale page
    if (currentStatic === validLang && !window.location.search) {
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
    // Keep clean relative tutorial/?lang=... links everywhere so local file://, subpath 127.0.0.1,
    // and live HTTPS all open our 32-language tutorial/ launchpad cleanly without breaking WebView schemes.
    var tutLinks = document.querySelectorAll('[data-supercode-tutorial]');
    var rootPfx = getSiteContext().siteRoot;
    var relTarget = rootPfx + 'tutorial/?lang=' + encodeURIComponent(validLang || 'en') + '&ref=official_web';
    for (var i = 0; i < tutLinks.length; i++) {
      tutLinks[i].setAttribute('href', relTarget);
      tutLinks[i].removeAttribute('target');
    }
  }

  function initLocalFileProtocolLinkResolver() {
    // Strictly active ONLY on local file:// protocol (0 overhead & 0 changes on live HTTP/HTTPS SEO!).
    // Resolves clean directory URLs (./, ../, guide/, guide/#stage-3d, articles/, ../tutorial/?lang=zh)
    // to .../index.html so double-clicking HTML files on desktop lets every link work seamlessly.
    if (window.location.protocol !== 'file:') { return; }
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { return; }
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) { return; }
      var raw = a.getAttribute('href') || '';
      if (!raw || raw.charAt(0) === '#' || /^(?:https?:|mailto:|tel:|intent:|javascript:|data:)/i.test(raw)) { return; }
      var hashIdx = raw.indexOf('#');
      var hash = hashIdx !== -1 ? raw.slice(hashIdx) : '';
      var beforeHash = hashIdx !== -1 ? raw.slice(0, hashIdx) : raw;
      var qIdx = beforeHash.indexOf('?');
      var query = qIdx !== -1 ? beforeHash.slice(qIdx) : '';
      var pathPart = qIdx !== -1 ? beforeHash.slice(0, qIdx) : beforeHash;
      if (!pathPart) { return; }
      if (pathPart === '.' || pathPart === './') {
        e.preventDefault();
        window.location.href = 'index.html' + query + hash;
      } else if (pathPart === '..' || pathPart.charAt(pathPart.length - 1) === '/') {
        e.preventDefault();
        var sep = pathPart.charAt(pathPart.length - 1) === '/' ? '' : '/';
        window.location.href = pathPart + sep + 'index.html' + query + hash;
      }
    });
  }

  function hydrateLivePlayStats() {
    // Wave-18: Dynamic star ratings removed permanently for Play Store regional accuracy; static specs stay pure.
  }

  function initHeaderDropdowns() {
    var groups = document.querySelectorAll('.nav-group');
    if (!groups.length) { return; }
    for (var i = 0; i < groups.length; i++) {
      (function (grp) {
        var btn = grp.querySelector('.nav-btn');
        if (!btn) { return; }
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          var next = !grp.classList.contains('is-open');
          for (var j = 0; j < groups.length; j++) {
            groups[j].classList.remove('is-open');
            var b = groups[j].querySelector('.nav-btn');
            if (b) { b.setAttribute('aria-expanded', 'false'); }
          }
          if (next) {
            grp.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      })(groups[i]);
    }
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('.nav-group')) { return; }
      for (var j = 0; j < groups.length; j++) {
        groups[j].classList.remove('is-open');
        var b = groups[j].querySelector('.nav-btn');
        if (b) { b.setAttribute('aria-expanded', 'false'); }
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        for (var j = 0; j < groups.length; j++) {
          groups[j].classList.remove('is-open');
          var b = groups[j].querySelector('.nav-btn');
          if (b) { b.setAttribute('aria-expanded', 'false'); }
        }
      }
    });
  }

  function injectSeo20Booster() {
    if (getSiteContext().section) { return; }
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
    // Real-time system language auto-sync (32 languages, English fallback, zero floating popup, zero UA sniffing)
    if (syncWithDeviceSystemLanguage(false)) { return; }
    window.addEventListener('languagechange', function () {
      syncWithDeviceSystemLanguage(true);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') { syncWithDeviceSystemLanguage(false); }
    });
    window.addEventListener('pageshow', function (e) {
      if (e && e.persisted) { syncWithDeviceSystemLanguage(false); }
    });
    var initialLang = detectInitialLanguage();
    injectSeo20Booster();
    bindAndroidTutorialDeepLinks(initialLang);
    initLocalFileProtocolLinkResolver();
    hydrateLivePlayStats();
    initHeaderDropdowns();
    initSitemapAccordion();
    // Ensure topbar #menuBtn -> #siteDrawer works on pages without inline drawer script (e.g. guide/).
    // IMPORTANT: Run in a post-DOMContentLoaded macrotask so inline DOMContentLoaded scripts on standard
    // pages finish setting window.__supercodeSyncMobileBar FIRST — preventing double-toggle race bugs!
    function bindFallbackDrawerToggle() {
      var menuBtn = document.getElementById('menuBtn');
      var drawer = document.getElementById('siteDrawer');
      if (!menuBtn || !drawer || menuBtn.getAttribute('data-sc-drawer-bound') === '1') { return; }
      if (window.__supercodeSyncMobileBar) { return; } // already bound by page inline script
      menuBtn.setAttribute('data-sc-drawer-bound', '1');
      function setOpen(open) {
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) { drawer.removeAttribute('hidden'); } else { drawer.setAttribute('hidden', ''); }
      }
      menuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(menuBtn.getAttribute('aria-expanded') !== 'true');
      });
      drawer.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('a')) { setOpen(false); }
      });
      document.addEventListener('click', function (e) {
        if (!drawer.hasAttribute('hidden') && !drawer.contains(e.target) && e.target !== menuBtn && !menuBtn.contains(e.target)) {
          setOpen(false);
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { setOpen(false); }
      });
    }
    if (document.readyState === 'complete') {
      window.setTimeout(bindFallbackDrawerToggle, 0);
    } else {
      document.addEventListener('DOMContentLoaded', function () {
        window.setTimeout(bindFallbackDrawerToggle, 0);
      });
    }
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
