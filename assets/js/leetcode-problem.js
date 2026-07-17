document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const contentEl = document.getElementById('problem-content');
  const videoEl = document.getElementById('problem-video');
  const breadcrumbTitle = document.getElementById('breadcrumb-title');

  if (!id) {
    window.location.href = '/leetcode/';
    return;
  }

  let problems;
  try {
    problems = await DEVELOPERX.loadProblems();
  } catch {
    contentEl.innerHTML = `<div class="empty-state"><h3>Could not load problem</h3></div>`;
    return;
  }

  const problem = DEVELOPERX.getProblemById(problems, id);
  if (!problem) {
    contentEl.innerHTML = `<div class="empty-state"><h3>Problem not found</h3><p><a href="/leetcode/">Back to all problems</a></p></div>`;
    return;
  }

  document.title = `${problem.number}. ${problem.title} — MOSMO`;
  breadcrumbTitle.textContent = problem.title;

  contentEl.innerHTML = `
    <div class="problem-meta">
      <h1 class="problem-title">${problem.number}. ${problem.title}</h1>
      <span class="${DEVELOPERX.difficultyClass(problem.difficulty)}">${problem.difficulty}</span>
      <div class="tags">${DEVELOPERX.renderTags(problem.tags)}</div>
      <a href="${problem.leetcodeUrl}" target="_blank" rel="noopener" class="btn btn-sm btn-secondary">
        Open on LeetCode ↗
      </a>
    </div>

    <div class="problem-description">${problem.description}</div>

    <h2 class="section-title">Examples</h2>
    ${DEVELOPERX.renderExamples(problem.examples)}

    <h2 class="section-title">Constraints</h2>
    ${DEVELOPERX.renderConstraints(problem.constraints)}

    <div class="code-section">
      <h2 class="section-title">Solution</h2>
      <div class="code-header">
        <span class="code-lang">${problem.code.language}</span>
        <button class="copy-btn" id="copy-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          Copy
        </button>
      </div>
      <div class="code-block">
        <pre><code class="language-${problem.code.language}" id="solution-code">${DEVELOPERX.escapeHtml(problem.code.solution)}</code></pre>
      </div>
    </div>
  `;

  videoEl.innerHTML = `
    <div class="video-card">
      <div class="video-card-header">
        <h3>Video Solution</h3>
        <span class="live-badge">Short</span>
      </div>
      <div class="video-wrapper">
        <iframe
          src="https://www.youtube.com/embed/${problem.youtubeId}?rel=0&modestbranding=1"
          title="${problem.title} — Video Solution"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
      <div class="video-links">
        <a href="https://www.youtube.com/shorts/${problem.youtubeId}" target="_blank" rel="noopener" class="video-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2c-.3-.4-.8-.6-1.3-.6-1.4 0-5.2 0-9.2 0-4 0-7.8 0-9.2 0-.5 0-1 .2-1.3.6C2 6.8 2 7.4 2 8.2v7.6c0 .8 0 1.4.5 2 .3.4.8.6 1.3.6 1.4 0 5.2 0 9.2 0 4 0 7.8 0 9.2 0 .5 0 1-.2 1.3-.6.5-.6.5-1.2.5-2V8.2c0-.8 0-1.4-.5-2zM10 15.5V8.5l6 3.5-6 3.5z"/></svg>
          Watch on YouTube
        </a>
        <a href="${problem.instagramUrl || 'https://www.instagram.com/mosmopen/'}" target="_blank" rel="noopener" class="video-link">
          Instagram @mosmopen
        </a>
        <a href="https://www.youtube.com/@mosmopen" target="_blank" rel="noopener" class="video-link">
          Channel @mosmopen
        </a>
      </div>
    </div>
  `;

  if (window.hljs) {
    hljs.highlightElement(document.getElementById('solution-code'));
  }

  document.getElementById('copy-btn')?.addEventListener('click', (e) => {
    DEVELOPERX.copyCode(e.currentTarget, problem.code.solution);
  });

  const sorted = [...problems].sort((a, b) => a.number - b.number);
  const idx = sorted.findIndex((p) => p.id === id);
  const prev = sorted[idx - 1];
  const next = sorted[idx + 1];

  if (prev || next) {
    const nav = document.createElement('nav');
    nav.className = 'problem-nav';
    nav.innerHTML = `
      ${prev ? `<a href="/leetcode/problem.html?id=${prev.id}" class="problem-nav-link">← ${prev.number}. ${prev.title}</a>` : '<span></span>'}
      ${next ? `<a href="/leetcode/problem.html?id=${next.id}" class="problem-nav-link next"> ${next.number}. ${next.title} →</a>` : '<span></span>'}
    `;
    contentEl.appendChild(nav);
  }
});