(() => {
  const title = document.querySelector('#projects a[href^="commodity.html"]');
  if (!title || typeof FEED_PRICES === 'undefined') return;

  const meal = FEED_PRICES.map((row) => row[0]);
  const oil = FEED_PRICES.map((row) => row[1]);

  const text = {
    en: {
      find: 'Fish oil more than tripled between October 2025 and October 2026. Fishmeal rose 79%.',
      oil: 'Fish oil', meal: 'Fishmeal', unit: 'USD/t', open: 'Explore the chart'
    },
    tr: {
      find: 'Balık yağı Ekim 2025 ile Ekim 2026 arasında üç katını aştı. Balık unu %79 arttı.',
      oil: 'Balık yağı', meal: 'Balık unu', unit: 'USD/ton', open: 'Grafiği inceleyin'
    },
    fr: {
      find: 'Entre octobre 2025 et octobre 2026, l’huile de poisson a plus que triplé. La farine a pris 79 %.',
      oil: 'Huile de poisson', meal: 'Farine de poisson', unit: 'USD/t', open: 'Explorer le graphique'
    }
  };

  const points = (values) => values
    .map((v, i) => `${((i * 600) / (values.length - 1)).toFixed(1)},${(156 - (v * 150) / 8000).toFixed(1)}`)
    .join(' ');

  document.head.insertAdjacentHTML('beforeend', `<style>
    .teaser { max-width: 640px; margin-top: 28px; }
    .teaser svg { display: block; width: 100%; height: 150px; border-bottom: 1px solid var(--line); }
    .teaser polyline { fill: none; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
    .teaser .key { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 28px; margin: 12px 0 18px; }
    .teaser .find { font-size: 1.25rem; line-height: 1.45; }
    .teaser a { display: inline-block; margin-top: 14px; color: var(--ice); }
    .teaser a:hover { color: var(--ink); }
  </style>`);

  const box = document.createElement('div');
  box.className = 'teaser';
  box.innerHTML = `
    <svg viewBox="0 0 600 160" preserveAspectRatio="none" aria-hidden="true">
      <polyline points="${points(meal)}" style="stroke:var(--mist);stroke-width:2"/>
      <polyline points="${points(oil)}" style="stroke:var(--ice);stroke-width:3"/>
    </svg>
    <div class="key">
      <span>2013–2026</span>
      <span class="meal" style="color:var(--mist)"></span>
      <span class="oil" style="color:var(--ice)"></span>
    </div>
    <p class="find"></p>
    <a></a>`;
  title.closest('.item').append(box);

  const root = document.documentElement;
  const link = box.querySelector('a');

  function update() {
    const lang = text[root.lang] ? root.lang : 'en';
    const t = text[lang];
    const price = (v) => `${new Intl.NumberFormat(lang, { useGrouping: 'always' }).format(v)} ${t.unit}`;
    box.querySelector('.find').textContent = t.find;
    box.querySelector('.oil').textContent = `${t.oil} ${price(oil.at(-1))}`;
    box.querySelector('.meal').textContent = `${t.meal} ${price(meal.at(-1))}`;
    link.textContent = t.open;
    link.href = title.href = `commodity.html?lang=${lang}`;
  }

  update();
  new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ['lang'] });
})();
