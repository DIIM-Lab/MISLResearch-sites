document.addEventListener('DOMContentLoaded', () => {
  const panel = document.querySelector('.ai-filter');
  const form = document.querySelector('#ai-filters');
  const sections = [...document.querySelectorAll('.ai-project-section')];
  const status = document.querySelector('#ai-filter-status');
  const empty = document.querySelector('#ai-no-results');
  const inputs = [...form.querySelectorAll('input[type="checkbox"]')];
  const savedOpen = new Map();
  let filtering = false;

  function update() {
    const selected = inputs.filter(input => input.checked).map(input => input.value);
    const active = selected.length > 0;
    const projects = new Set();
    sections.forEach(section => {
      const details = section.querySelector('details');
      if (active && !filtering) savedOpen.set(details, details.open);
      let count = 0;
      section.querySelectorAll('.ai-card').forEach(card => {
        const tags = card.dataset.tags.split(' ');
        const match = selected.every(tag => tags.includes(tag));
        card.hidden = !match;
        if (match) { count++; projects.add(card.dataset.project); }
      });
      section.hidden = count === 0;
      section.querySelector('[data-category-count]').textContent = `${count} ${count === 1 ? 'project' : 'projects'}`;
      if (active && count) details.open = true;
      else if (!active && filtering && savedOpen.has(details)) details.open = savedOpen.get(details);
    });
    if (!active && filtering) savedOpen.clear();
    filtering = active;
    const labels = inputs.filter(input => input.checked).map(input => input.closest('label').textContent.trim());
    status.textContent = `${projects.size} ${projects.size === 1 ? 'project' : 'projects'}${active ? ' match the selected filters' : ' available'}.` +
      (active ? ` Selected: ${labels.join(', ')}.` : '');
    empty.hidden = projects.size !== 0;
  }

  panel.hidden = false;
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update, 0));
  document.querySelectorAll('.ai-tag-button').forEach(button => {
    button.disabled = false;
    button.addEventListener('click', () => {
      const input = inputs.find(item => item.value === button.dataset.tag);
      if (!input) return;
      input.checked = true;
      update();
      panel.querySelector('details').open = true;
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  function openHash() {
    const section = document.getElementById(location.hash.slice(1));
    if (section && section.matches('.ai-project-section')) section.querySelector('details').open = true;
  }
  document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => {
    const section = document.getElementById(link.hash.slice(1));
    if (section && section.matches('.ai-project-section')) section.querySelector('details').open = true;
  }));
  window.addEventListener('hashchange', openHash);
  openHash();
  update();
});
