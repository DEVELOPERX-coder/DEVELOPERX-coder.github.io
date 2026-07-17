const DEVELOPERX = {
  assetBase() {
    // Depth-aware base so CSS/JSON work from / and /leetcode/* (and local previews)
    const path = window.location.pathname || '';
    if (path.includes('/leetcode/')) return '../assets/';
    return 'assets/';
  },

  async loadProblems() {
    const res = await fetch(`${this.assetBase()}data/problems.json`);
    if (!res.ok) throw new Error('Failed to load problems');
    return res.json();
  },

  difficultyClass(difficulty) {
    return `badge badge-${difficulty.toLowerCase()}`;
  },

  getProblemById(problems, id) {
    return problems.find((p) => p.id === id);
  },

  renderTags(tags) {
    return tags.map((t) => `<span class="tag">${t}</span>`).join('');
  },

  renderExamples(examples) {
    return examples
      .map(
        (ex) => `
      <div class="example-block">
        <div class="label">Input</div>
        ${ex.input}
        <div class="label" style="margin-top:0.75rem">Output</div>
        ${ex.output}
        ${ex.explanation ? `<div class="label" style="margin-top:0.75rem">Explanation</div>${ex.explanation}` : ''}
      </div>`
      )
      .join('');
  },

  renderConstraints(constraints) {
    return `<ul class="constraints-list">${constraints.map((c) => `<li>${c}</li>`).join('')}</ul>`;
  },

  escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  async copyCode(btn, code) {
    try {
      await navigator.clipboard.writeText(code);
      btn.classList.add('copied');
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Copied!`;
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy`;
      }, 2000);
    } catch {
      btn.textContent = 'Failed';
    }
  },

  highlightNav() {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-links a').forEach((link) => {
      const href = link.getAttribute('href');
      if (path === href || (href !== '/' && path.startsWith(href))) {
        link.classList.add('active');
      }
    });
  },

  THEME_KEY: 'mosmo-theme',

  getPreferredTheme() {
    try {
      const stored = localStorage.getItem(this.THEME_KEY);
      if (stored === 'light' || stored === 'dark') return stored;
    } catch {
      /* ignore */
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  },

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(this.THEME_KEY, theme);
    } catch {
      /* ignore */
    }
    // Swap highlight.js theme on problem pages if both stylesheets are present
    document.querySelectorAll('link[data-hljs-theme]').forEach((link) => {
      link.disabled = link.getAttribute('data-hljs-theme') !== theme;
    });
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', theme === 'dark' ? 'Light mode' : 'Dark mode');
    });
  },

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || this.getPreferredTheme();
    this.applyTheme(current === 'dark' ? 'light' : 'dark');
  },

  initTheme() {
    this.applyTheme(this.getPreferredTheme());

    document.querySelectorAll('.nav-inner').forEach((inner) => {
      if (inner.querySelector('.theme-toggle')) return;

      let actions = inner.querySelector('.nav-actions');
      if (!actions) {
        actions = document.createElement('div');
        actions.className = 'nav-actions';
        const links = inner.querySelector('.nav-links');
        if (links) {
          // Wrap links + toggle together on the right
          const wrap = document.createElement('div');
          wrap.className = 'nav-actions';
          links.replaceWith(wrap);
          wrap.appendChild(links);
          wrap.appendChild(this.createThemeToggle());
        } else {
          actions.appendChild(this.createThemeToggle());
          inner.appendChild(actions);
        }
      } else if (!actions.querySelector('.theme-toggle')) {
        actions.appendChild(this.createThemeToggle());
      }
    });
  },

  createThemeToggle() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    btn.setAttribute('aria-label', 'Toggle color theme');
    btn.innerHTML = `
      <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z"/>
      </svg>
      <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
      </svg>
    `;
    btn.addEventListener('click', () => this.toggleTheme());
    return btn;
  },
};

// Apply theme ASAP if this script loads in head/body before paint finishes
(function earlyTheme() {
  try {
    const key = 'mosmo-theme';
    let theme = localStorage.getItem(key);
    if (theme !== 'light' && theme !== 'dark') {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', theme);
  } catch {
    /* ignore */
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  DEVELOPERX.highlightNav();
  DEVELOPERX.initTheme();
});