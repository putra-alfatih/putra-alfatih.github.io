(() => {
  const form = document.getElementById('education-filters');

  if (form) {
    const search = document.getElementById('education-search');
    const category = document.getElementById('education-category');
    const items = Array.from(document.querySelectorAll('.education-item'));
    const emptyState = document.getElementById('education-empty');
    const count = document.getElementById('education-count');

    const filterArticles = () => {
      const query = search.value.trim().toLocaleLowerCase('id');
      const selectedCategory = category.value;
      let visible = 0;

      items.forEach((item) => {
        const matchesQuery = !query || item.dataset.search.includes(query);
        const matchesCategory = !selectedCategory || item.dataset.category === selectedCategory;
        const isVisible = matchesQuery && matchesCategory;
        item.hidden = !isVisible;
        if (isVisible) visible += 1;
      });

      emptyState.classList.toggle('d-none', visible !== 0);
      count.textContent = `${visible} materi ditampilkan`;
    };

    search.addEventListener('input', filterArticles);
    category.addEventListener('change', filterArticles);
    form.addEventListener('reset', () => window.requestAnimationFrame(filterArticles));
    filterArticles();
  }
})();
