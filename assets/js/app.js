const DEVELOPERX = {
  async loadProblems() {
    const res = await fetch('/assets/data/problems.json');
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
};

document.addEventListener('DOMContentLoaded', () => {
  DEVELOPERX.highlightNav();
});