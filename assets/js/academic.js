(() => {
  const input = document.getElementById('publication-search');
  if (!input) return;
  const items = Array.from(document.querySelectorAll('.publication-item'));
  const status = document.getElementById('search-status');
  const normalize = value => value.toLocaleLowerCase().replace(/\bxu\s+yang\b/g, 'x yang').replace(/\./g, '').replace(/\s+/g, ' ').trim();
  input.addEventListener('input', () => {
    const query = normalize(input.value);
    let visible = 0;
    items.forEach(item => {
      const matches = normalize(item.textContent).includes(query);
      item.hidden = !matches;
      if (matches) visible++;
    });
    status.textContent = query ? `${visible} of ${items.length} publications match.` : '';
  });
})();
