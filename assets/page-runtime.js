/* SuperCode IDE Unified Page & Workbench Runtime (Wave-19 Zero-Bloat Externalized) */
(function () {
  'use strict';

  function initNavigationAndSmartBar() {
    var menuBtn = document.getElementById('menuBtn');
    var drawer = document.getElementById('siteDrawer');
    var bar = document.getElementById('mobileBottomBar');
    if (menuBtn && menuBtn.getAttribute('data-sc-drawer-bound') === '1') { return; }

    function syncBar() {
      if (!bar) { return; }
      var drawerOpen = Boolean(drawer && !drawer.hasAttribute('hidden'));
      var modalEl = document.getElementById('langModal');
      var modalOpen = Boolean(modalEl && modalEl.classList.contains('show'));
      bar.classList.toggle('is-obscured', drawerOpen || modalOpen);
    }
    window.__supercodeSyncMobileBar = syncBar;

    function setDrawer(open) {
      if (!menuBtn || !drawer) { return; }
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { drawer.removeAttribute('hidden'); }
      else { drawer.setAttribute('hidden', ''); }
      syncBar();
    }

    if (menuBtn && drawer) {
      menuBtn.setAttribute('data-sc-drawer-bound', '1');
      menuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setDrawer(menuBtn.getAttribute('aria-expanded') !== 'true');
      });
      drawer.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('a')) { setDrawer(false); }
      });
      document.addEventListener('click', function (e) {
        if (!drawer.hasAttribute('hidden') && !drawer.contains(e.target) && e.target !== menuBtn && !menuBtn.contains(e.target)) {
          setDrawer(false);
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { setDrawer(false); }
      });
    }
    if (bar) { syncBar(); }
  }

  window.initSuperCodeWorkbench = function (samples, defaultTab) {
    if (!samples) { return; }
    var keys = Object.keys(samples);
    var currentTab = (defaultTab && samples[defaultTab]) ? defaultTab : (keys[0] || '');
    var runTimer = null;

    function renderWorkbench(tabKey, animateRun) {
      var sample = samples[tabKey] || samples[currentTab];
      if (!sample) { return; }
      currentTab = tabKey;
      var labelEl = document.getElementById('ide-compiler-label');
      if (labelEl) { labelEl.textContent = sample.label; }
      var statusEl = document.getElementById('wbStatusLang');
      if (statusEl) { statusEl.textContent = sample.status; }

      var tabs = document.querySelectorAll('.ide-tab');
      for (var i = 0; i < tabs.length; i++) {
        var active = tabs[i].getAttribute('data-tab') === tabKey;
        tabs[i].classList.toggle('active', active);
        tabs[i].setAttribute('aria-selected', active ? 'true' : 'false');
      }
      var files = document.querySelectorAll('.wb-file');
      for (var f = 0; f < files.length; f++) {
        files[f].classList.toggle('active', files[f].getAttribute('data-tab') === tabKey);
      }

      var codeBox = document.getElementById('ide-code-box');
      if (codeBox && sample.lines) {
        var html = '';
        for (var l = 0; l < sample.lines.length; l++) {
          var activeCls = (l === sample.lines.length - 1) ? ' active-line' : '';
          html += '<div class="code-line' + activeCls + '"><span class="ln">' + (l + 1) + '</span><span class="code-content">' + sample.lines[l] + '</span></div>';
        }
        codeBox.innerHTML = html;
      }
      if (animateRun) { runWorkbenchSample(); }
    }

    function runWorkbenchSample() {
      var sample = samples[currentTab] || samples[keys[0]];
      var drawer = document.getElementById('ide-terminal-drawer');
      var out = document.getElementById('ide-term-output');
      var badge = document.getElementById('ide-exec-status');
      var runBtn = document.getElementById('btn-run-sandbox');
      if (!drawer || !out || !sample) { return; }

      if (runTimer) { clearTimeout(runTimer); }
      drawer.classList.add('is-open');
      if (runBtn) { runBtn.classList.add('is-running'); }
      if (badge) { badge.textContent = 'Running...'; badge.classList.remove('done'); }
      out.innerHTML = '';

      var idx = 0;
      function step() {
        if (idx < sample.output.length) {
          var row = document.createElement('span');
          row.className = 'term-line-item';
          row.innerHTML = sample.output[idx];
          out.appendChild(row);
          idx++;
          runTimer = setTimeout(step, 80);
        } else {
          var cur = document.createElement('span');
          cur.className = 'term-cursor';
          cur.textContent = '\u258b';
          out.appendChild(cur);
          if (badge) { badge.textContent = 'Completed'; badge.classList.add('done'); }
          if (runBtn) { runBtn.classList.remove('is-running'); }
        }
      }
      step();
    }

    function bind() {
      var tabBtns = document.querySelectorAll('.ide-tab, .wb-file');
      for (var i = 0; i < tabBtns.length; i++) {
        tabBtns[i].addEventListener('click', function () {
          renderWorkbench(this.getAttribute('data-tab'), true);
        });
      }
      var runBtn = document.getElementById('btn-run-sandbox');
      if (runBtn) { runBtn.addEventListener('click', runWorkbenchSample); }
      var closeTerm = document.getElementById('btn-close-term');
      if (closeTerm) {
        closeTerm.addEventListener('click', function () {
          var d = document.getElementById('ide-terminal-drawer');
          if (d) { d.classList.remove('is-open'); }
        });
      }
      initNavigationAndSmartBar();
      renderWorkbench(currentTab, false);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bind);
    } else {
      bind();
    }
  };

  function bootGeneric() {
    initNavigationAndSmartBar();
    if (window.__SC_WB_SAMPLES__) {
      window.initSuperCodeWorkbench(window.__SC_WB_SAMPLES__, window.__SC_WB_DEFAULT__);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootGeneric);
  } else {
    bootGeneric();
  }
})();
