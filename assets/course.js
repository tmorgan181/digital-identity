// Digital Identity — shared course logic
// Progress persists in localStorage only. Nothing here talks to a network.

const MODULES = [
  { id: '01', file: '01-how-it-works.html', title: 'How the Internet Actually Works',
    hook: 'Nothing you use for free is free. Find out who’s paying, and why it’s you.' },
  { id: '02', file: '02-algorithms.html', title: 'Algorithms and Attention',
    hook: 'Your feed isn’t showing you the world. It’s showing you whatever keeps your thumb still.' },
  { id: '03', file: '03-identity.html', title: 'Identity Online',
    hook: 'You have two identities online. You only built one of them.' },
  { id: '04', file: '04-manipulation.html', title: 'Manipulation Tactics',
    hook: 'Every con follows a script. Once you’ve seen the script, you can’t unsee it.' },
  { id: '05', file: '05-scams.html', title: 'Scams and Financial Fraud',
    hook: 'Scam operations are businesses with quotas. Here’s how the business works.' },
  { id: '06', file: '06-ai-terrain.html', title: 'AI — The New Terrain',
    hook: 'The voice on the phone sounds exactly like someone you love. That used to mean something.' },
  { id: '07', file: '07-communities.html', title: 'Online Communities and Radicalization',
    hook: 'Nobody joins an extreme community on day one. Here’s what day one actually looks like.' },
  { id: '08', file: '08-sex-internet.html', title: 'Sex, Porn, and the Internet',
    hook: 'What you’re watching was produced. What it teaches you to expect wasn’t.' },
  { id: '09', file: '09-your-data.html', title: 'Your Data, Your Rights',
    hook: 'You clicked agree. Here’s what you actually agreed to.' },
  { id: '10', file: '10-your-code.html', title: 'Your Own Code',
    hook: 'No one’s handing you rules this time. You write them.' },
];

const TOOLS = [
  { file: 'facebook-viewer.html', title: 'Facebook Data Viewer' },
  { file: 'footprint-checker.html', title: 'Footprint Checker' },
  { file: 'threat-quiz.html', title: 'Threat Level Quiz' },
];

// Per-theme badge color sequences — same 10-slot rotation, but each palette
// gets hues that actually belong to it (earthy for grounded, laser-bright for
// neon, phosphor green/amber/cyan for terminal) instead of one fixed rainbow.
const MODULE_COLOR_SETS = {
  grounded: ['#b3524f', '#b3814f', '#a3b34f', '#63b34f', '#4fb389', '#4fa8b3', '#4f7ab3', '#634fb3', '#9b4fb3', '#b34f8f'],
  neon:     ['#ff2d55', '#ff8c1a', '#c6ff1a', '#39ff6a', '#14ffb3', '#14e0ff', '#1a7bff', '#7a3cff', '#c93cff', '#ff3cc9'],
  terminal: ['#1f8f3a', '#b3860f', '#0f8f8f', '#2fae4a', '#8f6a0f', '#0f9f9f', '#145c24', '#a37a1a', '#1a7a7a', '#3fae5f'],
};

function moduleColor(id) {
  const idx = MODULES.findIndex(m => m.id === id);
  const set = MODULE_COLOR_SETS[getTheme()] || MODULE_COLOR_SETS.grounded;
  return set[idx] || '#8a8a8a';
}

function refreshIconBadgeColors() {
  document.querySelectorAll('.icon-badge[data-module-id]').forEach(el => {
    el.style.background = moduleColor(el.dataset.moduleId);
  });
}

const MODULE_ICONS = {
  '01': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v5c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/><path d="M5 11v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5"/></svg>',
  '02': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  '03': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9c0-3 2-6 8-6s8 3 8 6-1 5-2 6c-1.5 1.5-2 4-2 4s-1-2-4-2-4 2-4 2-.5-2.5-2-4c-1-1-2-3-2-6Z"/><circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/></svg>',
  '04': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16"/><path d="M7 4l3 9"/><path d="M17 4l-3 9"/><circle cx="12" cy="17" r="3.2"/></svg>',
  '05': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v9"/><circle cx="9" cy="3" r="1.3" fill="currentColor" stroke="none"/><path d="M9 12a4 4 0 1 0 -4-4"/><path d="M13 15l7 4-3-8"/></svg>',
  '06': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/></svg>',
  '07': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7.7 7.5L10.5 16M16.3 7.5L13.5 16M8.2 6h7.6"/></svg>',
  '08': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/></svg>',
  '09': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z"/><path d="M9.5 12l1.8 1.8 3.2-3.6"/></svg>',
  '10': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15 9l-4 2-2 4 4-2 2-4Z"/></svg>',
};

const TOOL_ICONS = {
  'facebook-viewer.html': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>',
  'footprint-checker.html': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/></svg>',
  'threat-quiz.html': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z"/><path d="M10.3 9.7a1.8 1.8 0 1 1 2.4 1.7c-.9.4-1.2 1-1.2 1.9"/><circle cx="12" cy="16.3" r="0.15" fill="currentColor" stroke="none"/></svg>',
};

function moduleIconBadge(id, size) {
  size = size || 40;
  const color = moduleColor(id);
  const icon = MODULE_ICONS[id] || '';
  return `<span class="icon-badge" data-module-id="${id}" style="width:${size}px;height:${size}px;background:${color}">${icon}</span>`;
}

const PROGRESS_KEY = 'di_progress_v1';
const REFLECTION_KEY_PREFIX = 'di_reflection_';

// SITE_ROOT must be set by each page before this script runs meaningful DOM work:
// '' for index.html, '../' for pages inside /modules or /tools
const ROOT = typeof window.SITE_ROOT === 'string' ? window.SITE_ROOT : '';

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function isComplete(id) {
  return !!getProgress()[id];
}

function setComplete(id, done) {
  const p = getProgress();
  if (done) p[id] = true; else delete p[id];
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
}

function completedCount() {
  const p = getProgress();
  return MODULES.filter(m => p[m.id]).length;
}

// ─── SIDEBAR ────────────────────────────────────────────

function renderSidebar(activeId) {
  const mount = document.getElementById('sidebar-mount');
  if (!mount) return;

  const progress = getProgress();
  const done = completedCount();
  const pct = Math.round((done / MODULES.length) * 100);

  const navItems = MODULES.map(m => {
    const isCurrent = m.id === activeId;
    const isDone = !!progress[m.id];
    return `<li><a href="${ROOT}modules/${m.file}" class="${isCurrent ? 'current' : ''}">
      <span class="num">${m.id}</span>
      <span class="label">${m.title}</span>
      ${isDone ? '<span class="check">✓</span>' : ''}
    </a></li>`;
  }).join('');

  const toolItems = TOOLS.map(t =>
    `<a href="${ROOT}tools/${t.file}"><span class="tool-icon">${TOOL_ICONS[t.file] || ''}</span>${t.title}</a>`
  ).join('');

  mount.innerHTML = `
    <div class="sidebar-brand"><a href="${ROOT}index.html">Digital Identity</a></div>
    <div class="sidebar-sub">Self-paced literacy course</div>
    <div class="sidebar-progress">${done} / ${MODULES.length} MODULES DONE</div>
    <div class="sidebar-progress-track"><div class="sidebar-progress-fill" style="width:${pct}%"></div></div>
    <button type="button" class="sidebar-nav-toggle" id="sidebar-nav-toggle">Modules &amp; tools</button>
    <div class="sidebar-collapsible" id="sidebar-collapsible">
      <ul class="sidebar-nav">${navItems}</ul>
      <div class="sidebar-tools">
        <div class="sidebar-tools-label">Tools</div>
        ${toolItems}
      </div>
    </div>
  `;

  const toggleBtn = document.getElementById('sidebar-nav-toggle');
  const collapsible = document.getElementById('sidebar-collapsible');
  if (toggleBtn && collapsible) {
    toggleBtn.addEventListener('click', () => collapsible.classList.toggle('open'));
  }
}

// ─── MODULE HEADER (icon badge + eyebrow) ──────────────

function renderModuleHeader(activeId) {
  const mount = document.getElementById('module-header-row');
  if (!mount) return;
  const m = MODULES.find(mod => mod.id === activeId);
  if (!m) return;
  mount.innerHTML = `
    ${moduleIconBadge(activeId, 44)}
    <div class="module-eyebrow">Module ${m.id}</div>
  `;
}

// ─── MODULE PREV/NEXT/COMPLETE ─────────────────────────

function renderModuleNav(activeId) {
  const mount = document.getElementById('module-nav-mount');
  if (!mount) return;

  const idx = MODULES.findIndex(m => m.id === activeId);
  const prev = idx > 0 ? MODULES[idx - 1] : null;
  const next = idx < MODULES.length - 1 ? MODULES[idx + 1] : null;
  const done = isComplete(activeId);

  mount.innerHTML = `
    <div class="module-nav-side">
      ${prev ? `<a href="${prev.file}">← ${prev.id} ${prev.title}</a>` : '<span class="disabled">← Start</span>'}
    </div>
    <button id="mark-complete-btn" class="btn ${done ? 'is-done' : ''}">${done ? '✓ Completed' : 'Mark complete'}</button>
    <div class="module-nav-side end">
      ${next ? `<a href="${next.file}">${next.id} ${next.title} →</a>` : '<span class="disabled">End</span>'}
    </div>
  `;

  document.getElementById('mark-complete-btn').addEventListener('click', () => {
    const nowDone = !isComplete(activeId);
    setComplete(activeId, nowDone);
    renderModuleNav(activeId);
    renderSidebar(activeId);
  });
}

function initModulePage(activeId) {
  renderSidebar(activeId);
  renderModuleHeader(activeId);
  renderModuleNav(activeId);
}

// ─── REFLECTION BOXES ──────────────────────────────────
// <div class="reflection" data-reflection-id="m1-money">
//   <textarea placeholder="..."></textarea>
//   <div class="reflection-status"></div>
// </div>

function initReflections() {
  document.querySelectorAll('.reflection[data-reflection-id]').forEach(box => {
    const key = REFLECTION_KEY_PREFIX + box.dataset.reflectionId;
    const textarea = box.querySelector('textarea');
    const status = box.querySelector('.reflection-status');
    if (!textarea) return;

    const saved = localStorage.getItem(key);
    if (saved) textarea.value = saved;

    let timer;
    textarea.addEventListener('input', () => {
      clearTimeout(timer);
      if (status) status.textContent = 'saving...';
      timer = setTimeout(() => {
        localStorage.setItem(key, textarea.value);
        if (status) status.textContent = 'saved locally';
      }, 500);
    });
  });
}

// ─── CHECKLISTS (guided tool step trackers) ────────────
// <div class="checklist-item" data-check-id="unique-key">
//   <input type="checkbox">
//   <div class="checklist-content">...</div>
// </div>
// Dispatches 'di:checklist-change' on document so a page can update its
// own progress bar without course.js needing to know about it.

function initChecklists() {
  document.querySelectorAll('.checklist-item[data-check-id]').forEach(item => {
    const key = 'di_check_' + item.dataset.checkId;
    const checkbox = item.querySelector('input[type="checkbox"]');
    if (!checkbox) return;
    if (localStorage.getItem(key) === '1') {
      checkbox.checked = true;
      item.classList.add('done');
    }
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        localStorage.setItem(key, '1');
        item.classList.add('done');
      } else {
        localStorage.removeItem(key);
        item.classList.remove('done');
      }
      document.dispatchEvent(new CustomEvent('di:checklist-change'));
    });
  });
}

// ─── SCENARIO / MULTIPLE CHOICE ────────────────────────
// <div class="scenario" data-scenario>
//   <div class="scenario-text">...</div>
//   <div class="scenario-options">
//     <button class="scenario-option" data-correct="false">...</button>
//     <button class="scenario-option" data-correct="true">...</button>
//   </div>
//   <div class="scenario-explain">...</div>
// </div>

function initScenarios() {
  document.querySelectorAll('[data-scenario]').forEach(scenario => {
    const options = scenario.querySelectorAll('.scenario-option');
    const explain = scenario.querySelector('.scenario-explain');
    options.forEach(opt => {
      opt.addEventListener('click', () => {
        if (scenario.dataset.answered) return;
        scenario.dataset.answered = 'true';
        options.forEach(o => {
          o.disabled = true;
          if (o.dataset.correct === 'true') o.classList.add('correct');
          else if (o === opt) o.classList.add('incorrect');
        });
        if (explain) explain.classList.add('visible');
      });
    });
  });
}

// ─── SETTINGS (theme, mode, effects, progress reset) ───
// Palette (grounded / neon / terminal), mode (dark / light), and effects
// (on / reduced) are three independent choices. The <head> of every page
// also runs a tiny inline script that applies all three before first paint,
// so this just wires up the settings panel.

const THEME_KEY = 'di_theme_v1';
const MODE_KEY = 'di_mode_v1';
const EFFECTS_KEY = 'di_effects_v1';
const THEMES = [
  { id: 'grounded', label: 'Grounded' },
  { id: 'neon', label: 'Neon' },
  { id: 'terminal', label: 'Terminal' },
];
const MODES = [
  { id: 'dark', label: 'Dark' },
  { id: 'light', label: 'Light' },
];
const EFFECTS = [
  { id: 'on', label: 'On' },
  { id: 'off', label: 'Reduced' },
];

function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'grounded';
}

function getMode() {
  return localStorage.getItem(MODE_KEY) || 'dark';
}

function getEffects() {
  return localStorage.getItem(EFFECTS_KEY) || 'on';
}

function setTheme(id) {
  localStorage.setItem(THEME_KEY, id);
  document.documentElement.setAttribute('data-theme', id);
  document.querySelectorAll('.theme-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeId === id);
  });
  refreshIconBadgeColors();
}

function setMode(id) {
  localStorage.setItem(MODE_KEY, id);
  document.documentElement.setAttribute('data-mode', id);
  document.querySelectorAll('.mode-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.modeId === id);
  });
}

function setEffects(id) {
  localStorage.setItem(EFFECTS_KEY, id);
  document.documentElement.setAttribute('data-effects', id);
  document.querySelectorAll('.effects-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.effectsId === id);
  });
}

function resetAllProgress() {
  if (!window.confirm('Reset all module progress, checklist steps, and saved reflections on this device? This can\'t be undone.')) return;
  Object.keys(localStorage)
    .filter(k => k === PROGRESS_KEY || k.startsWith(REFLECTION_KEY_PREFIX) || k.startsWith('di_check_'))
    .forEach(k => localStorage.removeItem(k));
  location.reload();
}

function renderSettingsWidget() {
  if (document.getElementById('settings-widget')) return;
  const el = document.createElement('div');
  el.id = 'settings-widget';
  el.className = 'settings-widget';
  el.innerHTML = `
    <button class="settings-gear" id="settings-gear" aria-label="Settings">⚙</button>
    <div class="settings-panel" id="settings-panel">
      <div class="settings-panel-header">Settings</div>

      <div class="settings-group">
        <div class="settings-group-label">Theme</div>
        <div class="settings-row">
          ${THEMES.map(t => `<button class="theme-option" data-theme-id="${t.id}">${t.label}</button>`).join('')}
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-group-label">Mode</div>
        <div class="settings-row">
          ${MODES.map(m => `<button class="mode-option" data-mode-id="${m.id}">${m.label}</button>`).join('')}
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-group-label">Effects</div>
        <div class="settings-row">
          ${EFFECTS.map(e => `<button class="effects-option" data-effects-id="${e.id}">${e.label}</button>`).join('')}
        </div>
        <div class="settings-hint">Turns off glow and scanlines in Neon / Terminal.</div>
      </div>

      <div class="settings-group">
        <div class="settings-group-label">Progress</div>
        <button class="settings-reset-btn" id="settings-reset-btn">Reset all progress</button>
      </div>
    </div>
  `;
  document.body.appendChild(el);

  const activeTheme = getTheme();
  el.querySelectorAll('.theme-option').forEach(btn => {
    if (btn.dataset.themeId === activeTheme) btn.classList.add('active');
    btn.addEventListener('click', () => setTheme(btn.dataset.themeId));
  });
  const activeMode = getMode();
  el.querySelectorAll('.mode-option').forEach(btn => {
    if (btn.dataset.modeId === activeMode) btn.classList.add('active');
    btn.addEventListener('click', () => setMode(btn.dataset.modeId));
  });
  const activeEffects = getEffects();
  el.querySelectorAll('.effects-option').forEach(btn => {
    if (btn.dataset.effectsId === activeEffects) btn.classList.add('active');
    btn.addEventListener('click', () => setEffects(btn.dataset.effectsId));
  });

  document.getElementById('settings-reset-btn').addEventListener('click', resetAllProgress);

  const gear = document.getElementById('settings-gear');
  const panel = document.getElementById('settings-panel');
  gear.addEventListener('click', (e) => {
    e.stopPropagation();
    el.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!el.contains(e.target)) el.classList.remove('open');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initReflections();
  initScenarios();
  initChecklists();
  renderSettingsWidget();
});
