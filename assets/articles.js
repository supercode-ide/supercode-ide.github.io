/* SuperCode IDE Engineering Articles Interactive Runtime (Zero Dependencies · Zero 404 Router) */
(function () {
  'use strict';

  var SUPPORTED_LANGS = ["en","zh","zh-tw","es","pt","ja","ko","de","fr","ru","hi","id","it","vi","th","tr","ar","pl","nl","sv","nb","da","fi","cs","uk","ro","hu","el","he","ms","tl","bn"];
  var ARTICLE_DETAIL_LANGS = ["en","zh","zh-tw"];
  var STORAGE_KEY = 'supercode_user_lang_v4';
  var STORAGE_OS_KEY = 'supercode_os_lang_v5';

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

  function detectDeviceSystemLang() {
    if (!window.navigator) { return 'en'; }
    var navLangs = window.navigator.languages || [window.navigator.language || window.navigator.userLanguage];
    for (var i = 0; i < navLangs.length; i++) {
      var matched = normalizeLangCode(navLangs[i]);
      if (matched) { return matched; }
    }
    return 'en';
  }

  function buildArticleTargetUrl(targetLang) {
    var body = document.body;
    var rootPfx = body ? (body.getAttribute('data-site-root') || body.getAttribute('data-root-prefix') || '../') : '../';
    var pageType = body ? (body.getAttribute('data-page') || 'articles_index') : 'articles_index';
    var isFile = (window.location.protocol === 'file:');
    var path = window.location.pathname || '';
    var segs = path.split('/').filter(Boolean);
    var last = segs.length ? segs[segs.length - 1] : '';
    var file = (pageType === 'article_detail' && /\.html$/i.test(last)) ? last : (isFile ? 'index.html' : '');
    var effectiveLang = targetLang;
    if (pageType === 'article_detail' && ARTICLE_DETAIL_LANGS.indexOf(effectiveLang) === -1) {
      effectiveLang = 'en';
    }
    var langDir = (effectiveLang === 'en') ? '' : (effectiveLang + '/');
    return rootPfx + langDir + 'articles/' + file + (window.location.hash || '');
  }

  // Wave-18.2 Google Multilingual SEO Compliance: never auto-redirect article URLs on page load.
  function syncWithDeviceSystemLanguage() {
    return false;
  }

  function bindLangOptionPersistence() {
    var opts = document.querySelectorAll('#langModal .lang-option[href]');
    for (var i = 0; i < opts.length; i++) {
      opts[i].addEventListener('click', function () {
        var href = this.getAttribute('href') || '';
        var m = href.match(/(?:^|\/)(zh-tw|[a-z]{2})\/articles\//i);
        var chosen = m ? (normalizeLangCode(m[1]) || 'en') : 'en';
        try {
          window.localStorage.setItem(STORAGE_KEY, chosen);
          window.localStorage.setItem(STORAGE_OS_KEY, detectDeviceSystemLang());
        } catch (e) {}
      });
    }
  }

  function initProgressBar() {
    var bar = document.getElementById('artProgressBar');
    if (!bar) { return; }
    function update() {
      var doc = document.documentElement;
      var scrollTop = window.pageYOffset || doc.scrollTop || 0;
      var maxScroll = Math.max(1, (doc.scrollHeight || 1) - (window.innerHeight || 800));
      var pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      bar.style.width = pct.toFixed(2) + '%';
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function initCopyButtons() {
    var btns = document.querySelectorAll('.art-code__copy');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var btn = this;
        var wrap = btn.closest('.art-code');
        var codeEl = wrap ? wrap.querySelector('pre code') : null;
        if (!codeEl) { return; }
        var text = codeEl.textContent || '';
        var copiedLabel = btn.getAttribute('data-copied') || 'Copied';
        var origLabel = btn.getAttribute('data-label') || btn.textContent;

        function markCopied() {
          btn.textContent = copiedLabel;
          btn.classList.add('is-copied');
          window.setTimeout(function () {
            btn.textContent = origLabel;
            btn.classList.remove('is-copied');
          }, 1800);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(markCopied, function () {
            fallbackCopy(text, markCopied);
          });
        } else {
          fallbackCopy(text, markCopied);
        }
      });
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      onDone();
    } catch (e) {}
  }

  function initTocSpy() {
    var tocLinks = document.querySelectorAll('.art-toc a[href^="#"]');
    if (!tocLinks.length || !('IntersectionObserver' in window)) { return; }
    var sections = [];
    var linkMap = {};
    for (var i = 0; i < tocLinks.length; i++) {
      var id = tocLinks[i].getAttribute('href').slice(1);
      var el = document.getElementById(id);
      if (el) {
        sections.push(el);
        linkMap[id] = tocLinks[i];
      }
    }
    if (!sections.length) { return; }

    function setActive(activeId) {
      for (var k = 0; k < tocLinks.length; k++) {
        tocLinks[k].classList.remove('is-active');
      }
      if (linkMap[activeId]) {
        linkMap[activeId].classList.add('is-active');
      }
    }

    var obs = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          setActive(entries[j].target.id);
          break;
        }
      }
    }, { rootMargin: '-84px 0px -68% 0px', threshold: 0 });

    for (var s = 0; s < sections.length; s++) {
      obs.observe(sections[s]);
    }
    setActive(sections[0].id);
  }

  function initCategoryFilters() {
    var btns = document.querySelectorAll('.art-filter-btn');
    var cards = document.querySelectorAll('.art-card[data-cat]');
    if (!btns.length || !cards.length) { return; }
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var filter = this.getAttribute('data-filter') || 'all';
        for (var b = 0; b < btns.length; b++) {
          btns[b].classList.toggle('is-active', btns[b] === this);
          btns[b].setAttribute('aria-pressed', btns[b] === this ? 'true' : 'false');
        }
        for (var c = 0; c < cards.length; c++) {
          var cats = (cards[c].getAttribute('data-cat') || '').split(/\s+/);
          var match = (filter === 'all') || (cats.indexOf(filter) !== -1);
          if (match) { cards[c].removeAttribute('hidden'); }
          else { cards[c].setAttribute('hidden', ''); }
        }
      });
    }
  }

  function initDrawerAndMobileBar() {
    var menuBtn = document.getElementById('menuBtn');
    var drawer = document.getElementById('siteDrawer');
    var bar = document.getElementById('mobileBottomBar');
    var heroEl = document.getElementById('artHero');
    var footerEl = document.getElementById('siteFooter');

    function syncBar() {
      if (!bar) { return; }
      var drawerOpen = Boolean(drawer && !drawer.hasAttribute('hidden'));
      var modalEl = document.getElementById('langModal');
      var modalOpen = Boolean(modalEl && modalEl.classList.contains('show'));
      bar.classList.toggle('is-obscured', drawerOpen || modalOpen);
    }

    function setDrawer(open) {
      if (!menuBtn || !drawer) { return; }
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { drawer.removeAttribute('hidden'); }
      else { drawer.setAttribute('hidden', ''); }
      syncBar();
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setDrawer(menuBtn.getAttribute('aria-expanded') !== 'true');
      });
      drawer.addEventListener('click', function (e) {
        if (e.target && e.target.closest('a')) { setDrawer(false); }
      });
      document.addEventListener('click', function (e) {
        if (!drawer.hasAttribute('hidden') && !drawer.contains(e.target) && e.target !== menuBtn && !menuBtn.contains(e.target)) {
          setDrawer(false);
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          setDrawer(false);
          closeLangModal();
        }
      });
    }

    if (bar) {
      syncBar();
    }

    window.__supercodeSyncMobileBar = syncBar;
  }

  var ART_LANG_META = [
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
  function ensureArtLangModal() {
    var modal = document.getElementById('langModal');
    if (!modal || modal.getAttribute('data-sc-rendered') === '1' || modal.querySelector('.lang-grid')) { return modal; }
    modal.setAttribute('data-sc-rendered', '1');
    var cur = document.body ? (document.body.getAttribute('data-art-lang') || 'en') : 'en';
    var titleText = modal.getAttribute('data-title') || 'Select Language';
    var items = [];
    for (var i = 0; i < ART_LANG_META.length; i++) {
      var c = ART_LANG_META[i][0], n = ART_LANG_META[i][1], b = ART_LANG_META[i][2];
      var href = buildArticleTargetUrl(c);
      var cls = 'lang-option' + (c === cur ? ' active' : '');
      items.push('<a class="' + cls + '" href="' + href + '"><span class="lang-option__name">' + n + '</span><span class="lang-option__code">' + b + '</span></a>');
    }
    modal.innerHTML =
      '<div class="lang-modal"><div class="sheet-handle" aria-hidden="true"></div>' +
      '<div class="modal-header"><h3 id="langModalTitle"><span>' + titleText + '</span><span class="modal-lang-count">32</span></h3>' +
      '<button type="button" class="btn-close-modal" onclick="closeLangModal()" aria-label="Close">&#10005;</button></div>' +
      '<div class="lang-grid">' + items.join('') + '</div></div>';
    return modal;
  }
  function openLangModal() {
    var modal = ensureArtLangModal();
    if (modal) {
      modal.classList.add('show');
      if (window.__supercodeSyncMobileBar) { window.__supercodeSyncMobileBar(); }
    }
  }
  function closeLangModal() {
    var modal = document.getElementById('langModal');
    if (modal) {
      modal.classList.remove('show');
      if (window.__supercodeSyncMobileBar) { window.__supercodeSyncMobileBar(); }
    }
  }
  window.openLangModal = openLangModal;
  window.closeLangModal = closeLangModal;

  function bindTutorialDeepLinks() {
    var lang = document.body ? (document.body.getAttribute('data-art-lang') || 'en') : 'en';
    var rootPrefix = document.body ? (document.body.getAttribute('data-site-root') || document.body.getAttribute('data-root-prefix') || '../') : '../';
    var relTarget = rootPrefix + 'tutorial/?lang=' + encodeURIComponent(lang) + '&ref=official_web';
    var links = document.querySelectorAll('[data-supercode-tutorial]');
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
      if (sub) { if (open) { sub.removeAttribute('hidden'); } else { sub.setAttribute('hidden', ''); } }
    }
    drawer.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.drawer-expand-btn') : null;
      if (btn) {
        e.preventDefault(); e.stopPropagation();
        var node = btn.closest('.drawer-node');
        if (node) { setNodeOpen(node, !node.classList.contains('is-open')); syncToggleAllState(); }
        return;
      }
      var allBtn = e.target && e.target.closest ? e.target.closest('#drawerToggleAll') : null;
      if (allBtn) {
        e.preventDefault(); e.stopPropagation();
        var expandNext = allBtn.getAttribute('data-expanded') !== 'true';
        var nodes = drawer.querySelectorAll('.drawer-node[data-hub]');
        for (var i = 0; i < nodes.length; i++) { setNodeOpen(nodes[i], expandNext); }
        syncToggleAllState();
      }
    });
    syncToggleAllState();
  }

  function initLocalFileProtocolLinkResolver() {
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
        e.preventDefault(); window.location.href = 'index.html' + query + hash;
      } else if (pathPart === '..' || pathPart.charAt(pathPart.length - 1) === '/') {
        e.preventDefault();
        var sep = pathPart.charAt(pathPart.length - 1) === '/' ? '' : '/';
        window.location.href = pathPart + sep + 'index.html' + query + hash;
      }
    });
  }

  function hydratePlayStats() {
    // Wave-18: Dynamic star ratings removed permanently.
  }

  function syncDaylightTheme() {
    try {
      var h = new Date().getHours();
      document.documentElement.classList.toggle('sc-daylight', h >= 9 && h < 18);
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncDaylightTheme();
    window.setInterval(syncDaylightTheme, 60000);
    // Wave-18.2: Zero auto-redirect on load/focus (100% Google Multilingual SEO compliant; manual #langModal preserved)
    initProgressBar();
    initCopyButtons();
    initTocSpy();
    initCategoryFilters();
    initDrawerAndMobileBar();
    initHeaderDropdowns();
    initSitemapAccordion();
    initLocalFileProtocolLinkResolver();
    bindTutorialDeepLinks();
    bindLangOptionPersistence();
    hydratePlayStats();
    var modal = document.getElementById('langModal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) { closeLangModal(); }
      });
    }
  });
})();
