import { MemorialElegyAudio } from './audio.js';
import {
  SITE_BASE_URL,
  LANG_META,
  SOURCES,
  UI_COPY,
  JUDICIAL_TRACKS,
  TIMELINE,
  LEGAL_LEVERS,
  RALLIES,
  OFFICIAL_PORTALS,
  REFLECTION_PROMPTS,
  CLOSING_STYLES,
  LETTER_CHANNELS,
  lookupStateByZip
} from './data.js';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const qLang = params.get('lang');
  if (qLang && UI_COPY[qLang]) return qLang;
  const htmlInitial = document.documentElement.dataset.initialLang;
  if (htmlInitial && UI_COPY[htmlInitial]) return htmlInitial;
  return 'zh-Hans';
}

const state = {
  lang: getInitialLang(),
  channel: 'court',
  subjectIdx: 0,
  closingIdx: 0,
  reverseModules: false,
  selectedModules: {},
  autoSwitchedForZip: false,
  detectedState: null,
  rallyRegion: 'all',
  rallyQuery: '',
  currentBar: null,
  lastSheetTrigger: null
};

// Initialize default checked argument modules per channel
Object.values(LETTER_CHANNELS).forEach((ch) => {
  state.selectedModules[ch.id] = new Set(
    ch.modules.filter((m) => m.defaultChecked).map((m) => m.id)
  );
});

const $ = (id) => document.getElementById(id);

let toastTimer = null;
function showToast(msg) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.classList.remove('show');
  }, 3000);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => copyFallback(text));
  }
  copyFallback(text);
  return Promise.resolve();
}

function copyFallback(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch (_) {}
  document.body.removeChild(ta);
}

function t(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[state.lang] || obj['zh-Hans'] || obj.en || '';
}

function renderCiteChips(sourceIds) {
  return (sourceIds || [])
    .map((id) => {
      const src = SOURCES[id];
      if (!src) return '';
      return `<button type="button" class="cite-btn" data-source-id="${escapeHtml(id)}" aria-label="Verify source: ${escapeHtml(src.org)}">${escapeHtml(src.chip)}</button>`;
    })
    .join('');
}

/* ==========================================================================
   Audio Engine Integration (Muted-First + Visibility Guard)
   ========================================================================== */
const elegyAudio = new MemorialElegyAudio({
  onPlayStateChange: (playing) => {
    document.body.classList.toggle('audio-playing', playing);
    syncAudioControls(playing, false);
  },
  onBarChange: (idx, bar) => {
    state.currentBar = { idx, bar };
    syncAudioControls(true, false);
  },
  onBackgroundPause: () => {
    syncAudioControls(false, true);
  }
});

function syncAudioControls(playing, fromBackground) {
  const copy = UI_COPY[state.lang];
  const heroBtn = $('heroCandleBtn');
  const pillBtn = $('topAudioBtn');
  const pillText = $('topAudioText');
  const statusEl = $('audioStatusLine');

  if (heroBtn) {
    const lbl = $('heroCandleText');
    if (lbl) lbl.textContent = playing ? copy.btnCandleOn : copy.btnCandleOff;
    else heroBtn.textContent = playing ? copy.btnCandleOn : copy.btnCandleOff;
    heroBtn.setAttribute('aria-pressed', String(playing));
  }
  if (pillBtn) {
    pillBtn.setAttribute('aria-pressed', String(playing));
  }
  if (pillText) {
    pillText.textContent = playing ? copy.audioPillOn : copy.audioPillOff;
  }
  if (statusEl) {
    statusEl.classList.toggle('is-active', playing);
    if (playing && state.currentBar) {
      const { idx, bar } = state.currentBar;
      const mood = state.lang === 'en' ? bar.moodEn : (state.lang === 'zh-Hant' ? bar.moodHant : bar.moodZh);
      statusEl.textContent = `${copy.audioPlayingPrefix}${bar.chord} · ${mood} (${idx + 1}/8)`;
    } else if (playing) {
      statusEl.textContent = `${copy.audioPlayingPrefix}Dm(add9) · 50 BPM`;
    } else if (fromBackground || elegyAudio.pausedByBackground) {
      statusEl.textContent = copy.audioBgPaused;
    } else {
      statusEl.textContent = copy.audioMutedNote;
    }
  }
}

async function handleAudioToggle() {
  if (!MemorialElegyAudio.isSupported()) {
    showToast(UI_COPY[state.lang].toasts.noWebAudio);
    return;
  }
  await elegyAudio.toggleVigilAudio();
}

/* ==========================================================================
   Verified Citation Bottom Sheet Drawer
   ========================================================================== */
function openSourceSheet(sourceId, triggerEl) {
  const src = SOURCES[sourceId];
  if (!src) return;
  state.lastSheetTrigger = triggerEl || null;

  $('sheetOrg').textContent = `${src.org} · ${src.date}`;
  $('sheetTitle').textContent = src.title;
  $('sheetQuote').textContent = src.quote;
  $('sheetSummary').textContent = t(src.summary);
  const link = $('sheetLink');
  link.href = src.url;
  link.textContent = UI_COPY[state.lang].sheetOpenSource;

  const backdrop = $('citationSheet');
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  $('sheetCloseBtn').focus();
}

function closeSourceSheet() {
  const backdrop = $('citationSheet');
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  if (state.lastSheetTrigger && typeof state.lastSheetTrigger.focus === 'function') {
    state.lastSheetTrigger.focus();
  }
}

/* ==========================================================================
   Core Section Renderers
   ========================================================================== */
function renderStaticCopy() {
  const copy = UI_COPY[state.lang];
  const meta = LANG_META[state.lang];

  document.documentElement.lang = meta.htmlLang;
  document.body.dataset.lang = state.lang;
  document.title = meta.title;

  $('brandLabel').textContent = meta.brand;
  $('heroKicker').textContent = copy.kicker;
  $('heroTitle').textContent = copy.heroTitle;
  $('heroLead').textContent = copy.heroLead;
  const jumpLbl = $('heroJumpText');
  if (jumpLbl) jumpLbl.textContent = copy.btnJumpLetter;
  else $('heroJumpBtn').textContent = copy.btnJumpLetter;

  // Language buttons aria-pressed
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.setLang === state.lang));
  });

  // Metrics
  $('metricsGrid').innerHTML = copy.metrics
    .map(
      (m) => `
      <div class="metric-card">
        <span class="metric-val">${escapeHtml(m.val)}</span>
        <span class="metric-label">${escapeHtml(m.label)}</span>
      </div>`
    )
    .join('');

  // Memorial prose
  $('secMemorialEyebrow').textContent = copy.secMemorialEyebrow;
  $('secMemorialTitle').textContent = copy.secMemorialTitle;
  $('memorialProse').innerHTML = copy.memorialParagraphs
    .map((p, idx) => {
      const cites =
        idx === 0
          ? renderCiteChips(['capac_house', 'cbs_priors'])
          : idx === 1
          ? renderCiteChips(['guardian_dec10', 'cbs_priors'])
          : renderCiteChips(['ap_death', 'cbs_family', 'taaf_lep']);
      return `<p>${escapeHtml(p)} ${cites}</p>`;
    })
    .join('');
  $('familyQuoteText').textContent = copy.familyQuote;
  $('familyQuoteAuthor').innerHTML = `${escapeHtml(copy.familyQuoteAuthor)} ${renderCiteChips(['time_dec08'])}`;
  $('minorComplianceBanner').innerHTML = copy.minorComplianceBanner;

  // Section headings
  $('secTracksEyebrow').textContent = copy.secTracksEyebrow;
  $('secTracksTitle').textContent = copy.secTracksTitle;
  $('secTracksIntro').textContent = copy.secTracksIntro;

  $('secTimelineEyebrow').textContent = copy.secTimelineEyebrow;
  $('secTimelineTitle').textContent = copy.secTimelineTitle;
  $('secTimelineIntro').textContent = copy.secTimelineIntro;

  $('secGfmEyebrow').textContent = copy.secGfmEyebrow;
  $('secGfmTitle').textContent = copy.secGfmTitle;
  $('secGfmDesc').textContent = copy.secGfmDesc;
  $('gfmBtn').textContent = copy.gfmBtn;
  $('gfmLblOrg').textContent = copy.gfmLabels.organizer;
  $('gfmLblRaised').textContent = copy.gfmLabels.raised;
  $('gfmLblPath').textContent = copy.gfmLabels.path;
  $('scamList').innerHTML = copy.scamWarnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('');

  $('ctaEyebrow').textContent = copy.ctaEyebrow;
  $('ctaTitle').textContent = copy.ctaTitle;
  $('ctaBody').textContent = copy.ctaBody;
  $('secLeversTitle').textContent = copy.secLeversTitle;
  $('secLeversIntro').textContent = copy.secLeversIntro;

  // Builder labels
  $('secBuilderEyebrow').textContent = copy.secBuilderEyebrow;
  $('secBuilderTitle').textContent = copy.secBuilderTitle;
  $('secBuilderIntro').textContent = copy.secBuilderIntro;
  $('privacyPill').textContent = copy.privacyPill;
  $('step1Title').textContent = copy.step1Title;
  $('lblName').textContent = copy.lblName;
  $('inputName').placeholder = copy.phName;
  $('lblZip').textContent = copy.lblZip;
  $('inputZip').placeholder = copy.phZip;
  $('lblCity').textContent = copy.lblCity;
  $('inputCity').placeholder = copy.phCity;
  $('lblAddress').textContent = copy.lblAddress;
  $('inputAddress').placeholder = copy.phAddress;
  $('lblEmail').textContent = copy.lblEmail;
  $('inputEmail').placeholder = copy.phEmail;
  $('lblLawmaker').textContent = copy.lblLawmaker;
  $('inputLawmaker').placeholder = copy.phLawmaker;
  $('step2Title').textContent = copy.step2Title;
  $('step3Title').textContent = copy.step3Title;
  $('step3Hint').textContent = copy.step3Hint;
  $('inputReflection').placeholder = copy.phReflection;
  $('step4Title').textContent = copy.step4Title;
  $('step5Title').textContent = copy.step5Title;
  $('shuffleBtn').textContent = copy.btnShuffle;
  $('consentLabelText').textContent = copy.consentText;
  $('btnCopyLetter').textContent = copy.btnCopy;
  $('btnMailtoLetter').textContent = copy.btnMailto;
  $('btnPortalLetter').textContent = copy.btnPortal;

  // Rallies
  $('secRalliesEyebrow').textContent = copy.secRalliesEyebrow;
  $('secRalliesTitle').textContent = copy.secRalliesTitle;
  $('secRalliesIntro').textContent = copy.secRalliesIntro;
  $('filterAll').textContent = copy.filterAll;
  $('filterEast').textContent = copy.filterEast;
  $('filterWest').textContent = copy.filterWest;
  $('filterMidSouth').textContent = copy.filterMidSouth;
  $('rallySearch').placeholder = copy.phRallySearch;
  $('ucaMasterBtn').textContent = copy.ucaMasterBtn;

  // Portals & Sources & Legal Footer
  $('secPortalsEyebrow').textContent = copy.secPortalsEyebrow;
  $('secPortalsTitle').textContent = copy.secPortalsTitle;
  $('secSourcesEyebrow').textContent = copy.secSourcesEyebrow;
  $('secSourcesTitle').textContent = copy.secSourcesTitle;
  $('secSourcesIntro').textContent = copy.secSourcesIntro;

  $('legalFooterTitle').textContent = copy.legalFooterTitle;
  $('legalGrid').innerHTML = copy.legalCards
    .map(
      (c) => `
      <article class="legal-card">
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.body)}</p>
      </article>`
    )
    .join('');
  $('colophonLeft').textContent = copy.colophonLeft;
  $('colophonRight').textContent = copy.colophonRight;

  // Thumb bar & desktop share
  const rallyText = $('thumbRallyText');
  if (rallyText) rallyText.textContent = copy.thumbRally;
  else $('thumbRally').textContent = copy.thumbRally;
  const letterText = $('thumbLetterText');
  if (letterText) letterText.textContent = copy.thumbLetter;
  else $('thumbLetter').textContent = copy.thumbLetter;
  $('thumbShare').textContent = copy.thumbShare;
  const topShareText = $('topShareText');
  if (topShareText) topShareText.textContent = copy.thumbShare;
  $('sheetCloseBtn').setAttribute('aria-label', copy.sheetClose);

  syncAudioControls(elegyAudio.isPlaying, elegyAudio.pausedByBackground);
}

function renderTracks() {
  $('tracksGrid').innerHTML = JUDICIAL_TRACKS.map(
    (tr) => `
    <article class="track-card${tr.alert ? ' track-alert' : ''}${tr.wide ? ' track-wide' : ''}">
      <span class="track-badge ${escapeHtml(tr.badgeClass)}">${escapeHtml(t(tr.badge))}</span>
      <h3>${escapeHtml(t(tr.title))}</h3>
      <div class="track-meta">${escapeHtml(tr.meta)}</div>
      <p>${escapeHtml(t(tr.body))}</p>
      ${tr.rumor ? `<div class="rumor-box">${t(tr.rumor)}</div>` : ''}
      <div class="tl-cites">${renderCiteChips(tr.cites)}</div>
    </article>`
  ).join('');
}

function renderTimeline() {
  $('timelineList').innerHTML = TIMELINE.map(
    (item) => `
    <article class="tl-item${item.upcoming ? ' tl-upcoming' : ''}">
      <div class="tl-date">${escapeHtml(item.date)}</div>
      <h3 class="tl-title">${escapeHtml(t(item.title))}</h3>
      <p class="tl-body">${escapeHtml(t(item.body))}</p>
      <div class="tl-cites">${renderCiteChips(item.cites)}</div>
      ${item.note ? `<div class="tl-note">${escapeHtml(t(item.note))}</div>` : ''}
    </article>`
  ).join('');
}

function renderLevers() {
  $('leversGrid').innerHTML = LEGAL_LEVERS.map(
    (lv) => `
    <article class="lever-card">
      <div class="lever-num">${escapeHtml(t(lv.num))}</div>
      <h3>${escapeHtml(t(lv.title))}</h3>
      <div class="statute-chips">
        ${lv.statutes.map((s) => `<span class="statute-chip">${escapeHtml(s)}</span>`).join('')}
      </div>
      <p>${escapeHtml(t(lv.desc))}</p>
      <div class="lever-contacts">
        ${t(lv.contacts)}
        <div class="lever-link-row">
          ${lv.links
            .map((lk) => {
              const href = state.lang === 'en' && lk.urlEn ? lk.urlEn : lk.url;
              return `<a class="mini-link" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t(lk.label))}</a>`;
            })
            .join('')}
        </div>
      </div>
    </article>`
  ).join('');
}

function renderRallies() {
  const q = state.rallyQuery.trim().toLowerCase();
  const filtered = RALLIES.filter((r) => {
    if (state.rallyRegion !== 'all' && r.region !== state.rallyRegion) return false;
    if (!q) return true;
    const hay = `${t(r.city)} ${r.city.en} ${r.loc} ${t(r.org)}`.toLowerCase();
    return hay.includes(q);
  });

  if (!filtered.length) {
    const emptyMsg =
      state.lang === 'en'
        ? 'No matching city in the highlight list — tap the UCA 71+ City Directory button below to search all nationwide sites.'
        : state.lang === 'zh-Hant'
        ? '精選列表未檢索到該城市，請點擊下方 UCA 全美 71+ 城市總表查詢更多場次。'
        : '精选列表未检索到该城市，请点击下方 UCA 全美 71+ 城市总表查询更多场次。';
    $('rallyGrid').innerHTML = `<div class="parchment-card">${escapeHtml(emptyMsg)}</div>`;
    return;
  }

  $('rallyGrid').innerHTML = filtered
    .map(
      (r) => `
      <article class="rally-card${r.featured ? ' rally-featured' : ''}">
        <h3 class="rally-city">${escapeHtml(t(r.city))}</h3>
        <div class="rally-time">${escapeHtml(r.time)}</div>
        <div class="rally-loc">${escapeHtml(r.loc)}</div>
        <div class="rally-org">${escapeHtml(t(r.org))}</div>
        ${r.alert ? `<div class="rally-alert">${escapeHtml(t(r.alert))}</div>` : ''}
      </article>`
    )
    .join('');
}

function renderPortalsAndSources() {
  $('portalsGrid').innerHTML = OFFICIAL_PORTALS.map((p) => {
    const href = state.lang === 'en' && p.urlEn ? p.urlEn : p.url;
    return `
      <a class="portal-card" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">
        <div>
          <strong>${escapeHtml(t(p.title))}</strong>
          <span>${escapeHtml(t(p.desc))}</span>
        </div>
        <span class="portal-arrow" aria-hidden="true">&rarr;</span>
      </a>`;
  }).join('');

  $('sourcesGrid').innerHTML = Object.values(SOURCES)
    .map(
      (s) => `
      <article class="source-item">
        <div class="source-org">${escapeHtml(s.org)} · ${escapeHtml(s.date)}</div>
        <a class="source-title" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.title)} ↗</a>
        <p class="source-summary">${escapeHtml(t(s.summary))}</p>
      </article>`
    )
    .join('');
}

/* ==========================================================================
   5-Step Anti-Deduplication Constituent Letter Builder
   ========================================================================== */
function renderReflectionPrompts() {
  $('promptChips').innerHTML = REFLECTION_PROMPTS.map(
    (p, idx) =>
      `<button type="button" class="prompt-chip" data-prompt-idx="${idx}">${escapeHtml(t(p.label))}</button>`
  ).join('');
}

function renderChannelTabs() {
  const recommendedId = state.detectedState
    ? state.detectedState.abbr === 'NY'
      ? 'ny_legislature'
      : 'federal'
    : null;

  $('channelTabs').innerHTML = Object.values(LETTER_CHANNELS)
    .map((ch) => {
      const isActive = ch.id === state.channel;
      const isRec = ch.id === recommendedId;
      return `
        <button type="button"
                class="channel-tab${isActive ? ' active' : ''}${isRec ? ' recommended' : ''}"
                data-channel="${escapeHtml(ch.id)}"
                aria-pressed="${isActive}">
          <strong>${escapeHtml(t(ch.tabTitle))}</strong>
          <span>${escapeHtml(t(ch.tabSub))}</span>
        </button>`;
    })
    .join('');

  // Show lawmaker input cleanly when Channel 4 (Federal) is active
  const lmField = $('lawmakerFieldWrap');
  if (lmField) {
    lmField.style.display = state.channel === 'federal' ? 'flex' : 'none';
  }
}

function renderModulesForChannel() {
  const ch = LETTER_CHANNELS[state.channel];
  const checkedSet = state.selectedModules[ch.id];

  $('modulesList').innerHTML = ch.modules
    .map((m) => {
      const checked = checkedSet.has(m.id);
      return `
        <label class="mod-item">
          <input type="checkbox" data-mod-id="${escapeHtml(m.id)}" ${checked ? 'checked' : ''}>
          <span>
            <span class="mod-title">${escapeHtml(t(m.label))}</span>
            <span class="mod-cite">${escapeHtml(m.cite)}</span>
          </span>
        </label>`;
    })
    .join('');
}

function updateZipStatusUI() {
  const box = $('zipStatusBox');
  const rawZip = $('inputZip').value.trim();
  const st = lookupStateByZip(rawZip);
  state.detectedState = st;

  box.className = 'zip-status';
  if (!rawZip) {
    box.textContent = UI_COPY[state.lang].zipPromptDefault;
    return;
  }
  if (!st) {
    box.textContent =
      state.lang === 'en'
        ? 'Enter a complete 5-digit U.S. ZIP Code (e.g., 11220 for Brooklyn, NY or 97086 for Happy Valley, OR).'
        : state.lang === 'zh-Hant'
        ? '請輸入完整的 5 位美國郵遞區號（例如紐約 11220 或俄勒岡 97086）。'
        : '请输入完整的 5 位美国邮编（例如纽约 11220 或俄勒冈 97086）。';
    return;
  }

  if (st.abbr === 'NY') {
    box.classList.add('is-ny');
    box.textContent =
      state.lang === 'en'
        ? `✓ Detected New York (NY · ZIP ${rawZip}): Channel ③ (Gov. Hochul & Albany Legislature) is unlocked for your district, alongside Channels ① (OCA/CJC) & ② (Brooklyn DA / NYC Law Dept).`
        : state.lang === 'zh-Hant'
        ? `✓ 已識別紐約州選民（NY · ${rawZip}）：已為您高亮推薦通道 ③（州長與奧爾巴尼州議會修法），同時可直接遞交通道 ①（法院行政層）與 ②（檢方）。`
        : `✓ 已识别纽约州选民（NY · ${rawZip}）：已为您高亮推荐通道 ③（州长与奥尔巴尼州议会修法），同时可直接递交通道 ①（法院行政层）与 ②（检方）。`;
    if (!state.autoSwitchedForZip && state.channel === 'federal') {
      state.channel = 'ny_legislature';
      state.autoSwitchedForZip = true;
      renderModulesForChannel();
    }
  } else {
    box.classList.add('is-outstate');
    const orNote =
      st.abbr === 'OR'
        ? state.lang === 'en'
          ? ' (Oregon Senators: Ron Wyden & Jeff Merkley; House: Rep. Maxine Dexter [OR-03] / Rep. Janelle Bynum [OR-05])'
          : '（俄勒冈州联邦参议员：Ron Wyden、Jeff Merkley；众议员如 Maxine Dexter [OR-03] / Janelle Bynum [OR-05]）'
        : '';
    box.textContent =
      state.lang === 'en'
        ? `✓ Detected ${st.name} (${st.abbr} · ZIP ${rawZip}): Out-of-state ZIP detected — Channel ④ (Your U.S. Senators & House Rep for FTA / DOJ Title VI oversight) carries highest legislative weight${orNote}. Channels ① & ② also accept public-record filings.`
        : state.lang === 'zh-Hant'
        ? `✓ 已識別外州選民（${st.name} ${st.abbr} · ${rawZip}）：已自動推薦通道 ④（致您本州聯邦參眾議員，撬動 FTA 與 DOJ Title VI 聯邦監督）${orNote}；通道 ① 與 ② 亦接受公開紀錄陳情。`
        : `✓ 已识别外州选民（${st.name} ${st.abbr} · ${rawZip}）：已自动推荐通道 ④（致您本州联邦参众议员，撬动 FTA 与 DOJ Title VI 联邦监督）${orNote}；通道 ① 与 ② 亦接受公开记录陈情。`;
    if (!state.autoSwitchedForZip && state.channel === 'ny_legislature') {
      state.channel = 'federal';
      state.autoSwitchedForZip = true;
      renderModulesForChannel();
    }
  }
}

function updateReflectionCounter() {
  const val = $('inputReflection').value.trim();
  const len = val.length;
  const badge = $('reflectionCount');
  const note = $('reflectionNote');
  badge.textContent = `${len} / 60–250`;
  badge.className = 'counter-badge ' + (len >= 60 && len <= 450 ? 'ok' : 'warn');
  if (len < 60) {
    note.textContent =
      state.lang === 'en'
        ? `Add ${60 - len} more characters so CRM systems register your letter as unique.`
        : state.lang === 'zh-Hant'
        ? `還需補充 ${60 - len} 字元，以打破政務信箱批量折疊。`
        : `还需补充 ${60 - len} 字符，以打破政务信箱批量折叠。`;
  } else {
    note.textContent =
      state.lang === 'en'
        ? '✓ Unique personal voice ready (injected as Paragraph 2).'
        : state.lang === 'zh-Hant'
        ? '✓ 個人心聲字數已達標（將自動置入正文第 2 段）。'
        : '✓ 个人心声字数已达标（将自动置入正文第 2 段）。';
  }
}

function buildLetterPayload() {
  const ch = LETTER_CHANNELS[state.channel];
  const fullName = $('inputName').value.trim() || '[Your Full Name]';
  const rawZip = $('inputZip').value.trim();
  const zip = /^\d{5}$/.test(rawZip) ? rawZip : rawZip || '[5-Digit ZIP]';
  const st = state.detectedState;
  const stateAbbr = st ? st.abbr : ch.id === 'ny_legislature' ? 'NY' : '[State]';
  const city = $('inputCity').value.trim() || '[Your City]';
  const address = $('inputAddress').value.trim();
  const email = $('inputEmail').value.trim();
  const lawmaker = $('inputLawmaker').value.trim() || '[Last Name]';
  const reflection =
    $('inputReflection').value.trim() ||
    '[Insert 1–2 authentic sentences in your own words explaining why safe transit, equal protection, and impartial courts matter to you.]';

  const replaceVars = (str) =>
    str
      .replace(/\{\{ZIP\}\}/g, zip)
      .replace(/\{\{CITY\}\}/g, city)
      .replace(/\{\{STATE\}\}/g, stateAbbr)
      .replace(/\{\{LAWMAKER\}\}/g, lawmaker);

  const subject = replaceVars(ch.subjects[state.subjectIdx % ch.subjects.length]);
  const salutation = replaceVars(ch.salutation);
  const opening = replaceVars(ch.opening);

  const checkedSet = state.selectedModules[ch.id];
  let activeMods = ch.modules.filter((m) => checkedSet.has(m.id));
  if (state.reverseModules && activeMods.length > 1) {
    // Rotate order slightly (keep Mod-1A first on court channel so presumption-of-innocence anchor always leads!)
    if (ch.id === 'court' && activeMods[0].id === 'Mod-1A') {
      activeMods = [activeMods[0], ...activeMods.slice(1).reverse()];
    } else {
      activeMods = [...activeMods].reverse();
    }
  }

  const closing = CLOSING_STYLES[state.closingIdx % CLOSING_STYLES.length];
  const sigLines = [fullName];
  if (address) {
    sigLines.push(`${address}, ${city}, ${stateAbbr} ${zip}`);
  } else {
    sigLines.push(`${city}, ${stateAbbr} ${zip}`);
  }
  if (email) {
    sigLines.push(email);
  }

  const paragraphs = [
    salutation,
    opening,
    reflection,
    ...activeMods.map((m) => m.text),
    `${closing}\n${sigLines.join('\n')}`
  ];

  const body = paragraphs.join('\n\n');
  return { ch, subject, body, fullText: `Subject: ${subject}\n\n${body}` };
}

function renderLetterPreview() {
  const { ch, fullText } = buildLetterPayload();
  $('letterPreview').textContent = fullText;
  $('deliveryHint').textContent = t(ch.deliveryHint);

  const mailtoBtn = $('btnMailtoLetter');
  if (ch.emailTo) {
    mailtoBtn.style.display = 'inline-flex';
  } else {
    mailtoBtn.style.display = 'none';
  }
}

function validateBeforeDelivery() {
  const toasts = UI_COPY[state.lang].toasts;
  const errEl = $('validationMsg');
  errEl.textContent = '';

  const name = $('inputName').value.trim();
  const city = $('inputCity').value.trim();
  const zip = $('inputZip').value.trim();
  const reflection = $('inputReflection').value.trim();
  const checkedCount = state.selectedModules[state.channel].size;
  const consented = $('consentCheckbox').checked;

  if (!name || !city) {
    errEl.textContent = toasts.needNameCity;
    ($(!name ? 'inputName' : 'inputCity')).focus();
    return false;
  }
  if (!/^\d{5}$/.test(zip) || !lookupStateByZip(zip)) {
    errEl.textContent = toasts.needZip;
    $('inputZip').focus();
    return false;
  }
  if (reflection.length < 60) {
    errEl.textContent = toasts.needReflection;
    $('inputReflection').focus();
    return false;
  }
  if (REFLECTION_PROMPTS.some((p) => p.starter.trim() === reflection)) {
    errEl.textContent = toasts.editStarter;
    $('inputReflection').focus();
    return false;
  }
  if (checkedCount < 1) {
    errEl.textContent = toasts.needModule;
    return false;
  }
  if (!consented) {
    errEl.textContent = toasts.needConsent;
    $('consentCheckbox').focus();
    return false;
  }
  return true;
}

/* ==========================================================================
   Share & Language Switching
   ========================================================================== */
function getShareUrl() {
  const meta = LANG_META[state.lang];
  return `${SITE_BASE_URL}${meta.path}`;
}

function handleShare() {
  const meta = LANG_META[state.lang];
  const url = getShareUrl();
  if (navigator.share) {
    navigator
      .share({
        title: meta.shareTitle,
        text: meta.shareText,
        url
      })
      .catch(() => {});
  } else {
    copyText(`${meta.shareTitle}\n${meta.shareText}\n${url}`).then(() => {
      showToast(UI_COPY[state.lang].toasts.shared);
    });
  }
}

function switchLanguage(nextLang) {
  if (!UI_COPY[nextLang] || nextLang === state.lang) return;
  state.lang = nextLang;

  // Sync URL cleanly when served over http/https without reloading
  try {
    if (window.location.protocol.startsWith('http') && window.location.pathname.includes('/jacky-liang-memorial')) {
      const targetPath = `/jacky-liang-memorial${LANG_META[nextLang].path}`;
      window.history.replaceState({}, '', targetPath + window.location.hash);
    }
  } catch (_) {}

  renderAll();
}

function renderAll() {
  renderStaticCopy();
  renderTracks();
  renderTimeline();
  renderLevers();
  renderReflectionPrompts();
  updateZipStatusUI();
  renderChannelTabs();
  renderModulesForChannel();
  updateReflectionCounter();
  renderLetterPreview();
  renderRallies();
  renderPortalsAndSources();
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
function bindEvents() {
  // Language segmented buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchLanguage(btn.dataset.setLang));
  });

  // Audio controls
  $('heroCandleBtn').addEventListener('click', handleAudioToggle);
  $('topAudioBtn').addEventListener('click', handleAudioToggle);

  // Delegated citation drawer clicks anywhere on page
  document.body.addEventListener('click', (ev) => {
    const citeBtn = ev.target.closest('.cite-btn');
    if (citeBtn) {
      openSourceSheet(citeBtn.dataset.sourceId, citeBtn);
      return;
    }

    const chBtn = ev.target.closest('.channel-tab');
    if (chBtn) {
      state.channel = chBtn.dataset.channel;
      renderChannelTabs();
      renderModulesForChannel();
      renderLetterPreview();
      return;
    }

    const promptBtn = ev.target.closest('.prompt-chip');
    if (promptBtn) {
      const p = REFLECTION_PROMPTS[Number(promptBtn.dataset.promptIdx)];
      if (p) {
        $('inputReflection').value = p.starter;
        updateReflectionCounter();
        renderLetterPreview();
        $('inputReflection').focus();
      }
      return;
    }
  });

  // Bottom sheet dismiss
  $('sheetCloseBtn').addEventListener('click', closeSourceSheet);
  $('citationSheet').addEventListener('click', (ev) => {
    if (ev.target === $('citationSheet')) closeSourceSheet();
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && $('citationSheet').classList.contains('open')) {
      closeSourceSheet();
    }
  });

  // Form inputs (in-memory only!)
  ['inputName', 'inputCity', 'inputAddress', 'inputEmail', 'inputLawmaker'].forEach((id) => {
    $(id).addEventListener('input', () => {
      $('validationMsg').textContent = '';
      renderLetterPreview();
    });
  });

  $('inputZip').addEventListener('input', () => {
    $('validationMsg').textContent = '';
    state.autoSwitchedForZip = false;
    updateZipStatusUI();
    renderChannelTabs();
    renderLetterPreview();
  });

  $('inputReflection').addEventListener('input', () => {
    $('validationMsg').textContent = '';
    updateReflectionCounter();
    renderLetterPreview();
  });

  $('modulesList').addEventListener('change', (ev) => {
    const cb = ev.target.closest('input[type="checkbox"]');
    if (!cb) return;
    const set = state.selectedModules[state.channel];
    if (cb.checked) set.add(cb.dataset.modId);
    else set.delete(cb.dataset.modId);
    $('validationMsg').textContent = '';
    renderLetterPreview();
  });

  $('consentCheckbox').addEventListener('change', () => {
    $('validationMsg').textContent = '';
  });

  // Shuffle subject / closing / paragraph order
  $('shuffleBtn').addEventListener('click', () => {
    state.subjectIdx = (state.subjectIdx + 1) % 3;
    state.closingIdx = (state.closingIdx + 1) % CLOSING_STYLES.length;
    state.reverseModules = !state.reverseModules;
    renderLetterPreview();
    showToast(UI_COPY[state.lang].toasts.shuffled);
  });

  // Delivery buttons
  $('btnCopyLetter').addEventListener('click', () => {
    if (!validateBeforeDelivery()) return;
    const { fullText } = buildLetterPayload();
    copyText(fullText).then(() => showToast(UI_COPY[state.lang].toasts.copied));
  });

  $('btnMailtoLetter').addEventListener('click', () => {
    if (!validateBeforeDelivery()) return;
    const { ch, subject, body } = buildLetterPayload();
    if (!ch.emailTo) return;
    const href = `mailto:${ch.emailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  });

  $('btnPortalLetter').addEventListener('click', () => {
    if (!validateBeforeDelivery()) return;
    const { ch, fullText } = buildLetterPayload();
    copyText(fullText).then(() => {
      showToast(UI_COPY[state.lang].toasts.copiedAndOpen);
      window.open(ch.portalUrl, '_blank', 'noopener,noreferrer');
    });
  });

  // Rally filters & search
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.rallyRegion = btn.dataset.region;
      document.querySelectorAll('.filter-pill').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderRallies();
    });
  });

  $('rallySearch').addEventListener('input', (ev) => {
    state.rallyQuery = ev.target.value;
    renderRallies();
  });

  // Share buttons (mobile thumb bar + desktop top bar)
  $('thumbShare').addEventListener('click', handleShare);
  const topShare = $('topShareBtn');
  if (topShare) topShare.addEventListener('click', handleShare);
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  bindEvents();
});
