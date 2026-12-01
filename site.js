const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

menu.hidden = false;
nav.classList.add('has-toggle');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}

menu.addEventListener('click', () => {
  setMenu(menu.getAttribute('aria-expanded') === 'false');
});

nav.addEventListener('click', (event) => {
  if (!event.target.closest('a')) return;
  const wasOpen = menu.getAttribute('aria-expanded') === 'true';
  setMenu(false);
  if (wasOpen) menu.focus({ preventScroll: true });
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const catalog = document.querySelector('.catalog');
if (catalog) {
  const controls = catalog.querySelector('.catalog-controls');
  const query = controls.querySelector('input');
  const category = controls.querySelector('select');
  const count = controls.querySelector('.catalog-count');
  const noMatch = catalog.querySelector('.empty-result');
  const formatNumber = new Intl.NumberFormat('en');
  const groups = [...catalog.querySelectorAll('.publication-group')].map((group) => ({
    element: group,
    category: group.dataset.category,
    entries: [...group.querySelectorAll('.paper')].map((paper) => ({
      element: paper,
      text: normalize(paper.querySelector('.paper-details').textContent + ' ' + (paper.querySelector('time')?.dateTime ?? '')),
    })),
  }));

  function normalize(text) {
    return text.normalize('NFKD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^\p{Letter}\p{Number}]+/gu, ' ').trim();
  }

  function update() {
    const terms = normalize(query.value).split(' ').filter(Boolean);
    let total = 0;
    for (const group of groups) {
      let matches = 0;
      for (const entry of group.entries) {
        const visible = (!category.value || category.value === group.category) && terms.every((term) => entry.text.includes(term));
        entry.element.hidden = !visible;
        if (visible) matches += 1;
      }
      group.element.hidden = matches === 0;
      total += matches;
    }
    noMatch.hidden = total > 0;
    count.textContent = total === 1 ? '1 publication' : formatNumber.format(total) + ' publications';
  }

  function showTarget(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target?.closest('[hidden]')) return;
    query.value = '';
    category.value = '';
    update();
  }

  controls.hidden = false;
  controls.addEventListener('submit', (event) => event.preventDefault());
  query.addEventListener('input', update);
  category.addEventListener('change', update);
  catalog.querySelector('.catalog-links').addEventListener('click', (event) => {
    const href = event.target.closest('a')?.getAttribute('href');
    if (href?.startsWith('#')) showTarget(href);
  });
  window.addEventListener('hashchange', () => showTarget(window.location.hash));
  update();
}
