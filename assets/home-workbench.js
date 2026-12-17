/* SuperCode IDE Homepage Interactive 10-Engine Workbench (Externalized Wave-19) */
(function () {
    var WORKBENCH_SAMPLES = {"py": {"label": "workspace/main.py — Python 3.11 Offline", "status": "Python 3.11 · Offline Ready", "lines": ["<span class=\"tok-cmt\"># Multi-file Python + Visual PIP Manager</span>", "<span class=\"tok-kw\">from</span> statistics <span class=\"tok-kw\">import</span> mean, pstdev", "", "scores = [<span class=\"tok-num\">95</span>, <span class=\"tok-num\">98</span>, <span class=\"tok-num\">92</span>, <span class=\"tok-num\">99</span>, <span class=\"tok-num\">96</span>]", "top3 = <span class=\"tok-fn\">sorted</span>(scores, reverse=<span class=\"tok-kw\">True</span>)[:<span class=\"tok-num\">3</span>]", "<span class=\"tok-fn\">print</span>(<span class=\"tok-str\">f&quot;Top 3: {top3} | Mean={mean(scores):.1f} | SD={pstdev(scores):.2f}&quot;</span>)"], "output": ["<span class=\"term-prompt\">&#9656;</span> Python 3.11 &middot; main.py", "Top 3: [99, 98, 96] | Mean=96.0 | SD=2.45", "<span class=\"term-info\">&#10003; Exit 0 &middot; 11.8 ms &middot; 1.1 MB</span>"]}, "c": {"label": "workspace/sensor.c — Standard C17 Offline", "status": "C17 · Offline Compiler", "lines": ["<span class=\"tok-kw\">#include</span> <span class=\"tok-str\">&lt;stdio.h&gt;</span>", "<span class=\"tok-kw\">typedef struct</span> { <span class=\"tok-kw\">int</span> id; <span class=\"tok-kw\">double</span> temp; } Node;", "", "<span class=\"tok-kw\">int</span> <span class=\"tok-fn\">main</span>(<span class=\"tok-kw\">void</span>) {", "  Node s = {<span class=\"tok-num\">101</span>, <span class=\"tok-num\">36.65</span>};", "  <span class=\"tok-fn\">printf</span>(<span class=\"tok-str\">&quot;Node #%d -&gt; %.2f C\\n&quot;</span>, s.id, s.temp);", "  <span class=\"tok-kw\">return</span> <span class=\"tok-num\">0</span>;", "}"], "output": ["<span class=\"term-prompt\">&#9656;</span> C17 &middot; sensor.c", "Node #101 -> 36.65 C", "<span class=\"term-info\">&#10003; Exit 0 &middot; 1.4 ms &middot; 256 KB</span>"]}, "cpp": {"label": "workspace/engine.cpp — Modern C++20 Offline", "status": "C++20 · STL Ready", "lines": ["<span class=\"tok-kw\">#include</span> <span class=\"tok-str\">&lt;iostream&gt;</span>", "<span class=\"tok-kw\">#include</span> <span class=\"tok-str\">&lt;vector&gt;</span>", "<span class=\"tok-kw\">#include</span> <span class=\"tok-str\">&lt;algorithm&gt;</span>", "", "<span class=\"tok-kw\">int</span> <span class=\"tok-fn\">main</span>() {", "  std::vector&lt;<span class=\"tok-kw\">int</span>&gt; v = {<span class=\"tok-num\">42</span>, <span class=\"tok-num\">7</span>, <span class=\"tok-num\">19</span>, <span class=\"tok-num\">88</span>};", "  std::ranges::<span class=\"tok-fn\">sort</span>(v);", "  std::cout &lt;&lt; <span class=\"tok-str\">&quot;Min=&quot;</span> &lt;&lt; v.front() &lt;&lt; <span class=\"tok-str\">&quot; Max=&quot;</span> &lt;&lt; v.back() &lt;&lt; <span class=\"tok-str\">&quot;\\n&quot;</span>;", "}"], "output": ["<span class=\"term-prompt\">&#9656;</span> C++20 &middot; engine.cpp", "Min=7 Max=88", "<span class=\"term-info\">&#10003; Exit 0 &middot; 1.9 ms &middot; 312 KB</span>"]}, "java": {"label": "workspace/App.java — Java 17 Offline", "status": "Java 17 · Instant Cache", "lines": ["<span class=\"tok-kw\">import</span> java.util.List;", "<span class=\"tok-kw\">record</span> <span class=\"tok-fn\">Course</span>(String title, <span class=\"tok-kw\">double</span> stars) {}", "", "<span class=\"tok-kw\">public class</span> <span class=\"tok-fn\">App</span> {", "  <span class=\"tok-kw\">public static void</span> <span class=\"tok-fn\">main</span>(String[] args) {", "    <span class=\"tok-kw\">var</span> c = <span class=\"tok-kw\">new</span> <span class=\"tok-fn\">Course</span>(<span class=\"tok-str\">&quot;Algorithms&quot;</span>, <span class=\"tok-num\">4.95</span>);", "    System.out.<span class=\"tok-fn\">println</span>(c.title() + <span class=\"tok-str\">&quot; &starf; &quot;</span> + c.stars());", "  }", "}"], "output": ["<span class=\"term-prompt\">&#9656;</span> Java 17 &middot; App.java", "Algorithms ★ 4.95", "<span class=\"term-info\">&#10003; Exit 0 &middot; 18 ms &middot; Cache Ready</span>"]}, "js": {"label": "workspace/app.js — JavaScript ES2024 Offline", "status": "JavaScript ES2024 · Native Local Engine", "lines": ["<span class=\"tok-cmt\">// Native Offline ES2024 Async Pipeline &amp; Web Crypto</span>", "<span class=\"tok-kw\">const</span> modules = [<span class=\"tok-str\">&quot;AST&quot;</span>, <span class=\"tok-str\">&quot;WASM&quot;</span>, <span class=\"tok-str\">&quot;SQLite&quot;</span>];", "<span class=\"tok-kw\">const</span> jobs = modules.<span class=\"tok-fn\">map</span>(<span class=\"tok-kw\">async</span> (m, i) =&gt; ({ m, ms: (<span class=\"tok-num\">1.4</span> + i * <span class=\"tok-num\">0.9</span>).<span class=\"tok-fn\">toFixed</span>(<span class=\"tok-num\">1</span>) }));", "<span class=\"tok-kw\">const</span> report = <span class=\"tok-kw\">await</span> Promise.<span class=\"tok-fn\">all</span>(jobs);", "console.<span class=\"tok-fn\">log</span>(<span class=\"tok-str\">&quot;Offline ES2024:&quot;</span>, JSON.<span class=\"tok-fn\">stringify</span>(report));"], "output": ["<span class=\"term-prompt\">&#9656;</span> JavaScript ES2024 &middot; app.js (Local)", "Offline ES2024: [{&quot;m&quot;:&quot;AST&quot;,&quot;ms&quot;:&quot;1.4&quot;},{&quot;m&quot;:&quot;WASM&quot;,&quot;ms&quot;:&quot;2.3&quot;},{&quot;m&quot;:&quot;SQLite&quot;,&quot;ms&quot;:&quot;3.2&quot;}]", "<span class=\"term-ok\">&#10003; Executed locally offline in 5.8 ms (Zero Network)</span>"]}, "lua": {"label": "workspace/ai_boss.lua — Lua 5.4.7 Offline", "status": "Lua 5.4.7 · Sub-Millisecond Native", "lines": ["<span class=\"tok-cmt\">-- Sub-ms Native Lua 5.4.7: &lt;const&gt;, Metatables &amp; Bitwise</span>", "<span class=\"tok-kw\">local</span> CRIT_MASK &lt;const&gt; = <span class=\"tok-num\">0x0F</span>", "<span class=\"tok-kw\">local</span> Unit = {}; Unit.__index = Unit", "<span class=\"tok-kw\">function</span> Unit.<span class=\"tok-fn\">new</span>(name, atk) <span class=\"tok-kw\">return</span> <span class=\"tok-fn\">setmetatable</span>({name=name, atk=atk}, Unit) <span class=\"tok-kw\">end</span>", "<span class=\"tok-kw\">local</span> boss = Unit.<span class=\"tok-fn\">new</span>(<span class=\"tok-str\">&quot;ObsidianGolem&quot;</span>, <span class=\"tok-num\">42</span>)", "<span class=\"tok-fn\">print</span>(string.<span class=\"tok-fn\">format</span>(<span class=\"tok-str\">&quot;%s dmg=%d flags=0x%X&quot;</span>, boss.name, boss.atk * <span class=\"tok-num\">2</span>, <span class=\"tok-num\">0x3A</span> &amp; CRIT_MASK))"], "output": ["<span class=\"term-prompt\">&#9656;</span> Lua 5.4.7 &middot; ai_boss.lua (Native)", "ObsidianGolem dmg=84 flags=0xA", "<span class=\"term-ok\">&#10003; Exit 0 &middot; 0.8 ms &middot; Native Lua 5.4.7 (cjson/lsqlite3 ready)</span>"]}, "html": {"label": "workspace/ui_card.html — HTML5 & CSS3 Local Preview", "status": "HTML5 / CSS3 · Local 127.0.0.1 DevTools", "lines": ["<span class=\"tok-cmt\">&lt;!-- Instant Offline HTML5/CSS3 Live Preview + DevTools --&gt;</span>", "&lt;<span class=\"tok-kw\">article</span> class=<span class=\"tok-str\">&quot;glass-card&quot;</span> data-theme=<span class=\"tok-str\">&quot;obsidian&quot;</span>&gt;", "  &lt;<span class=\"tok-kw\">h2</span>&gt;SuperCode Local Server&lt;/<span class=\"tok-kw\">h2</span>&gt;", "  &lt;<span class=\"tok-kw\">button</span> onclick=<span class=\"tok-str\">&quot;ping()&quot;</span>&gt;Inspect DOM &amp; Console&lt;/<span class=\"tok-kw\">button</span>&gt;", "&lt;/<span class=\"tok-kw\">article</span>&gt;", "&lt;<span class=\"tok-kw\">script</span>&gt;<span class=\"tok-kw\">const</span> ping = () =&gt; console.<span class=\"tok-fn\">log</span>(<span class=\"tok-str\">&quot;127.0.0.1 Live DOM Ready&quot;</span>);&lt;/<span class=\"tok-kw\">script</span>&gt;"], "output": ["<span class=\"term-prompt\">&#9656;</span> Local HTTP Server &middot; http://127.0.0.1:8080/ui_card.html", "GET /ui_card.html  200 OK  1.6 ms  (Mobile / Tablet / Desktop Viewport)", "[DevTools Console] 127.0.0.1 Live DOM Ready", "<span class=\"term-ok\">&#10003; Rendered offline with zero external dependencies</span>"]}, "sql": {"label": "workspace/schema.sql — Offline SQL Studio", "status": "SQL · Box Grid Mode", "lines": ["<span class=\"tok-kw\">CREATE TABLE</span> modules (id <span class=\"tok-kw\">INT</span>, name <span class=\"tok-kw\">TEXT</span>, ms <span class=\"tok-kw\">REAL</span>);", "<span class=\"tok-kw\">INSERT INTO</span> modules <span class=\"tok-kw\">VALUES</span> (<span class=\"tok-num\">1</span>, <span class=\"tok-str\">&#39;Smart Editor&#39;</span>, <span class=\"tok-num\">0.4</span>), (<span class=\"tok-num\">2</span>, <span class=\"tok-str\">&#39;GB Pager&#39;</span>, <span class=\"tok-num\">0.8</span>);", "<span class=\"tok-kw\">SELECT</span> id, name, ms, <span class=\"tok-fn\">RANK</span>() <span class=\"tok-kw\">OVER</span> (<span class=\"tok-kw\">ORDER BY</span> ms) <span class=\"tok-kw\">AS</span> rk <span class=\"tok-kw\">FROM</span> modules;"], "output": ["<span class=\"term-prompt\">sql&gt;</span> .mode box", "┌────┬──────────────┬─────┬────┐", "│ id │ name         │ ms  │ rk │", "├────┼──────────────┼─────┼────┤", "│ 1  │ Smart Editor │ 0.4 │ 1  │", "│ 2  │ GB Pager     │ 0.8 │ 2  │", "└────┴──────────────┴─────┴────┘", "<span class=\"term-info\">&#10003; 2 rows &middot; 0.7 ms</span>"]}, "php": {"label": "workspace/index.php — Live Web & Local PHP", "status": "PHP + SQLite · DevTools Ready", "lines": ["<span class=\"tok-kw\">&lt;?php</span>", "  $db = <span class=\"tok-kw\">new</span> <span class=\"tok-fn\">PDO</span>(<span class=\"tok-str\">&#39;sqlite::memory:&#39;</span>);", "  $ver = $db-&gt;<span class=\"tok-fn\">query</span>(<span class=\"tok-str\">&#39;SELECT sqlite_version()&#39;</span>)-&gt;<span class=\"tok-fn\">fetchColumn</span>();", "  <span class=\"tok-fn\">header</span>(<span class=\"tok-str\">&#39;Content-Type: application/json&#39;</span>);", "  <span class=\"tok-kw\">echo</span> <span class=\"tok-fn\">json_encode</span>([<span class=\"tok-str\">&#39;status&#39;</span> =&gt; <span class=\"tok-num\">200</span>, <span class=\"tok-str\">&#39;db&#39;</span> =&gt; $ver]);", "<span class=\"tok-kw\">?&gt;</span>"], "output": ["<span class=\"term-prompt\">[HTTP 200]</span> GET /index.php (2.4 ms &middot; application/json)", "{&quot;status&quot;:200,&quot;db&quot;:&quot;3.54&quot;}", "<span class=\"term-info\">[Web DevTools] 0 errors &middot; Mobile / Tablet / Desktop Ready</span>"]}, "git": {"label": "workspace/sync.sh — Shell, Git & SFTP", "status": "Shell · Git & SFTP Vault", "lines": ["<span class=\"tok-cmt\">#!/system/bin/sh</span>", "<span class=\"tok-kw\">echo</span> <span class=\"tok-str\">&quot;Branch: main | Ahead 1, Behind 0&quot;</span>", "<span class=\"tok-fn\">grep</span> -n <span class=\"tok-str\">&quot;TODO&quot;</span> src/*.py | <span class=\"tok-fn\">wc</span> -l", "<span class=\"tok-kw\">echo</span> <span class=\"tok-str\">&quot;Atomic SFTP sync verified.&quot;</span>"], "output": ["<span class=\"term-prompt\">$</span> sh sync.sh", "Branch: main | Ahead 1, Behind 0", "0", "Atomic SFTP sync verified.", "<span class=\"term-info\">&#10003; Exit 0 &middot; 4.2 ms</span>"]}};
    var currentTab = 'py';
    var runTimer = null;

    function renderWorkbench(tabKey, animateRun) {
      var sample = WORKBENCH_SAMPLES[tabKey] || WORKBENCH_SAMPLES['py'];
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
      if (codeBox) {
        var html = '';
        for (var l = 0; l < sample.lines.length; l++) {
          var activeCls = (l === sample.lines.length - 1) ? ' active-line' : '';
          html += '<div class="code-line' + activeCls + '"><span class="ln">' + (l + 1) + '</span><span class="code-content">' + sample.lines[l] + '</span></div>';
        }
        codeBox.innerHTML = html;
      }

      if (animateRun) {
        runWorkbenchSample();
      }
    }

    function runWorkbenchSample() {
      var sample = WORKBENCH_SAMPLES[currentTab] || WORKBENCH_SAMPLES['py'];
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

    function initNavigationAndSmartBar() {
      var menuBtn = document.getElementById('menuBtn');
      var drawer = document.getElementById('siteDrawer');
      var bar = document.getElementById('mobileBottomBar');
      var heroCta = document.getElementById('heroCta');
      var siteFooter = document.getElementById('siteFooter');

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
      if (menuBtn && drawer && menuBtn.getAttribute('data-sc-drawer-bound') !== '1') {
        menuBtn.setAttribute('data-sc-drawer-bound', '1');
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
          if (e.key === 'Escape') { setDrawer(false); }
        });
      }

      if (bar) {
        syncBar();
      }
    }

    function bootHome() {
      var tabBtns = document.querySelectorAll('.ide-tab, .wb-file');
      for (var i = 0; i < tabBtns.length; i++) {
        tabBtns[i].addEventListener('click', function () {
          renderWorkbench(this.getAttribute('data-tab'), true);
        });
      }
      var runBtn = document.getElementById('btn-run-sandbox');
      if (runBtn) { runBtn.addEventListener('click', function () { runWorkbenchSample(); }); }
      var closeTerm = document.getElementById('btn-close-term');
      if (closeTerm) {
        closeTerm.addEventListener('click', function () {
          var d = document.getElementById('ide-terminal-drawer');
          if (d) { d.classList.remove('is-open'); }
        });
      }
      initNavigationAndSmartBar();
      renderWorkbench('py', false);
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootHome);
    } else {
      bootHome();
    }
  })();
