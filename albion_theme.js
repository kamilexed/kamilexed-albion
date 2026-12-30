/**
 * albion_theme.js
 * Shared Website Theme Manager across Crafting, Saved Crafts, Refining, Farming, and Prices.
 * Persists selected theme in localStorage (`ALBION_SITE_THEME_V1`) + window.name fallback for file:///.
 * Includes unified atmospheric canvas engine & live animated hover previews in the Theme Selector.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'ALBION_SITE_THEME_V1';

  const THEMES = [
    {
      id: 'obsidian',
      name: 'Orange',
      swatch: '#e07b1d',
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
      id: 'black',
      name: 'Black',
      swatch: '#18181b',
      vars: {
        '--bg': '#000000',
        '--surface': '#0d0d0f',
        '--surface-alt': '#151518',
        '--surface-well': '#070709',
        '--surface-hover': '#1f1f24',
        '--border': '#52525b',
        '--border-subtle': '#27272a',
        '--text': '#fafafa',
        '--text-muted': '#a1a1aa',
        '--accent': '#e4e4e7',
        '--accent-active-bg': '#27272a',
      },
    },
    {
      id: 'cosmic',
      name: 'Cosmic',
      swatch: '#27272a',
      fx: 'cosmic',
      vars: {
        '--bg': '#000000',
        '--surface': 'rgba(13, 13, 15, 0.8)',
        '--surface-alt': 'rgba(21, 21, 24, 0.84)',
        '--surface-well': 'rgba(7, 7, 9, 0.88)',
        '--surface-hover': 'rgba(31, 31, 36, 0.9)',
        '--border': '#52525b',
        '--border-subtle': 'rgba(255, 255, 255, 0.12)',
        '--text': '#fafafa',
        '--text-muted': '#a1a1aa',
        '--accent': '#e4e4e7',
        '--accent-active-bg': 'rgba(255, 255, 255, 0.12)',
      },
    },
    {
      id: 'blackhole',
      name: 'Black Hole',
      swatch: '#f59e0b',
      fx: 'blackhole',
      vars: {
        '--bg': '#000000',
        '--surface': 'rgba(10, 9, 12, 0.78)',
        '--surface-alt': 'rgba(18, 16, 20, 0.82)',
        '--surface-well': 'rgba(6, 5, 8, 0.88)',
        '--surface-hover': 'rgba(28, 24, 24, 0.9)',
        '--border': '#78350f',
        '--border-subtle': 'rgba(251, 191, 36, 0.16)',
        '--text': '#fafafa',
        '--text-muted': '#a8a29e',
        '--accent': '#fbbf24',
        '--accent-active-bg': 'rgba(245, 158, 11, 0.16)',
      },
    },
    {
      id: 'snowfall',
      name: 'Snowfall',
      swatch: '#bae6fd',
      fx: 'snowfall',
      vars: {
        '--bg': '#06090e',
        '--surface': 'rgba(14, 19, 27, 0.8)',
        '--surface-alt': 'rgba(21, 29, 40, 0.84)',
        '--surface-well': 'rgba(8, 12, 18, 0.88)',
        '--surface-hover': 'rgba(30, 41, 56, 0.9)',
        '--border': '#64748b',
        '--border-subtle': 'rgba(186, 230, 253, 0.14)',
        '--text': '#f8fafc',
        '--text-muted': '#94a3b8',
        '--accent': '#bae6fd',
        '--accent-active-bg': 'rgba(186, 230, 253, 0.14)',
      },
    },
    {
      id: 'embers',
      name: 'Embers',
      swatch: '#f97316',
      fx: 'embers',
      vars: {
        '--bg': '#070403',
        '--surface': 'rgba(18, 12, 10, 0.82)',
        '--surface-alt': 'rgba(26, 17, 13, 0.86)',
        '--surface-well': 'rgba(10, 7, 6, 0.9)',
        '--surface-hover': 'rgba(38, 24, 18, 0.9)',
        '--border': '#9a3412',
        '--border-subtle': 'rgba(249, 115, 22, 0.18)',
        '--text': '#fafaf9',
        '--text-muted': '#a8a29e',
        '--accent': '#fb923c',
        '--accent-active-bg': 'rgba(249, 115, 22, 0.18)',
      },
    },
    {
      id: 'rain',
      name: 'Rain',
      swatch: '#64748b',
      fx: 'rain',
      vars: {
        '--bg': '#070a0f',
        '--surface': 'rgba(13, 18, 26, 0.82)',
        '--surface-alt': 'rgba(19, 26, 36, 0.86)',
        '--surface-well': 'rgba(8, 11, 16, 0.9)',
        '--surface-hover': 'rgba(28, 37, 50, 0.9)',
        '--border': '#475569',
        '--border-subtle': 'rgba(148, 163, 184, 0.16)',
        '--text': '#f1f5f9',
        '--text-muted': '#94a3b8',
        '--accent': '#94a3b8',
        '--accent-active-bg': 'rgba(148, 163, 184, 0.16)',
      },
    },
    {
      id: 'fireflies',
      name: 'Fireflies',
      swatch: '#eab308',
      fx: 'fireflies',
      vars: {
        '--bg': '#040806',
        '--surface': 'rgba(10, 18, 14, 0.82)',
        '--surface-alt': 'rgba(16, 26, 20, 0.86)',
        '--surface-well': 'rgba(6, 11, 8, 0.9)',
        '--surface-hover': 'rgba(22, 36, 28, 0.9)',
        '--border': '#4d7c0f',
        '--border-subtle': 'rgba(234, 179, 8, 0.16)',
        '--text': '#f7fee7',
        '--text-muted': '#9caea2',
        '--accent': '#facc15',
        '--accent-active-bg': 'rgba(234, 179, 8, 0.16)',
      },
    },
    {
      id: 'constellation',
      name: 'Constellation',
      swatch: '#cbd5e1',
      fx: 'constellation',
      vars: {
        '--bg': '#000000',
        '--surface': 'rgba(12, 13, 17, 0.8)',
        '--surface-alt': 'rgba(19, 21, 27, 0.84)',
        '--surface-well': 'rgba(7, 8, 11, 0.88)',
        '--surface-hover': 'rgba(29, 32, 40, 0.9)',
        '--border': '#52525b',
        '--border-subtle': 'rgba(255, 255, 255, 0.13)',
        '--text': '#fafafa',
        '--text-muted': '#a1a1aa',
        '--accent': '#e2e8f0',
        '--accent-active-bg': 'rgba(255, 255, 255, 0.12)',
      },
    },
    {
      id: 'matrix',
      name: 'Matrix Rain',
      swatch: '#4ade80',
      fx: 'matrix',
      vars: {
        '--bg': '#000000',
        '--surface': 'rgba(5, 10, 7, 0.82)',
        '--surface-alt': 'rgba(9, 17, 12, 0.86)',
        '--surface-well': 'rgba(3, 6, 4, 0.9)',
        '--surface-hover': 'rgba(14, 28, 19, 0.9)',
        '--border': '#166534',
        '--border-subtle': 'rgba(74, 222, 128, 0.16)',
        '--text': '#f0fdf4',
        '--text-muted': '#86a893',
        '--accent': '#4ade80',
        '--accent-active-bg': 'rgba(74, 222, 128, 0.16)',
      },
    },
    {
      id: 'sakura',
      name: 'Sakura Drift',
      swatch: '#f9a8d4',
      fx: 'sakura',
      vars: {
        '--bg': '#09070a',
        '--surface': 'rgba(18, 13, 17, 0.82)',
        '--surface-alt': 'rgba(26, 19, 24, 0.86)',
        '--surface-well': 'rgba(11, 8, 10, 0.9)',
        '--surface-hover': 'rgba(36, 26, 33, 0.9)',
        '--border': '#9d174d',
        '--border-subtle': 'rgba(249, 168, 212, 0.16)',
        '--text': '#fdf2f8',
        '--text-muted': '#b59eac',
        '--accent': '#f9a8d4',
        '--accent-active-bg': 'rgba(244, 114, 182, 0.16)',
      },
    },
    {
      id: 'bubbles',
      name: 'Ocean Bubbles',
      swatch: '#38bdf8',
      fx: 'bubbles',
      vars: {
        '--bg': '#03080e',
        '--surface': 'rgba(7, 16, 26, 0.82)',
        '--surface-alt': 'rgba(11, 24, 38, 0.86)',
        '--surface-well': 'rgba(4, 10, 17, 0.9)',
        '--surface-hover': 'rgba(16, 34, 52, 0.9)',
        '--border': '#0369a1',
        '--border-subtle': 'rgba(56, 189, 248, 0.16)',
        '--text': '#f0f9ff',
        '--text-muted': '#8ea7ba',
        '--accent': '#38bdf8',
        '--accent-active-bg': 'rgba(56, 189, 248, 0.16)',
      },
    },
    {
      id: 'grid',
      name: 'Plasma Grid',
      swatch: '#818cf8',
      fx: 'grid',
      vars: {
        '--bg': '#05060b',
        '--surface': 'rgba(12, 14, 24, 0.82)',
        '--surface-alt': 'rgba(18, 21, 35, 0.86)',
        '--surface-well': 'rgba(7, 8, 15, 0.9)',
        '--surface-hover': 'rgba(26, 30, 48, 0.9)',
        '--border': '#4338ca',
        '--border-subtle': 'rgba(129, 140, 248, 0.18)',
        '--text': '#eef2ff',
        '--text-muted': '#969db8',
        '--accent': '#818cf8',
        '--accent-active-bg': 'rgba(129, 140, 248, 0.18)',
      },
    },
  ];

  const ALL_PAGES = ['crafting.html', 'saved_crafts.html', 'refining.html', 'farming.html', 'prices.html'];

  function getCurrentPageKey() {
    try {
      const p = (window.location && window.location.pathname) ? window.location.pathname : '';
      const base = p.split('/').pop().split('?')[0].split('#')[0] || 'crafting.html';
      return ALL_PAGES.includes(base) ? base : 'crafting.html';
    } catch (e) {
      return 'crafting.html';
    }
  }

  function getPageStorageKey(pageName) {
    return `${STORAGE_KEY}_PAGE_${pageName || getCurrentPageKey()}`;
  }

  function readWindowNameAllTheme() {
    try {
      const m = String(window.name || '').match(/ALBION_THEME_ALL=([a-z0-9_-]+)/i);
      if (m && THEMES.some((t) => t.id === m[1])) return m[1];
    } catch (e) {}
    return null;
  }

  function writeWindowNameAllTheme(id) {
    try {
      const base = String(window.name || '').replace(/ALBION_THEME_ALL=[a-z0-9_-]+;?/gi, '').replace(/ALBION_THEME=[a-z0-9_-]+;?/gi, '');
      window.name = `${base}ALBION_THEME_ALL=${id};`;
    } catch (e) {}
  }

  function getSavedThemeId() {
    const pageKey = getPageStorageKey();
    try {
      const pageSaved = localStorage.getItem(pageKey);
      if (pageSaved && THEMES.some((t) => t.id === pageSaved)) return pageSaved;
    } catch (e) {}
    try {
      const globalSaved = localStorage.getItem(STORAGE_KEY);
      if (globalSaved && THEMES.some((t) => t.id === globalSaved)) return globalSaved;
    } catch (e) {}
    return readWindowNameAllTheme() || 'obsidian';
  }

  function applyTheme(themeId, applyAll = false) {
    const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([k, v]) => {
      root.style.setProperty(k, v);
    });
    root.dataset.theme = theme.id;
    root.dataset.themeFx = theme.fx || '';
    syncFxCanvas(theme.fx || null);

    try {
      localStorage.setItem(getPageStorageKey(), theme.id);
      if (applyAll) {
        localStorage.setItem(STORAGE_KEY, theme.id);
        ALL_PAGES.forEach((pg) => localStorage.setItem(getPageStorageKey(pg), theme.id));
      }
    } catch (e) {}
    if (applyAll) {
      writeWindowNameAllTheme(theme.id);
    }

    const openBtn = document.getElementById('sidebarThemeOpenBtn');
    if (openBtn) {
      openBtn.title = `Theme: ${theme.name} (Click to open selector)`;
      openBtn.innerHTML = `<span class="theme-active-dot" style="background: ${theme.swatch};"></span><span class="sidebar-link-label">Theme</span>`;
    }
  }

  // Reusable FX particle seeder & frame renderer (shared by main background AND modal live preview!)
  function seedParticles(mode, w, h) {
    if (!w || !h) return [];
    if (mode === 'cosmic') {
      const count = Math.max(45, Math.min(520, Math.round((w * h) / 3200)));
      return Array.from({ length: count }, () => {
        const bright = Math.random() > 0.84;
        const depth = bright ? 0.55 + Math.random() * 0.45 : 0.18 + Math.random() * 0.45;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          radius: bright ? 1.1 + Math.random() * 0.7 : 0.45 + Math.random() * 0.7,
          baseAlpha: bright ? 0.65 + Math.random() * 0.3 : 0.25 + Math.random() * 0.45,
          depth,
        };
      });
    }
    if (mode === 'blackhole') {
      const count = Math.max(85, Math.min(480, Math.round((w * h) / 3400)));
      return Array.from({ length: count }, () => {
        const isDisk = Math.random() < 0.48;
        const bright = Math.random() > 0.78;
        const depth = bright ? 0.55 + Math.random() * 0.45 : 0.18 + Math.random() * 0.45;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          radius: isDisk ? 0.8 + Math.random() * 1.45 : (bright ? 1.05 + Math.random() * 0.65 : 0.45 + Math.random() * 0.65),
          baseAlpha: bright ? 0.6 + Math.random() * 0.32 : 0.22 + Math.random() * 0.45,
          depth,
          orbitAngle: Math.random() * Math.PI * 2,
          orbitR: 0.15 + Math.random() * 1.35,
          orbitSpeed: 0.45 + Math.random() * 0.9,
          warpAmp: 0.08 + Math.random() * 0.22,
          isDisk,
        };
      });
    }
    if (mode === 'snowfall') {
      const count = Math.max(30, Math.min(200, Math.round((w * h) / 8500)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: 0.9 + Math.random() * 2.1,
        vy: 0.45 + Math.random() * 0.95,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.4 + Math.random() * 0.8,
        alpha: 0.28 + Math.random() * 0.55,
      }));
    }
    if (mode === 'embers') {
      const count = Math.max(24, Math.min(130, Math.round((w * h) / 11000)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: 0.9 + Math.random() * 1.9,
        vy: -(0.35 + Math.random() * 0.9),
        vx: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.55,
        color: Math.random() > 0.35 ? '251, 146, 60' : '250, 204, 21',
      }));
    }
    if (mode === 'rain') {
      const count = Math.max(36, Math.min(200, Math.round((w * h) / 7500)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * (w + 80),
        y: Math.random() * h,
        len: 10 + Math.random() * 14,
        vy: 5.5 + Math.random() * 5.0,
        vx: -1.1,
        alpha: 0.14 + Math.random() * 0.24,
      }));
    }
    if (mode === 'fireflies') {
      const count = Math.max(12, Math.min(60, Math.round((w * h) / 26000)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: 1.5 + Math.random() * 1.7,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.28,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.1,
      }));
    }
    if (mode === 'constellation') {
      const count = Math.max(22, Math.min(105, Math.round((w * h) / 15000)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: 0.9 + Math.random() * 1.1,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        alpha: 0.35 + Math.random() * 0.45,
      }));
    }
    if (mode === 'matrix') {
      const colW = w < 380 ? 12 : 18;
      const cols = Math.max(10, Math.floor(w / colW));
      return Array.from({ length: cols }, (_, i) => ({
        x: i * colW + 4,
        y: Math.random() * h,
        speed: 1.1 + Math.random() * 2.2,
        len: 5 + Math.floor(Math.random() * 9),
        chars: Array.from({ length: 14 }, () => (Math.random() > 0.5 ? '1' : '0')),
      }));
    }
    if (mode === 'sakura') {
      const count = Math.max(18, Math.min(95, Math.round((w * h) / 13000)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 3 + Math.random() * 3.5,
        vy: 0.45 + Math.random() * 0.75,
        vx: 0.25 + Math.random() * 0.45,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.04,
        sway: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.45,
      }));
    }
    if (mode === 'bubbles') {
      const count = Math.max(18, Math.min(85, Math.round((w * h) / 15000)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: 1.8 + Math.random() * 4.8,
        vy: -(0.35 + Math.random() * 0.75),
        sway: Math.random() * Math.PI * 2,
        alpha: 0.16 + Math.random() * 0.28,
      }));
    }
    return [];
  }

  function drawFxFrame(ctx, mode, w, h, particles, t, pointer, scrollY, isPreview) {
    ctx.clearRect(0, 0, w, h);

    if (mode === 'cosmic') {
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      for (let i = 0; i < particles.length; i++) {
        const s = particles[i];
        let px = s.x + pointer.x * (isPreview ? 10 : 28) * s.depth;
        let py = s.y - scrollY * 0.14 * s.depth + pointer.y * (isPreview ? 10 : 28) * s.depth;
        px = ((px % w) + w) % w;
        py = ((py % h) + h) % h;
        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.baseAlpha.toFixed(3)})`;
        ctx.fill();
      }
    } else if (mode === 'blackhole') {
      // Static stars with mouse parallax
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const coreR = isPreview ? Math.min(w, h) * 0.12 : Math.min(w, h) * 0.095;

      for (let i = 0; i < particles.length; i++) {
        const s = particles[i];
        if (s.isDisk) continue;
        let px = s.x + pointer.x * (isPreview ? 8 : 22) * s.depth;
        let py = s.y - scrollY * 0.1 * s.depth + pointer.y * (isPreview ? 8 : 22) * s.depth;
        px = ((px % w) + w) % w;
        py = ((py % h) + h) % h;
        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.baseAlpha.toFixed(3)})`;
        ctx.fill();
      }

      // Outer accretion halo
      const halo = ctx.createRadialGradient(cx, cy, coreR * 0.9, cx, cy, coreR * 3.1);
      halo.addColorStop(0, 'rgba(251, 191, 36, 0.34)');
      halo.addColorStop(0.35, 'rgba(234, 88, 12, 0.18)');
      halo.addColorStop(0.7, 'rgba(124, 45, 18, 0.05)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 3.1, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();

      // Helper for back/front halves of the original clean rotating accretion disk
      const drawDiskHalf = (startAng, endAng, isFront) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.18);
        ctx.scale(1, 0.3);
        for (let ring = 0; ring < 3; ring++) {
          const r = coreR * (1.35 + ring * 0.42);
          const rotSpin = t * (0.42 - ring * 0.09) + ring * 2.1;
          const grad = ctx.createLinearGradient(
            -r * Math.cos(rotSpin), -r * Math.sin(rotSpin),
            r * Math.cos(rotSpin), r * Math.sin(rotSpin)
          );
          grad.addColorStop(0, isFront ? 'rgba(254, 243, 199, 0.92)' : 'rgba(254, 243, 199, 0.62)');
          grad.addColorStop(0.35, isFront ? 'rgba(251, 146, 60, 0.78)' : 'rgba(251, 146, 60, 0.48)');
          grad.addColorStop(0.7, 'rgba(217, 119, 6, 0.25)');
          grad.addColorStop(1, isFront ? 'rgba(254, 243, 199, 0.85)' : 'rgba(254, 243, 199, 0.56)');
          ctx.beginPath();
          ctx.arc(0, 0, r, startAng, endAng);
          ctx.strokeStyle = grad;
          ctx.lineWidth = (isPreview ? 5 : 14) - ring * 2.5;
          ctx.stroke();
        }
        ctx.restore();
      };

      // Helper to draw stretched, warped orbiting particles (either behind or in front of event horizon)
      const rot = -0.18;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const drawWarpedParticles = (frontPass) => {
        ctx.lineCap = 'round';
        for (let i = 0; i < particles.length; i++) {
          const s = particles[i];
          if (!s.isDisk) continue;
          const ang = s.orbitAngle + t * s.orbitSpeed;
          const sinA = Math.sin(ang);
          const isFront = sinA >= 0;
          if (isFront !== frontPass) continue;

          // Stretch length increases the closer the particle orbits the event horizon
          const closeness = Math.max(0.25, 1.5 - s.orbitR * 0.65);
          const trailArc = (0.09 + s.orbitSpeed * 0.14) * closeness;
          const segs = 4;

          ctx.beginPath();
          for (let k = 0; k <= segs; k++) {
            const a = ang - (trailArc * (segs - k)) / segs;
            const rx = coreR * (1.14 + s.orbitR * 1.38);
            const ry = rx * 0.3;
            const x0 = Math.cos(a) * rx;
            const y0 = Math.sin(a) * ry;
            const px = cx + x0 * cosR - y0 * sinR;
            const py = cy + x0 * sinR + y0 * cosR;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.lineWidth = Math.max(0.9, s.radius * (isPreview ? 0.85 : 1.05));
          ctx.strokeStyle = s.radius > 1.3
            ? (frontPass ? 'rgba(254, 243, 199, 0.88)' : 'rgba(254, 243, 199, 0.52)')
            : (frontPass ? 'rgba(251, 146, 60, 0.72)' : 'rgba(251, 146, 60, 0.42)');
          ctx.stroke();
        }
      };

      // 1) Back half of disk + back stretched particles
      drawDiskHalf(Math.PI, Math.PI * 2, false);
      drawWarpedParticles(false);

      // 2) Dark Event Horizon + crisp photon ring
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fillStyle = '#000000';
      ctx.fill();
      ctx.lineWidth = isPreview ? 1.5 : 2.5;
      ctx.strokeStyle = 'rgba(254, 243, 199, 0.72)';
      ctx.stroke();

      // 3) Front half of disk + front stretched particles (visibly IN FRONT of the black hole!)
      drawDiskHalf(0, Math.PI, true);
      drawWarpedParticles(true);
    } else if (mode === 'snowfall') {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.x += Math.sin(t * p.swaySpeed + p.sway) * 0.35;
        if (p.y > h + 4) { p.y = -4; p.x = Math.random() * w; }
        if (p.x < -4) p.x = w + 4;
        if (p.x > w + 4) p.x = -4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(241, 245, 249, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }
    } else if (mode === 'embers') {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 1.4 + p.phase) * 0.25;
        if (p.y < -6) { p.y = h + 6; p.x = Math.random() * w; }
        if (p.x < -6) p.x = w + 6;
        if (p.x > w + 6) p.x = -6;
        const a = p.alpha * (0.6 + 0.4 * Math.sin(t * 2.8 + p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${a.toFixed(3)})`;
        ctx.fill();
      }
    } else if (mode === 'rain') {
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y > h + p.len) { p.y = -p.len; p.x = Math.random() * (w + 100); }
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 1.6, p.y - p.len);
        ctx.strokeStyle = `rgba(148, 163, 184, ${p.alpha.toFixed(3)})`;
        ctx.stroke();
      }
    } else if (mode === 'fireflies') {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(t * 0.5 + p.phase) * 0.18;
        p.y += p.vy + Math.cos(t * 0.45 + p.phase) * 0.16;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
        const glow = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * p.speed + p.phase), 2);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 204, 21, ${(glow * 0.14).toFixed(3)})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 0.65, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(254, 240, 138, ${(glow * 0.85).toFixed(3)})`;
        ctx.fill();
      }
    } else if (mode === 'constellation') {
      const linkDist = isPreview ? 52 : 115;
      const linkDistSq = linkDist * linkDist;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(dSq) / linkDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${a.alpha.toFixed(3)})`;
        ctx.fill();
      }
    } else if (mode === 'matrix') {
      ctx.font = `${isPreview ? 9 : 12}px monospace`;
      const step = isPreview ? 10 : 14;
      for (let i = 0; i < particles.length; i++) {
        const col = particles[i];
        col.y += col.speed * (isPreview ? 0.65 : 1);
        if (col.y - col.len * step > h) {
          col.y = -Math.random() * 40;
        }
        for (let k = 0; k < col.len; k++) {
          const cy = col.y - k * step;
          if (cy < -12 || cy > h + 12) continue;
          const fade = 1 - k / col.len;
          ctx.fillStyle = k === 0
            ? `rgba(187, 247, 208, ${(fade * 0.42).toFixed(3)})`
            : `rgba(74, 222, 128, ${(fade * 0.19).toFixed(3)})`;
          const ch = col.chars[(k + Math.floor(t * 2 + i)) % col.chars.length];
          ctx.fillText(ch, col.x, cy);
        }
      }
    } else if (mode === 'sakura') {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 0.9 + p.sway) * 0.35;
        p.angle += p.spin;
        if (p.y > h + 8) { p.y = -8; p.x = Math.random() * w; }
        if (p.x > w + 8) p.x = -8;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(249, 168, 212, ${p.alpha.toFixed(3)})`;
        ctx.fill();
        ctx.restore();
      }
    } else if (mode === 'bubbles') {
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.x += Math.sin(t * 0.8 + p.sway) * 0.25;
        if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(125, 211, 252, ${p.alpha.toFixed(3)})`;
        ctx.stroke();
      }
    } else if (mode === 'grid') {
      const horizonY = h * 0.48;
      const vanishX = w * 0.5;
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.14)';
      ctx.lineWidth = 1;
      const cols = isPreview ? 10 : 18;
      for (let i = -cols; i <= cols; i++) {
        const bottomX = vanishX + i * (w / (cols * 0.65));
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(bottomX, h);
        ctx.stroke();
      }
      const rows = isPreview ? 8 : 12;
      const scroll = (t * 0.45) % 1;
      for (let r = 0; r < rows; r++) {
        const frac = Math.pow((r + scroll) / rows, 2);
        const y = horizonY + frac * (h - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }
  }

  function injectSidebarThemePicker() {
    const sidebar = document.getElementById('leftSidebar');
    if (!sidebar || document.getElementById('sidebarThemeFooter')) return;

    const style = document.createElement('style');
    style.id = 'albionThemeSharedStyles';
    style.textContent = `
      html, body {
        background-color: var(--bg) !important;
        color: var(--text) !important;
      }
      .sidebar-theme-footer {
        margin-top: auto;
        padding: 0;
        border: none;
        background: transparent;
        width: 100%;
        box-sizing: border-box;
      }
      .sidebar-theme-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
        height: 40px;
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        border-radius: 0;
        background: var(--surface-alt);
        border: 1px solid var(--border-subtle);
        color: var(--text);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        overflow: hidden;
      }
      .sidebar-theme-btn:hover {
        border-color: var(--accent);
        background: var(--surface-hover);
      }
      .left-sidebar.expanded .sidebar-theme-btn {
        justify-content: flex-start;
        padding: 0 12px;
      }
      .theme-active-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 1px solid rgba(255,255,255,0.45);
        flex-shrink: 0;
      }

      /* Themed Global Scrollbars & Button Hover */
      * { scrollbar-color: var(--border) var(--surface-well) !important; }
      ::-webkit-scrollbar-track { background: var(--surface-well) !important; }
      ::-webkit-scrollbar-thumb {
        background: var(--border-subtle) !important;
        border: 1px solid var(--border) !important;
      }
      ::-webkit-scrollbar-thumb:hover { background: var(--accent) !important; }
      ::-webkit-scrollbar-corner { background: var(--bg) !important; }
      .btn-action:hover {
        filter: brightness(1.1);
        background: var(--accent) !important;
      }

      /* Themed Range Sliders */
      input[type="range"] {
        accent-color: var(--accent);
        -webkit-appearance: none;
        appearance: none;
        height: 6px;
        border-radius: 999px;
        background: var(--surface-well);
        border: 1px solid var(--border-subtle);
        outline: none;
        cursor: pointer;
      }
      input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: var(--accent);
        border: 2px solid var(--surface);
        box-shadow: 0 0 0 1px var(--border-subtle);
        cursor: pointer;
      }
      input[type="range"]::-moz-range-thumb {
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: var(--accent);
        border: 2px solid var(--surface);
        box-shadow: 0 0 0 1px var(--border-subtle);
        cursor: pointer;
      }

      /* Themed Global Number Stepper (- [input] +) */
      .num-stepper {
        display: inline-flex;
        align-items: stretch;
        width: 100%;
        min-width: 0;
        background: var(--surface-well);
        border: 1px solid var(--border-subtle);
        border-radius: 6px;
        overflow: hidden;
      }
      .num-stepper:focus-within { border-color: var(--accent); }
      .num-stepper > input[type="number"] {
        flex: 1 1 0;
        min-width: 0;
        width: 100% !important;
        border: none !important;
        border-radius: 0 !important;
        background: transparent !important;
        text-align: center;
        -moz-appearance: textfield;
      }
      .num-stepper > input[type="number"]::-webkit-outer-spin-button,
      .num-stepper > input[type="number"]::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
      .num-stepper-btn {
        flex: 0 0 24px;
        width: 24px;
        border: none;
        background: var(--surface-alt);
        color: var(--accent);
        font-size: 14px;
        font-weight: 800;
        line-height: 1;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        user-select: none;
        transition: background 0.12s ease, color 0.12s ease;
      }
      .num-stepper-btn.dec { border-right: 1px solid var(--border-subtle); }
      .num-stepper-btn.inc { border-left: 1px solid var(--border-subtle); }
      .num-stepper-btn:hover { background: var(--accent-active-bg); color: var(--text); }
      .num-stepper-btn:active { background: var(--accent); color: #000000; }
      .num-stepper.is-compact { width: 100%; min-width: 0; }
      .num-stepper.is-compact > .num-stepper-btn { width: 18px; flex: 0 0 18px; font-size: 12px; }
      .num-stepper.is-compact > input[type="number"],
      .num-stepper.is-compact > .num-stepper-display {
        flex: 1 1 0;
        min-width: 0;
        width: 100% !important;
        font-size: 11px !important;
        padding: 3px 2px !important;
      }
      .num-stepper-display {
        flex: 1 1 0;
        min-width: 0;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        color: var(--text);
        font-family: monospace;
        font-weight: 700;
        font-size: 12px;
        padding: 5px 4px;
        cursor: text;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        user-select: none;
      }
      .num-stepper.is-editing > .num-stepper-display { display: none; }
      .num-stepper:not(.is-editing) > input[type="number"] { display: none !important; }

      /* Global Style 6: Unified + Left Stripes */
      .top-island, .card, .left-sidebar, .modal-box, .craft-card {
        border: 1px solid var(--border-subtle) !important;
      }
      .card-header { border-bottom: 1px solid var(--border-subtle) !important; }
      .left-sidebar .sidebar-link {
        background: var(--surface-alt);
        border: 1px solid var(--border-subtle);
        transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
      }
      .left-sidebar .sidebar-link:hover {
        background: var(--surface-hover);
        border-color: var(--accent);
      }
      .left-sidebar .sidebar-link.active {
        background: var(--accent-active-bg);
        border-top: 1px solid var(--border-subtle) !important;
        border-right: 1px solid var(--border-subtle) !important;
        border-bottom: 1px solid var(--border-subtle) !important;
        border-left: 3px solid var(--accent) !important;
      }
      .spec-card, .summary-card, .stat-card {
        border-top: 1px solid var(--border-subtle) !important;
        border-right: 1px solid var(--border-subtle) !important;
        border-bottom: 1px solid var(--border-subtle) !important;
        border-left: 3px solid var(--accent) !important;
      }
      .side-price-column { gap: 0 !important; }
      .side-price-column > .recipe-callout {
        border: 1px solid var(--border-subtle) !important;
        border-bottom: none !important;
        border-radius: 12px 12px 0 0 !important;
        background: var(--surface) !important;
        margin-bottom: 0 !important;
      }
      .side-price-column > .kpi-grid {
        gap: 0 !important;
        background: var(--surface);
        border-left: 1px solid var(--border-subtle);
        border-right: 1px solid var(--border-subtle);
      }
      .side-price-column .kpi-card {
        border-top: 1px solid var(--border-subtle) !important;
        border-right: none !important;
        border-bottom: none !important;
        border-left-width: 3px !important;
        border-left-style: solid !important;
        border-radius: 0 !important;
        background: transparent;
        padding: 9px 14px;
      }
      .side-price-column > .save-craft-box,
      .side-price-column > .side-price-panel,
      .side-price-column > .collapsible-price-box {
        border-top: 1px solid var(--border-subtle) !important;
        border-right: 1px solid var(--border-subtle) !important;
        border-bottom: none !important;
        border-radius: 0 !important;
        margin-bottom: 0 !important;
        background: var(--surface) !important;
      }
      .side-price-column > .save-craft-box,
      .side-price-column > .side-price-panel {
        border-left: 1px solid var(--border-subtle) !important;
      }
      .side-price-column > .collapsible-price-box {
        border-left-width: 3px !important;
        border-left-style: solid !important;
      }
      .side-price-column > :last-child {
        border-bottom: 1px solid var(--border-subtle) !important;
        border-radius: 0 0 12px 12px !important;
      }
      .options-glow-box, #dailyBonusBox, #stationTaxBox {
        border-top: 1px solid var(--border-subtle) !important;
        border-right: 1px solid var(--border-subtle) !important;
        border-bottom: 1px solid var(--border-subtle) !important;
        border-left-width: 3px !important;
        border-left-style: solid !important;
        border-radius: 6px;
      }
      .field-box:not(#dailyBonusBox):not(#stationTaxBox),
      .quality-sell-panel,
      .quality-card {
        border-color: var(--border-subtle);
      }

      /* Apply Crafting's Unified + Left-Stripe style to Saved Crafts, Refining, Farming & Prices */
      .main-column .kpi-grid,
      .container .kpi-grid,
      .main-shell > .kpi-grid {
        gap: 8px;
      }
      .kpi-card {
        background: var(--surface) !important;
        border-top: 1px solid var(--border-subtle) !important;
        border-right: 1px solid var(--border-subtle) !important;
        border-bottom: 1px solid var(--border-subtle) !important;
        border-left-width: 3px !important;
        border-left-style: solid !important;
        border-left-color: var(--accent);
        border-radius: 6px;
      }
      .kpi-grid > .kpi-card:nth-child(1) { border-left-color: var(--success); }
      .kpi-grid > .kpi-card:nth-child(2) { border-left-color: var(--cyan); }
      .kpi-grid > .kpi-card:nth-child(3) { border-left-color: var(--gold); }
      .kpi-grid > .kpi-card:nth-child(4) { border-left-color: var(--purple); }
      .kpi-grid > .kpi-card:nth-child(5) { border-left-color: var(--accent); }
      .kpi-grid > .kpi-card:nth-child(6) { border-left-color: #93c5fd; }

      .side-price-panel {
        border: 1px solid var(--border-subtle) !important;
        background: var(--surface) !important;
        border-radius: 10px;
      }
      .btn-item:not(.active),
      .btn-toggle:not(.active),
      .crop-btn:not(.active),
      .tab-btn:not(.active),
      .tier-btn:not(.active),
      .pill-select {
        border-color: var(--border-subtle);
        background: var(--surface-alt);
      }
      .btn-item:not(.active):hover,
      .btn-toggle:not(.active):hover,
      .crop-btn:not(.active):hover,
      .tab-btn:not(.active):hover,
      .tier-btn:not(.active):hover,
      .pill-select:hover {
        border-color: var(--accent);
      }
      select.field-input,
      select.pill-select,
      select {
        background-color: var(--surface-well);
        border: 1px solid var(--border-subtle);
        color: var(--text);
        border-radius: 6px;
      }
      select.field-input:focus,
      select.pill-select:focus,
      select:focus {
        border-color: var(--accent);
        outline: none;
      }
      .prices-table th,
      .price-matrix-table th,
      .breakdown-table th {
        border-bottom: 1px solid var(--border-subtle) !important;
      }
      .prices-table td,
      .price-matrix-table td,
      .breakdown-table td {
        border-bottom-color: var(--border-subtle) !important;
      }
      .craft-card {
        border-left: 3px solid var(--accent) !important;
        border-radius: 8px;
        background: var(--surface) !important;
      }

      /* Dropdown z-index fix over blurred cards */
      .card:has(.tax-dropdown-menu.open),
      .options-glow-box:has(.tax-dropdown-menu.open),
      .field-box:has(.tax-dropdown-menu.open),
      .top-island:has(.tax-dropdown-menu.open),
      .sticky-top-wrapper:has(.tax-dropdown-menu.open) {
        position: relative;
        z-index: 450;
      }

      /* Atmospheric Canvas Themes */
      #albionCosmicStarfield {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
        pointer-events: none;
        display: none;
      }
      html[data-theme-fx]:not([data-theme-fx=""]) #albionCosmicStarfield { display: block; }
      html[data-theme-fx]:not([data-theme-fx=""]) .main-shell { position: relative; z-index: 1; }
      html[data-theme-fx]:not([data-theme-fx=""]) .card,
      html[data-theme-fx]:not([data-theme-fx=""]) .top-island,
      html[data-theme-fx]:not([data-theme-fx=""]) .left-sidebar,
      html[data-theme-fx]:not([data-theme-fx=""]) .side-price-panel,
      html[data-theme-fx]:not([data-theme-fx=""]) .save-craft-box,
      html[data-theme-fx]:not([data-theme-fx=""]) .recipe-callout,
      html[data-theme-fx]:not([data-theme-fx=""]) .collapsible-price-box,
      html[data-theme-fx]:not([data-theme-fx=""]) .modal-box {
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }
      html[data-theme-fx]:not([data-theme-fx=""]) .btn-action:not(.btn-secondary):not(.btn-danger) { color: #09090b; }
      .btn-action.btn-secondary {
        background: var(--surface-well) !important;
        color: var(--text) !important;
        border: 1px solid var(--border-subtle) !important;
      }
      .btn-action.btn-secondary:hover {
        background: var(--surface-hover) !important;
        border-color: var(--accent) !important;
      }
      .btn-action.btn-danger {
        background: var(--surface-well) !important;
        color: var(--danger) !important;
        border: 1px solid rgba(239, 68, 68, 0.35) !important;
      }
      .btn-action.btn-danger:hover {
        background: rgba(239, 68, 68, 0.14) !important;
        border-color: var(--danger) !important;
      }

      /* Theme Selector Modal with Live Animated Preview */
      .theme-picker-backdrop {
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.72);
        z-index: 2000;
        align-items: center;
        justify-content: center;
        padding: 16px;
      }
      .theme-picker-backdrop.open { display: flex; }
      .theme-picker-modal {
        background: var(--surface);
        border: 1px solid var(--border-subtle);
        border-radius: 12px;
        width: 100%;
        max-width: 580px;
        padding: 16px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.75);
      }
      .theme-picker-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 10px;
        margin-bottom: 12px;
        border-bottom: 1px solid var(--border-subtle);
        font-size: 13px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--accent);
      }
      .theme-picker-grid {
        display: grid;
        grid-template-columns: 190px 1fr;
        gap: 14px;
        align-items: stretch;
      }
      .theme-picker-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 360px;
        overflow-y: auto;
        padding-right: 4px;
      }
      .theme-picker-opt {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--surface-alt);
        border: 1px solid var(--border-subtle);
        color: var(--text);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        text-align: left;
      }
      .theme-picker-opt:hover { background: var(--surface-hover); border-color: var(--accent); }
      .theme-picker-opt.active {
        border-left: 3px solid var(--accent);
        background: var(--accent-active-bg);
      }
      .theme-preview-box {
        position: relative;
        overflow: hidden;
        border-radius: 10px;
        padding: 14px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 10px;
        border: 1px solid var(--border-subtle);
        min-height: 250px;
      }
      #themePreviewCanvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .theme-preview-ui {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .theme-preview-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 6px 10px;
        border-radius: 6px;
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
      }
      .theme-preview-card {
        border-radius: 8px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .theme-preview-kpi {
        border-radius: 4px;
        padding: 5px 8px;
        font-size: 11px;
        font-weight: 800;
        font-family: monospace;
        display: flex;
        justify-content: space-between;
      }
      .theme-preview-btn {
        border-radius: 6px;
        padding: 6px 10px;
        font-size: 11px;
        font-weight: 800;
        text-align: center;
      }
    `;
    document.head.appendChild(style);

    const footer = document.createElement('div');
    footer.id = 'sidebarThemeFooter';
    footer.className = 'sidebar-theme-footer';

    const curTheme = THEMES.find((t) => t.id === getSavedThemeId()) || THEMES[0];

    const openBtn = document.createElement('button');
    openBtn.id = 'sidebarThemeOpenBtn';
    openBtn.type = 'button';
    openBtn.className = 'sidebar-theme-btn';
    openBtn.title = `Theme: ${curTheme.name} (Click to open selector)`;
    openBtn.innerHTML = `<span class="theme-active-dot" style="background: ${curTheme.swatch};"></span><span class="sidebar-link-label">Theme</span>`;
    footer.appendChild(openBtn);

    // Build Theme Selector Modal with LIVE animated canvas preview + Apply to All Pages button
    const backdrop = document.createElement('div');
    backdrop.id = 'themePickerModal';
    backdrop.className = 'theme-picker-backdrop';
    backdrop.innerHTML = `
      <div class="theme-picker-modal">
        <div class="theme-picker-header">
          <span>Select Theme</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" id="themeApplyAllBtn" class="btn-action" style="padding:4px 10px;font-size:10px;">Apply to All Pages</button>
            <button type="button" id="themePickerCloseBtn" style="background:none;border:none;color:var(--text-muted);font-size:16px;cursor:pointer;">✕</button>
          </div>
        </div>
        <div class="theme-picker-grid">
          <div id="themePickerList" class="theme-picker-list"></div>
          <div id="themePreviewBox" class="theme-preview-box">
            <canvas id="themePreviewCanvas"></canvas>
            <div id="themePreviewUi" class="theme-preview-ui"></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const previewBox = backdrop.querySelector('#themePreviewBox');
    const previewCanvas = backdrop.querySelector('#themePreviewCanvas');
    const previewUi = backdrop.querySelector('#themePreviewUi');
    const previewCtx = previewCanvas && previewCanvas.getContext ? previewCanvas.getContext('2d') : null;
    const listEl = backdrop.querySelector('#themePickerList');
    const closeBtn = backdrop.querySelector('#themePickerCloseBtn');
    const applyAllBtn = backdrop.querySelector('#themeApplyAllBtn');
    if (applyAllBtn) {
      applyAllBtn.onclick = () => {
        const cur = getSavedThemeId();
        applyTheme(cur, true);
        applyAllBtn.textContent = '✓ Applied to All!';
        setTimeout(() => { applyAllBtn.textContent = 'Apply to All Pages'; }, 1800);
      };
    }

    const prevState = {
      running: false,
      rafId: null,
      mode: null,
      w: 320,
      h: 260,
      particles: [],
      pointer: { x: 0, y: 0, targetX: 0, targetY: 0 },
    };

    function previewLoop(now) {
      if (!prevState.running || !previewCtx) return;
      if (prevState.mode) {
        drawFxFrame(previewCtx, prevState.mode, prevState.w, prevState.h, prevState.particles, now * 0.001, prevState.pointer, 0, true);
      } else {
        previewCtx.clearRect(0, 0, prevState.w, prevState.h);
      }
      prevState.rafId = window.requestAnimationFrame(previewLoop);
    }

    function stopPreviewAnim() {
      prevState.running = false;
      if (prevState.rafId != null && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(prevState.rafId);
      }
      prevState.rafId = null;
    }

    function renderPreview(theme) {
      if (!previewBox || !previewUi || !theme) return;
      const v = theme.vars;
      previewBox.style.background = v['--bg'];
      previewBox.style.borderColor = v['--border-subtle'];
      previewUi.innerHTML = `
        <div class="theme-preview-top" style="background:${v['--surface']};border:1px solid ${v['--border-subtle']};color:${v['--accent']};backdrop-filter:blur(6px);">
          <span>${theme.name}</span>
          <span style="color:${v['--text-muted']};font-weight:600;">${theme.fx ? 'Animated' : 'Static'}</span>
        </div>
        <div class="theme-preview-card" style="background:${v['--surface']};border:1px solid ${v['--border-subtle']};backdrop-filter:blur(6px);">
          <div class="theme-preview-kpi" style="background:${v['--surface-alt']};border-left:3px solid #22c55e;color:${v['--text']};">
            <span style="color:#22c55e;">PROFIT</span>
            <span>+124,500 s</span>
          </div>
          <div class="theme-preview-kpi" style="background:${v['--surface-alt']};border-left:3px solid #38bdf8;color:${v['--text']};">
            <span style="color:#38bdf8;">FOCUS</span>
            <span>185 S/FP</span>
          </div>
          <div class="theme-preview-btn" style="background:${v['--accent']};color:#000000;">
            Save Craft
          </div>
        </div>
      `;

      if (previewCanvas && previewCtx && typeof window.requestAnimationFrame === 'function') {
        const w = (previewBox.clientWidth || 320);
        const h = (previewBox.clientHeight || 260);
        prevState.w = w;
        prevState.h = h;
        previewCanvas.width = w;
        previewCanvas.height = h;
        prevState.mode = theme.fx || null;
        prevState.particles = prevState.mode ? seedParticles(prevState.mode, w, h) : [];
        if (!prevState.running) {
          prevState.running = true;
          prevState.rafId = window.requestAnimationFrame(previewLoop);
        }
      }
    }

    if (previewBox) {
      previewBox.onmousemove = (e) => {
        if (!previewBox.getBoundingClientRect) return;
        const r = previewBox.getBoundingClientRect();
        prevState.pointer.targetX = ((e.clientX - r.left) / (r.width || 1) - 0.5) * -2;
        prevState.pointer.targetY = ((e.clientY - r.top) / (r.height || 1) - 0.5) * -2;
      };
    }

    function renderThemeList() {
      if (!listEl) return;
      const activeId = getSavedThemeId();
      listEl.innerHTML = '';
      THEMES.forEach((t) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'theme-picker-opt' + (t.id === activeId ? ' active' : '');
        btn.innerHTML = `<span class="theme-active-dot" style="background:${t.swatch};"></span><span>${t.name}</span>`;
        btn.onmouseenter = () => renderPreview(t);
        btn.onfocus = () => renderPreview(t);
        btn.onclick = () => {
          applyTheme(t.id);
          renderThemeList();
          renderPreview(t);
        };
        listEl.appendChild(btn);
      });
    }

    openBtn.onclick = () => {
      const cur = THEMES.find((t) => t.id === getSavedThemeId()) || THEMES[0];
      renderThemeList();
      backdrop.classList.add('open');
      renderPreview(cur);
    };
    const closeModal = () => {
      backdrop.classList.remove('open');
      stopPreviewAnim();
    };
    if (closeBtn) closeBtn.onclick = closeModal;
    backdrop.onclick = (e) => { if (e.target === backdrop) closeModal(); };

    sidebar.appendChild(footer);
  }

  function formatAlbionNumber(raw, maxDecimals = 1) {
    if (raw === '' || raw === null || raw === undefined) return '';
    const num = Number(raw);
    if (!Number.isFinite(num)) return String(raw);
    return num.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: maxDecimals,
    });
  }

  function enhanceNumberInput(input) {
    if (!input || input.dataset.stepperWrapped === '1') return;
    if (input.parentElement && input.parentElement.classList.contains('num-stepper')) return;
    input.dataset.stepperWrapped = '1';

    const wrap = document.createElement('span');
    const isCompact = input.classList.contains('price-matrix-input') || input.classList.contains('inline-input');
    wrap.className = 'num-stepper' + (isCompact ? ' is-compact' : '');

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.className = 'num-stepper-btn dec';
    decBtn.tabIndex = -1;
    decBtn.textContent = '−';
    decBtn.title = 'Decrease';

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.className = 'num-stepper-btn inc';
    incBtn.tabIndex = -1;
    incBtn.textContent = '+';
    incBtn.title = 'Increase';

    const display = document.createElement('span');
    display.className = 'num-stepper-display';
    display.title = input.title || 'Click to edit';
    const syncDisplay = () => {
      if (input.style && input.style.color) display.style.color = input.style.color;
      display.textContent = formatAlbionNumber(input.value, 1);
    };

    const protoDesc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    if (protoDesc && protoDesc.get && protoDesc.set) {
      Object.defineProperty(input, 'value', {
        configurable: true,
        get() { return protoDesc.get.call(this); },
        set(v) {
          protoDesc.set.call(this, v);
          syncDisplay();
        },
      });
    }

    display.addEventListener('click', () => {
      wrap.classList.add('is-editing');
      input.focus();
      if (typeof input.select === 'function') input.select();
    });
    input.addEventListener('focus', () => wrap.classList.add('is-editing'));
    input.addEventListener('blur', () => {
      wrap.classList.remove('is-editing');
      syncDisplay();
    });
    input.addEventListener('input', syncDisplay);
    input.addEventListener('change', syncDisplay);

    const stepBy = (dir) => {
      if (input.disabled) return;
      const step = parseFloat(input.step) || 1;
      const min = input.min !== '' && !Number.isNaN(parseFloat(input.min)) ? parseFloat(input.min) : 0;
      const max = input.max !== '' && !Number.isNaN(parseFloat(input.max)) ? parseFloat(input.max) : Infinity;
      const cur = parseFloat(input.value);
      const base = Number.isNaN(cur) ? 0 : cur;
      const next = Math.min(max, Math.max(min, Number((base + dir * step).toFixed(4))));
      input.value = String(next);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    };

    decBtn.addEventListener('click', () => stepBy(-1));
    incBtn.addEventListener('click', () => stepBy(1));

    const parent = input.parentNode;
    if (!parent) return;
    parent.insertBefore(wrap, input);
    wrap.appendChild(decBtn);
    wrap.appendChild(display);
    wrap.appendChild(input);
    wrap.appendChild(incBtn);
    syncDisplay();
  }

  function enhanceAllNumberInputs(root = document) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    root.querySelectorAll('input[type="number"]').forEach(enhanceNumberInput);
  }

  function startStepperObserver() {
    enhanceAllNumberInputs(document);
    if (typeof MutationObserver === 'undefined' || !document.body) return;
    const obs = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.matches && node.matches('input[type="number"]')) {
            enhanceNumberInput(node);
          } else {
            enhanceAllNumberInputs(node);
          }
        });
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  // Main background atmospheric canvas state
  const fxState = {
    initialized: false,
    mode: null,
    running: false,
    rafId: null,
    canvas: null,
    ctx: null,
    width: 0,
    height: 0,
    particles: [],
    pointer: { x: 0, y: 0, targetX: 0, targetY: 0 },
  };

  function ensureFxCanvas() {
    if (fxState.initialized || !document.body) return;
    if (typeof window.requestAnimationFrame !== 'function') return;
    fxState.initialized = true;

    const canvas = document.createElement('canvas');
    canvas.id = 'albionCosmicStarfield';
    document.body.insertBefore(canvas, document.body.firstChild);

    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;
    fxState.canvas = canvas;
    fxState.ctx = ctx;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxState.width = window.innerWidth || 1280;
      fxState.height = window.innerHeight || 720;
      canvas.width = Math.floor(fxState.width * dpr);
      canvas.height = Math.floor(fxState.height * dpr);
      canvas.style.width = `${fxState.width}px`;
      canvas.style.height = `${fxState.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (fxState.mode) fxState.particles = seedParticles(fxState.mode, fxState.width, fxState.height);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      if (!fxState.running || (fxState.mode !== 'cosmic' && fxState.mode !== 'blackhole')) return;
      if (!fxState.width || !fxState.height) return;
      fxState.pointer.targetX = (e.clientX / fxState.width - 0.5) * -2;
      fxState.pointer.targetY = (e.clientY / fxState.height - 0.5) * -2;
    }, { passive: true });

    resize();
  }

  function mainFxLoop(now) {
    if (!fxState.running || !fxState.ctx) return;
    drawFxFrame(fxState.ctx, fxState.mode, fxState.width, fxState.height, fxState.particles, now * 0.001, fxState.pointer, window.scrollY || 0, false);
    fxState.rafId = window.requestAnimationFrame(mainFxLoop);
  }

  function syncFxCanvas(fxMode) {
    if (fxMode) {
      ensureFxCanvas();
      if (!fxState.ctx) return;
      if (fxState.mode !== fxMode) {
        fxState.mode = fxMode;
        fxState.particles = seedParticles(fxMode, fxState.width, fxState.height);
      }
      if (!fxState.running) {
        fxState.running = true;
        fxState.rafId = window.requestAnimationFrame(mainFxLoop);
      }
    } else if (fxState.running) {
      fxState.running = false;
      fxState.mode = null;
      if (fxState.rafId != null && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(fxState.rafId);
      }
      fxState.rafId = null;
      if (fxState.ctx) fxState.ctx.clearRect(0, 0, fxState.width, fxState.height);
    }
  }

  // Apply theme immediately before first paint
  applyTheme(getSavedThemeId());

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      injectSidebarThemePicker();
      startStepperObserver();
      const t = THEMES.find((x) => x.id === getSavedThemeId()) || THEMES[0];
      syncFxCanvas(t.fx || null);
    });
  } else {
    injectSidebarThemePicker();
    startStepperObserver();
    const t = THEMES.find((x) => x.id === getSavedThemeId()) || THEMES[0];
    syncFxCanvas(t.fx || null);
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
    formatNum: formatAlbionNumber,
  };
})();
