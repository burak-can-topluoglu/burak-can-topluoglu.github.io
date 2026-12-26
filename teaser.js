(() => {
  const title = document.querySelector('#projects a[href^="commodity.html"]');
  if (!title) return;

  // commodity.html ile aynı veri: her çeyrekten bir kayıt, USD/ton
  const oil = [
    2325,2525,2125,1925,1875,1925,2000,1875,2525,2525,1925,2025,2025,2325,
    2225,2175,1725,1375,1225,1525,2025,2525,1325,1525,1525,1725,1875,1825,
    1825,2325,2150,2050,2475,1800,2050,2050,3325,3225,3625,4050,4250,4350,
    4350,5250,5150,5000,5150,3150,2550,2550,2150,2350,3050,3550,7550,7850
  ];
  const meal = [
    2065,2090,1660,1415,1435,1585,1890,1785,2370,1990,1610,1640,1910,1560,
    1840,1520,1490,1410,1360,1410,1960,1740,1560,1590,1540,1510,1560,1260,
    1305,1700,1410,1430,1540,1575,1610,1660,1760,1760,1760,1620,1775,1855,
    2005,2060,1930,1760,1680,1410,1530,1630,1685,1800,2230,2480,3510,3225
  ];

  const text = {
    en: {
      find: 'Fish oil more than tripled between October 2025 and October 2026. Fishmeal rose 79%.',
      oil: 'Fish oil', meal: 'Fishmeal', open: 'Explore the chart'
    },
    tr: {
      find: 'Balık yağı Ekim 2025 ile Ekim 2026 arasında üç katını aştı. Balık unu %79 arttı.',
      oil: 'Balık yağı', meal: 'Balık unu', open: 'Grafiği inceleyin'
    },
    fr: {
      find: 'Entre octobre 2025 et octobre 2026, l’huile de poisson a plus que triplé. La farine a pris 79 %.',
      oil: 'Huile de poisson', meal: 'Farine de poisson', open: 'Explorer le graphique'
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
    const price = (v) => new Intl.NumberFormat(lang, { useGrouping: 'always' }).format(v) + ' USD';
    box.querySelector('.find').textContent = t.find;
    box.querySelector('.oil').textContent = `${t.oil} ${price(oil.at(-1))}`;
    box.querySelector('.meal').textContent = `${t.meal} ${price(meal.at(-1))}`;
    link.textContent = t.open;
    link.href = title.href = `commodity.html?lang=${lang}`;
  }

  update();
  new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ['lang'] });
})();
