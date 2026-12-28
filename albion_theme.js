/**
 * albion_theme.js
 * Shared Website Theme Manager across Refining, Farming, Crafting, Prices, and Saved Crafts.
 * Persists selected theme in localStorage (`ALBION_SITE_THEME_V1`) and syncs across tabs.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'ALBION_SITE_THEME_V1';

  const THEMES = [
    {
      id: 'obsidian',
      name: 'Obsidian Forge',
      swatch: '#d4751c',
      vars: {
        '--bg': '#000000',
        '--surface': '#141312',
        '--surface-alt': '#1c1a17',
        '--surface-well': '#0c0b0a',
        '--surface-hover': '#26221e',
        '--border': '#d4751c',
        '--border-subtle': '#383028',
        '--text': '#f5f5f5',
        '--text-muted': '#a8a29e',
        '--accent': '#e07b1d',
        '--accent-active-bg': '#3b2410',
      },
    },
    {
      id: 'avalon',
      name: 'Avalonian Frost',
      swatch: '#38bdf8',
      vars: {
        '--bg': '#050912',
        '--surface': '#0e1624',
        '--surface-alt': '#142033',
        '--surface-well': '#080e18',
        '--surface-hover': '#1c2b42',
        '--border': '#38bdf8',
        '--border-subtle': '#23354f',
        '--text': '#f1f5f9',
        '--text-muted': '#94a3b8',
        '--accent': '#38bdf8',
        '--accent-active-bg': '#0f2d46',
      },
    },
    {
      id: 'forest',
      name: 'Lymhurst Emerald',
      swatch: '#22c55e',
      vars: {
        '--bg': '#040c08',
        '--surface': '#0d1912',
        '--surface-alt': '#13241a',
        '--surface-well': '#07110b',
        '--surface-hover': '#1b3124',
        '--border': '#22c55e',
        '--border-subtle': '#1f3a29',
        '--text': '#f0fdf4',
        '--text-muted': '#9caea2',
        '--accent': '#22c55e',
        '--accent-active-bg': '#10351f',
      },
    },
    {
      id: 'amethyst',
      name: 'Royal Amethyst',
      swatch: '#a855f7',
      vars: {
        '--bg': '#090611',
        '--surface': '#151021',
        '--surface-alt': '#1d162e',
        '--surface-well': '#0d0916',
        '--surface-hover': '#281f3d',
        '--border': '#a855f7',
        '--border-subtle': '#33264c',
        '--text': '#f5f3ff',
        '--text-muted': '#a79db8',
        '--accent': '#c084fc',
        '--accent-active-bg': '#2e1a47',
      },
    },
  ];

  function getSavedThemeId() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && THEMES.some((t) => t.id === saved)) return saved;
    } catch (e) {}
    return 'obsidian';
  }

  function applyTheme(themeId) {
    const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([k, v]) => {
      root.style.setProperty(k, v);
    });
    root.dataset.theme = theme.id;

    try {
      localStorage.setItem(STORAGE_KEY, theme.id);
    } catch (e) {}

    // Sync any theme UI controls on page
    document.querySelectorAll('.theme-swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeId === theme.id);
    });
    const cycleBtn = document.getElementById('sidebarThemeCycleBtn');
    if (cycleBtn) {
      cycleBtn.title = `Theme: ${theme.name} (Click to switch)`;
      const dot = cycleBtn.querySelector('.theme-active-dot');
      if (dot) dot.style.background = theme.swatch;
      const lbl = cycleBtn.querySelector('.sidebar-link-label');
      if (lbl) lbl.textContent = theme.name;
    }
  }

  function injectSidebarThemePicker() {
    const sidebar = document.getElementById('leftSidebar');
    if (!sidebar || document.getElementById('sidebarThemeFooter')) return;

    const style = document.createElement('style');
    style.textContent = `
      .sidebar-theme-footer {
        margin-top: auto;
        padding: 10px 8px 12px 8px;
        border-top: 1px solid var(--border-subtle);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .sidebar-theme-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0;
        width: 100%;
        padding: 9px 0;
        border-radius: 9px;
        background: var(--surface-alt);
        border: 1px solid var(--border-subtle);
        color: var(--text);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        font-family: inherit;
        transition: all 0.12s;
      }
      .sidebar-theme-btn:hover { border-color: var(--border); background: var(--surface-hover); }
      .left-sidebar.expanded .sidebar-theme-btn {
        justify-content: flex-start;
        padding: 9px 11px;
        gap: 10px;
      }
      .theme-active-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 2px solid rgba(255,255,255,0.45);
        flex-shrink: 0;
        display: inline-block;
      }
      .theme-swatch-row {
        display: none;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
        padding: 2px 2px 0 2px;
      }
      .left-sidebar.expanded .theme-swatch-row {
        display: grid;
      }
      .theme-swatch-btn {
        height: 24px;
        border-radius: 6px;
        border: 1.5px solid transparent;
        cursor: pointer;
        transition: transform 0.12s, border-color 0.12s;
      }
      .theme-swatch-btn:hover { transform: scale(1.06); }
      .theme-swatch-btn.active {
        border-color: #ffffff;
        box-shadow: 0 0 0 1px rgba(255,255,255,0.35);
      }
    `;
    document.head.appendChild(style);

    const footer = document.createElement('div');
    footer.id = 'sidebarThemeFooter';
    footer.className = 'sidebar-theme-footer';

    const curTheme = THEMES.find((t) => t.id === getSavedThemeId()) || THEMES[0];

    const cycleBtn = document.createElement('button');
    cycleBtn.id = 'sidebarThemeCycleBtn';
    cycleBtn.type = 'button';
    cycleBtn.className = 'sidebar-theme-btn';
    cycleBtn.title = `Theme: ${curTheme.name} (Click to switch)`;
    cycleBtn.innerHTML = `<span class="theme-active-dot" style="background: ${curTheme.swatch};"></span><span class="sidebar-link-label">${curTheme.name}</span>`;
    cycleBtn.onclick = () => {
      const idx = THEMES.findIndex((t) => t.id === getSavedThemeId());
      const next = THEMES[(idx + 1) % THEMES.length];
      applyTheme(next.id);
    };
    footer.appendChild(cycleBtn);

    const swatchRow = document.createElement('div');
    swatchRow.className = 'theme-swatch-row';
    THEMES.forEach((t) => {
      const sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'theme-swatch-btn' + (t.id === curTheme.id ? ' active' : '');
      sw.dataset.themeId = t.id;
      sw.title = t.name;
      sw.style.background = t.swatch;
      sw.onclick = () => applyTheme(t.id);
      swatchRow.appendChild(sw);
    });
    footer.appendChild(swatchRow);

    sidebar.appendChild(footer);
  }

  // Apply theme immediately before first paint
  applyTheme(getSavedThemeId());

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectSidebarThemePicker);
  } else {
    injectSidebarThemePicker();
  }

  window.addEventListener('storage', (ev) => {
    if (ev.key === STORAGE_KEY && ev.newValue) {
      applyTheme(ev.newValue);
    }
  });

  window.AlbionTheme = {
    THEMES,
    getSavedThemeId,
    applyTheme,
  };
})();
