/* SuperCode IDE — Play-Style Horizontal Media Carousel & Fullscreen Lightbox */
(function () {
  function initGallery() {
    var rail = document.getElementById('scGpRail');
    var prevBtn = document.getElementById('scGpPrev');
    var nextBtn = document.getElementById('scGpNext');
    var modal = document.getElementById('scLightbox');
    var lbImg = document.getElementById('scLbImg');
    var lbTitle = document.getElementById('scLbTitle');
    var lbCounter = document.getElementById('scLbCounter');
    var lbDots = document.getElementById('scLbDots');
    var lbBack = document.getElementById('scLbBack');
    var lbClose = document.getElementById('scLbClose');
    var lbPrev = document.getElementById('scLbPrev');
    var lbNext = document.getElementById('scLbNext');
    if (!rail || !modal) { return; }

    function getAllItems() { return Array.prototype.slice.call(rail.querySelectorAll('.sc-gp-item')); }
    function getItems() {
      return getAllItems().filter(function (el) { return !el.classList.contains('is-filtered-out'); });
    }
    // Smooth shimmer-to-crisp WebP hydration (eliminates blank dark boxes on scroll)
    (function hydrateGalleryImages() {
      var cards = getAllItems();
      for (var c = 0; c < cards.length; c++) {
        (function (card) {
          var img = card.querySelector('img');
          if (!img) { card.classList.add('is-loaded'); return; }
          if (img.complete && img.naturalWidth > 0) {
            card.classList.add('is-loaded');
          } else {
            img.addEventListener('load', function () { card.classList.add('is-loaded'); }, { once: true });
            img.addEventListener('error', function () { card.classList.add('is-loaded'); }, { once: true });
          }
        })(cards[c]);
      }
    })();
    var tabsWrap = document.getElementById('scGpTabs');
    var preloadedFilters = {};
    function preloadTabImages(filter) {
      if (preloadedFilters[filter]) { return; }
      preloadedFilters[filter] = true;
      var allItems = getAllItems();
      var loaded = 0;
      for (var i = 0; i < allItems.length && loaded < 3; i++) {
        var dev = allItems[i].getAttribute('data-device') || 'phone';
        if (filter === 'all' || dev === filter) {
          var img = allItems[i].querySelector('img');
          if (img) {
            img.setAttribute('loading', 'eager');
            if (!img.complete) {
              var pre = new Image();
              pre.decoding = 'async';
              pre.src = img.getAttribute('src') || img.src;
            }
            loaded++;
          }
        }
      }
    }
    if (tabsWrap) {
      tabsWrap.addEventListener('pointerenter', function (e) {
        var tab = e.target.closest ? e.target.closest('.sc-gp-tab') : null;
        if (tab) { preloadTabImages(tab.getAttribute('data-device-filter') || 'all'); }
      }, true);
      tabsWrap.addEventListener('focusin', function (e) {
        var tab = e.target.closest ? e.target.closest('.sc-gp-tab') : null;
        if (tab) { preloadTabImages(tab.getAttribute('data-device-filter') || 'all'); }
      });
      tabsWrap.addEventListener('click', function (e) {
        var tab = e.target.closest ? e.target.closest('.sc-gp-tab') : null;
        if (!tab) { return; }
        var filter = tab.getAttribute('data-device-filter') || 'all';
        preloadTabImages(filter);
        var allTabs = tabsWrap.querySelectorAll('.sc-gp-tab');
        for (var t = 0; t < allTabs.length; t++) {
          var active = allTabs[t] === tab;
          allTabs[t].classList.toggle('is-active', active);
          allTabs[t].setAttribute('aria-selected', active ? 'true' : 'false');
        }
        var allItems = getAllItems();
        for (var i = 0; i < allItems.length; i++) {
          var dev = allItems[i].getAttribute('data-device') || 'phone';
          var show = (filter === 'all') || (dev === filter);
          allItems[i].classList.toggle('is-filtered-out', !show);
        }
        rail.scrollLeft = 0;
        setTimeout(updateArrows, 30);
      });
      // Idle warm-preload first 2 shots of Tablet, Chromebook & XR so tab switches feel instant (0ms)
      var idleWarm = function () {
        preloadTabImages('tablet');
        preloadTabImages('chromebook');
        preloadTabImages('xr');
      };
      if (window.requestIdleCallback) {
        window.requestIdleCallback(idleWarm, { timeout: 2200 });
      } else {
        setTimeout(idleWarm, 1200);
      }
    }
    // Zero-JS-overhead official YouTube video facade click-to-play handler
    var vidCards = document.querySelectorAll('.sc-hero-video[data-yt-id]');
    for (var v = 0; v < vidCards.length; v++) {
      (function (card) {
        card.addEventListener('click', function () {
          if (card.classList.contains('is-playing')) { return; }
          var ytId = card.getAttribute('data-yt-id');
          if (!ytId) { return; }
          card.classList.add('is-playing');
          var frame = document.createElement('iframe');
          frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0&modestbranding=1';
          frame.title = card.getAttribute('aria-label') || 'SuperCode IDE Official Demo';
          frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
          frame.allowFullscreen = true;
          frame.className = 'sc-hero-video__iframe';
          card.innerHTML = '';
          card.appendChild(frame);
        });
      })(vidCards[v]);
    }
    function updateArrows() {
      if (!prevBtn || !nextBtn) { return; }
      prevBtn.classList.toggle('is-hidden', rail.scrollLeft <= 6);
      nextBtn.classList.toggle('is-hidden', rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8);
    }
    if (prevBtn) { prevBtn.addEventListener('click', function () { rail.scrollBy({ left: -Math.max(320, rail.clientWidth * 0.72), behavior: 'smooth' }); }); }
    if (nextBtn) { nextBtn.addEventListener('click', function () { rail.scrollBy({ left: Math.max(320, rail.clientWidth * 0.72), behavior: 'smooth' }); }); }
    rail.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows, { passive: true });
    updateArrows();

    var isDown = false, startX = 0, startScroll = 0, moved = false;
    rail.addEventListener('mousedown', function (e) {
      if (e.button !== 0) { return; }
      isDown = true; moved = false; startX = e.pageX; startScroll = rail.scrollLeft;
      rail.classList.add('is-dragging');
    });
    window.addEventListener('mousemove', function (e) {
      if (!isDown) { return; }
      var dx = e.pageX - startX;
      if (Math.abs(dx) > 6) { moved = true; e.preventDefault(); rail.scrollLeft = startScroll - dx; }
    });
    window.addEventListener('mouseup', function () {
      if (!isDown) { return; }
      isDown = false; rail.classList.remove('is-dragging');
      setTimeout(function () { moved = false; }, 40);
    });

    var curIdx = 0, pushedState = false;
    function renderSlide(idx) {
      var items = getItems();
      if (!items.length) { return; }
      curIdx = (idx + items.length) % items.length;
      var img = items[curIdx].querySelector('img');
      if (img) {
        lbImg.src = img.getAttribute('src') || img.src;
        lbImg.alt = img.alt || 'SuperCode IDE';
        if (lbTitle) { lbTitle.textContent = img.getAttribute('data-cap') || img.alt || ''; }
      }
      if (lbCounter) { lbCounter.textContent = (curIdx + 1) + ' / ' + items.length; }
      if (lbDots) {
        var dots = lbDots.querySelectorAll('.sc-lb-dot');
        for (var d = 0; d < dots.length; d++) { dots[d].classList.toggle('is-active', d === curIdx); }
      }
    }
    function buildDots() {
      if (!lbDots) { return; }
      var items = getItems();
      lbDots.innerHTML = '';
      for (var i = 0; i < items.length; i++) {
        (function (k) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'sc-lb-dot' + (k === 0 ? ' sc-lb-dot--wide' : '');
          b.setAttribute('aria-label', String(k + 1));
          b.addEventListener('click', function () { renderSlide(k); });
          lbDots.appendChild(b);
        })(i);
      }
    }
    function openLb(idx) {
      buildDots();
      renderSlide(idx);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      try {
        if (window.history && window.history.pushState) {
          window.history.pushState({ scLightbox: true }, '', window.location.href);
          pushedState = true;
        }
      } catch (e) { pushedState = false; }
    }
    function closeLb(fromPop) {
      if (!modal.classList.contains('is-open')) { return; }
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      if (!fromPop && pushedState) {
        pushedState = false;
        try { window.history.back(); } catch (e) {}
      } else {
        pushedState = false;
      }
    }

    rail.addEventListener('click', function (e) {
      if (moved) { return; }
      var btn = e.target.closest ? e.target.closest('.sc-gp-item') : null;
      if (!btn) { return; }
      var items = getItems();
      var idx = items.indexOf(btn);
      if (idx >= 0) { openLb(idx); }
    });
    if (lbBack) { lbBack.addEventListener('click', function () { closeLb(false); }); }
    if (lbClose) { lbClose.addEventListener('click', function () { closeLb(false); }); }
    if (lbPrev) { lbPrev.addEventListener('click', function (e) { e.stopPropagation(); renderSlide(curIdx - 1); }); }
    if (lbNext) { lbNext.addEventListener('click', function (e) { e.stopPropagation(); renderSlide(curIdx + 1); }); }
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.classList.contains('sc-lb-stage')) { closeLb(false); }
    });
    window.addEventListener('popstate', function () { if (modal.classList.contains('is-open')) { closeLb(true); } });
    window.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) { return; }
      if (e.key === 'Escape') { closeLb(false); }
      else if (e.key === 'ArrowLeft') { renderSlide(curIdx - 1); }
      else if (e.key === 'ArrowRight') { renderSlide(curIdx + 1); }
    });

    var tx0 = 0, ty0 = 0;
    modal.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; }
    }, { passive: true });
    modal.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) { return; }
      var dx = e.changedTouches[0].clientX - tx0;
      var dy = e.changedTouches[0].clientY - ty0;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        renderSlide(dx < 0 ? curIdx + 1 : curIdx - 1);
      } else if (dy > 76 && Math.abs(dy) > Math.abs(dx)) {
        closeLb(false);
      }
    }, { passive: true });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
})();
