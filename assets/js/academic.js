(() => {
  const input = document.getElementById('publication-search');
  if (!input) return;
  const items = Array.from(document.querySelectorAll('.publication-item'));
  const status = document.getElementById('search-status');
  input.addEventListener('input', () => {
    const query = input.value.trim().toLocaleLowerCase();
    let visible = 0;
    items.forEach(item => {
      const matches = item.textContent.toLocaleLowerCase().includes(query);
      item.hidden = !matches;
      if (matches) visible++;
    });
    status.textContent = query ? `${visible} of ${items.length} publications match.` : '';
  });
})();
