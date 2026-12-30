(() => {
  const panel = document.querySelector('.symptom-filter');
  const status = panel.querySelector('[role="status"]');
  const cards = document.querySelectorAll('#nerve-region-links [data-region]');

  function filterRegions() {
    const regions = panel.querySelector('input:checked')?.dataset.regions?.split(' ');
    const choice = panel.querySelector('input:checked')?.value;
    for (const link of panel.querySelectorAll('[data-compare]')) {
      link.hidden = link.dataset.compare !== choice;
    }
    let visible = 0;
    for (const card of cards) {
      card.hidden = Boolean(regions && !regions.includes(card.dataset.region));
      if (!card.hidden) visible += 1;
    }

    if (!regions) {
      status.textContent = status.dataset.all;
    } else {
      status.textContent = visible === 1
        ? status.dataset.one
        : status.dataset.many.replace('{count}', String(visible));
    }
  }

  function revealComparison() {
    if (!['#compare-knee', '#compare-thigh', '#compare-calf', '#compare-sole', '#compare-outer'].includes(location.hash)) return;
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.open = true;
  }
  panel.addEventListener('click', event => {
    const link = event.target.closest('[data-compare] a');
    if (link) document.getElementById(link.hash.slice(1)).open = true;
  });
  window.addEventListener('hashchange', revealComparison);
  revealComparison();
  panel.addEventListener('change', filterRegions);
  window.addEventListener('pageshow', filterRegions);
  filterRegions();
  panel.hidden = false;
})();
