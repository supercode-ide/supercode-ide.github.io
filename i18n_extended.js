/* SuperCode IDE Wave-19 Static 32-Language Router (Zero Auto-Redirect · Zero Bloat · Lazy Language Modal) */
(function () {
  'use strict';

  var SUPPORTED_LANGS = [
    'en','zh','zh-tw','es','pt','ja','ko','de','fr','ru',
    'hi','id','it','vi','th','tr','ar','pl','nl','sv',
    'nb','da','fi','cs','uk','ro','hu','el','he','ms',
    'tl','bn'
  ];
  var LANG_META = [
    ['en','English','EN'],['zh','简体中文','简中'],['zh-tw','繁體中文','繁中'],
    ['es','Español','ES'],['pt','Português','PT'],['ja','日本語','日本語'],
    ['ko','한국어','한국어'],['de','Deutsch','DE'],['fr','Français','FR'],
    ['ru','Русский','RU'],['hi','हिन्दी','HI'],['id','Bahasa Indonesia','ID'],
    ['it','Italiano','IT'],['vi','Tiếng Việt','VI'],['th','ไทย','ไทย'],
    ['tr','Türkçe','TR'],['ar','العربية','AR'],['pl','Polski','PL'],
    ['nl','Nederlands','NL'],['sv','Svenska','SV'],['nb','Norsk Bokmål','NB'],
    ['da','Dansk','DA'],['fi','Suomi','FI'],['cs','Čeština','CS'],
    ['uk','Українська','UK'],['ro','Română','RO'],['hu','Magyar','HU'],
    ['el','Ελληνικά','EL'],['he','עברית','HE'],['ms','Bahasa Melayu','MS'],
    ['tl','Filipino','FIL'],['bn','বাংলা','BN']
  ];
  var EN_ONLY_PAGES = {
    'build-apk-on-phone-offline.html': 1,
    '3d-stage-android-ide.html': 1,
    'ai-code-editor-android-byok.html': 1,
    'code-on-chromebook-without-linux.html': 1,
    'pydroid-3-alternative-android.html': 1,
    'vscodroid-vs-supercode-android.html': 1,
    'dcoder-alternative-android.html': 1,
    'acode-alternative-offline-compiler.html': 1,
    'local-php-server-sqlite-android.html': 1,
    'sqlite-viewer-sql-editor-android.html': 1,
    'samsung-dex-tablet-ide.html': 1
  };
  var ARTICLE_DETAIL_LANGS = { en: 1, zh: 1, 'zh-tw': 1 };

  function normalizeLangCode(raw) {
    if (!raw || typeof raw !== 'string') { return ''; }
    var lower = raw.toLowerCase().trim().replace(/_/g, '-');
    if (SUPPORTED_LANGS.indexOf(lower) !== -1) { return lower; }
    var p = lower.split('-')[0];
    if (p === 'zh') {
      if (lower.indexOf('zh-tw') === 0 || lower.indexOf('zh-hk') === 0 || lower.indexOf('zh-hant') === 0) { return 'zh-tw'; }
      return 'zh';
    }
    if (p === 'iw' || p === 'he') { return 'he'; }
    if (p === 'no' || p === 'nb' || p === 'nn') { return 'nb'; }
    if (p === 'fil' || p === 'tl') { return 'tl'; }
    if (p === 'in' || p === 'id') { return 'id'; }
    return SUPPORTED_LANGS.indexOf(p) !== -1 ? p : '';
  }

  function getSiteContext() {
    var body = document.body;
    var rootAttr = body ? body.getAttribute('data-site-root') : null;
    var secAttr = body ? body.getAttribute('data-section') : null;
    var siteRoot = rootAttr !== null ? rootAttr : '';
    if (rootAttr === null) {
      var scripts = document.getElementsByTagName('script');
      for (var i = 0; i < scripts.length; i++) {
        var s = scripts[i].getAttribute('src') || '';
        var idx = s.indexOf('i18n_extended.js');
        if (idx !== -1) { siteRoot = s.slice(0, idx); break; }
      }
    }
    var path = window.location.pathname || '/';
    var section = secAttr || '';
    if (!section) {
      if (/\/guide(?:\/(?:index\.html)?)?$/i.test(path)) { section = 'guide/'; }
      else if (/\/articles\/(?:[^\/]*)$/i.test(path)) { section = 'articles/'; }
    }
    return { siteRoot: siteRoot, section: section };
  }

  function getCurrentLang() {
    var staticLang = normalizeLangCode(window.__SUPERCODE_STATIC_LANG__);
    if (staticLang) { return staticLang; }
    var path = window.location.pathname || '/';
    var segs = path.split('/').filter(Boolean);
    if (segs.length && SUPPORTED_LANGS.indexOf(segs[0].toLowerCase()) !== -1 && segs[0].toLowerCase() !== 'en') {
      return segs[0].toLowerCase();
    }
    return 'en';
  }

  function getCurrentPageInfo() {
    var ctx = getSiteContext();
    var path = window.location.pathname || '/';
    var segs = path.split('/').filter(Boolean);
    var last = segs.length ? segs[segs.length - 1] : 'index.html';
    if (ctx.section === 'guide/' || last === 'guide') {
      return { filename: 'index.html', section: 'guide/', siteRoot: ctx.siteRoot };
    }
    if (ctx.section === 'articles/') {
      var artFile = (last === 'articles' || SUPPORTED_LANGS.indexOf(last) !== -1) ? 'index.html' : (last.indexOf('.html') === -1 ? last + '.html' : last);
      return { filename: artFile, section: 'articles/', siteRoot: ctx.siteRoot };
    }
    if (SUPPORTED_LANGS.indexOf(last) !== -1) { last = 'index.html'; }
    else if (last.indexOf('.html') === -1) { last = last + '.html'; }
    return { filename: last, section: '', siteRoot: ctx.siteRoot };
  }

  function buildTargetHref(info, targetLang) {
    var isFile = window.location.protocol === 'file:';
    var rootPfx = info.siteRoot || '';
    var langDir = (targetLang === 'en') ? '' : (targetLang + '/');
    var sec = info.section || '';
    var file = info.filename || 'index.html';

    // EN-only flagship comparison/topic pages route to the target language homepage
    if (!sec && EN_ONLY_PAGES[file] && targetLang !== 'en') {
      return rootPfx + langDir + (isFile ? 'index.html' : '');
    }
    // Article detail pages only exist in en/zh/zh-tw
    if (sec === 'articles/' && file !== 'index.html' && !ARTICLE_DETAIL_LANGS[targetLang]) {
      return rootPfx + langDir + 'articles/' + (isFile ? 'index.html' : '');
    }
    var cleanFile = (file === 'index.html') ? (isFile ? 'index.html' : '') : file;
    var target = rootPfx + langDir + sec + cleanFile;
    if (!target) { target = isFile ? 'index.html' : './'; }
    return target + (window.location.hash || '');
  }

  function ensureLangModalRendered() {
    var modal = document.getElementById('langModal');
    if (!modal || modal.getAttribute('data-sc-rendered') === '1') { return modal; }
    modal.setAttribute('data-sc-rendered', '1');
    var curLang = getCurrentLang();
    var info = getCurrentPageInfo();
    var titleText = modal.getAttribute('data-title') || 'Select Language';
    var items = [];
    for (var i = 0; i < LANG_META.length; i++) {
      var code = LANG_META[i][0];
      var name = LANG_META[i][1];
      var badge = LANG_META[i][2];
      var href = buildTargetHref(info, code);
      var cls = 'lang-option' + (code === curLang ? ' active' : '');
      items.push('<a class="' + cls + '" data-code="' + code + '" href="' + href + '"><span class="lang-option__name">' + name + '</span><span class="lang-option__code">' + badge + '</span></a>');
    }
    modal.innerHTML =
      '<div class="lang-modal">' +
        '<div class="sheet-handle" aria-hidden="true"></div>' +
        '<div class="modal-header">' +
          '<h3 id="langModalTitle"><span>' + titleText + '</span><span class="modal-lang-count">32</span></h3>' +
          '<button type="button" class="btn-close-modal" onclick="closeLangModal()" aria-label="Close">&#10005;</button>' +
        '</div>' +
        '<div class="lang-grid">' + items.join('') + '</div>' +
      '</div>';
    return modal;
  }

  function bindTutorialLinks(lang) {
    var links = document.querySelectorAll('[data-supercode-tutorial]');
    var rootPfx = getSiteContext().siteRoot;
    var relTarget = rootPfx + 'tutorial/?lang=' + encodeURIComponent(lang || 'en') + '&ref=official_web';
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute('href', relTarget);
      links[i].setAttribute('rel', 'nofollow');
      links[i].removeAttribute('target');
    }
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

  function bindFallbackDrawerToggle() {
    var menuBtn = document.getElementById('menuBtn');
    var drawer = document.getElementById('siteDrawer');
    if (!menuBtn || !drawer || menuBtn.getAttribute('data-sc-drawer-bound') === '1') { return; }
    menuBtn.setAttribute('data-sc-drawer-bound', '1');
    function setOpen(open) {
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { drawer.removeAttribute('hidden'); } else { drawer.setAttribute('hidden', ''); }
      if (window.__supercodeSyncMobileBar) { window.__supercodeSyncMobileBar(); }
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

  function boot() {
    var curLang = getCurrentLang();
    bindTutorialLinks(curLang);
    initHeaderDropdowns();
    window.setTimeout(bindFallbackDrawerToggle, 0);

    var modal = document.getElementById('langModal');
    window.openLangModal = function () {
      var m = ensureLangModalRendered();
      if (m) { m.classList.add('show'); }
      if (window.__supercodeSyncMobileBar) { window.__supercodeSyncMobileBar(); }
    };
    window.closeLangModal = function () {
      var m = document.getElementById('langModal');
      if (m) { m.classList.remove('show'); }
      if (window.__supercodeSyncMobileBar) { window.__supercodeSyncMobileBar(); }
    };
    window.setLanguage = function (lang) {
      var target = buildTargetHref(getCurrentPageInfo(), normalizeLangCode(lang) || 'en');
      window.closeLangModal();
      window.location.href = target;
    };
    if (modal) {
      modal.addEventListener('click', function (e) { if (e.target === modal) { window.closeLangModal(); } });
    }
    document.addEventListener('keydown', function (e) {
      var m = document.getElementById('langModal');
      if (e.key === 'Escape' && m && m.classList.contains('show')) { window.closeLangModal(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
