/* SuperCode IDE Engineering Articles Interactive Runtime (Zero Dependencies · Zero 404 Router) */
(function () {
  'use strict';

  var PLAY_HL_MAP = { en: 'en-US', zh: 'zh-CN' };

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
      var vh = window.innerHeight || 800;
      var heroInView = false;
      if (heroEl) {
        var hr = heroEl.getBoundingClientRect();
        heroInView = hr.bottom > 120;
      }
      var footerInView = false;
      if (footerEl) {
        var fr = footerEl.getBoundingClientRect();
        footerInView = fr.top < vh + 24;
      }
      bar.classList.toggle('is-visible', !drawerOpen && !modalOpen && !heroInView && !footerInView);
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
      window.addEventListener('scroll', syncBar, { passive: true });
      window.addEventListener('resize', syncBar);
      syncBar();
    }

    window.__supercodeSyncMobileBar = syncBar;
  }

  function openLangModal() {
    var modal = document.getElementById('langModal');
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
    var hl = PLAY_HL_MAP[lang] || 'en-US';
    var playFallback = 'https://play.google.com/store/apps/details?id=com.phoenixglobal.supercodeeditor&hl=' + hl + '&referrer=utm_source%3Dofficial_web%26utm_medium%3Darticle_tutorial';
    var intentUrl = 'intent://supercode-ide.github.io/tutorial?ref=official_web#Intent;scheme=https;package=com.phoenixglobal.supercodeeditor;S.browser_fallback_url=' + encodeURIComponent(playFallback) + ';end';
    var isAndroid = /Android/i.test((navigator && navigator.userAgent) || '');
    var links = document.querySelectorAll('[data-supercode-tutorial]');
    for (var i = 0; i < links.length; i++) {
      if (isAndroid) {
        links[i].setAttribute('href', intentUrl);
        links[i].removeAttribute('target');
      } else {
        links[i].setAttribute('href', playFallback);
        links[i].setAttribute('target', '_blank');
        links[i].setAttribute('rel', 'noopener');
      }
    }
  }

  function hydratePlayStats() {
    if (!window.fetch || window.location.protocol.indexOf('http') !== 0) { return; }
    var rootPrefix = document.body ? (document.body.getAttribute('data-root-prefix') || '../') : '../';
    window.fetch(rootPrefix + 'play-stats.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !data.ratingValue) { return; }
        var els = document.querySelectorAll('[data-play-rating]');
        for (var i = 0; i < els.length; i++) {
          els[i].textContent = String(data.ratingValue);
        }
      })
      .catch(function () {});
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
    initProgressBar();
    initCopyButtons();
    initTocSpy();
    initCategoryFilters();
    initDrawerAndMobileBar();
    bindTutorialDeepLinks();
    hydratePlayStats();
    var modal = document.getElementById('langModal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) { closeLangModal(); }
      });
    }
  });
})();
