document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('problems-grid');
  const searchInput = document.getElementById('search');
  const filterPills = document.querySelectorAll('.filter-pill');
  let problems = [];
  let activeFilter = 'all';

  try {
    problems = await DEVELOPERX.loadProblems();
    render(problems);
  } catch {
    grid.innerHTML = `<div class="empty-state"><h3>Could not load problems</h3><p>Check that assets/data/problems.json exists.</p></div>`;
    return;
  }

  searchInput?.addEventListener('input', filter);
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeFilter = pill.dataset.filter;
      filter();
    });
  });

  function filter() {
    const query = (searchInput?.value || '').toLowerCase();
    const filtered = problems.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query)) ||
        String(p.number).includes(query);
      const matchesDiff = activeFilter === 'all' || p.difficulty.toLowerCase() === activeFilter;
      return matchesSearch && matchesDiff;
    });
    render(filtered);
  }

  function render(list) {
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state"><h3>No problems found</h3><p>Try a different search or filter.</p></div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (p) => `
      <article class="problem-card">
        <div class="problem-card-header">
          <span class="problem-card-number">#${p.number}</span>
          <span class="${DEVELOPERX.difficultyClass(p.difficulty)}">${p.difficulty}</span>
        </div>
        <h3><a href="/leetcode/problem.html?id=${p.id}">${p.title}</a></h3>
        <div class="tags">${DEVELOPERX.renderTags(p.tags)}</div>
        <div class="problem-card-footer">
          <span class="video-indicator">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            Video solution
          </span>
          <a href="/leetcode/problem.html?id=${p.id}" class="btn btn-sm btn-secondary">View →</a>
        </div>
      </article>`
      )
      .join('');
  }
});