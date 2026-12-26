(() => {
  // Bölüm ikonları: [gri çizgiler, mavi çizgi]
  const icons = {
    projects: [
      'M4 44L20 36L32 46L48 34L62 42L76 30L92 36M4 56L22 52L38 56L56 50L74 54L92 48',
      'M4 34L20 40L34 26L48 30L64 12L78 18L92 6'
    ],
    experience: [
      'M24 22H38V32H24ZM38 22H52V32H38ZM52 22H66V32H52ZM38 12H52V22H38ZM72 32V12H80V32M6 57q7-5 14 0t14 0 14 0 14 0 14 0 14 0',
      'M10 32H88L80 48H20Z'
    ],
    skills: [
      'M4 8C30 8 34 32 56 32M4 20C28 20 36 32 56 32M4 32H56M4 44C28 44 36 32 56 32M4 56C30 56 34 32 56 32',
      'M56 32H92'
    ],
    education: [
      'M16 6H80V58H16ZM26 18H58M26 27H70M26 36H50',
      'M48 48c4-8 7-8 7-2s4 4 6 0 4-3 5 0 3 2 5-1'
    ]
  };

  Object.entries(icons).forEach(([id, [grey, blue]]) => {
    const title = document.querySelector(`#${id} h2`);
    if (!title) return;
    title.insertAdjacentHTML('beforeend',
      `<svg viewBox="0 0 96 64" aria-hidden="true"
        style="display:block;width:clamp(84px,9vw,120px);height:auto;margin-top:24px;fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round">
        <path d="${grey}" style="stroke:var(--mist)"/>
        <path d="${blue}" style="stroke:var(--ice);stroke-width:2.5"/>
      </svg>`);
  });

  // Dil düğmelerindeki bayraklar
  const flags = {
    en: `<path fill="#012169" d="M0 0h30v20H0z"/>
      <path stroke="#fff" stroke-width="4" d="M0 0l30 20M30 0L0 20"/>
      <path stroke="#c8102e" stroke-width="1.6" d="M0 0l30 20M30 0L0 20"/>
      <path stroke="#fff" stroke-width="6.6" d="M15 0v20M0 10h30"/>
      <path stroke="#c8102e" stroke-width="4" d="M15 0v20M0 10h30"/>`,
    tr: `<path fill="#e30a17" d="M0 0h30v20H0z"/>
      <circle cx="10" cy="10" r="5" fill="#fff"/>
      <circle cx="11.25" cy="10" r="4" fill="#e30a17"/>
      <path fill="#fff" d="M13.92 10L18.44 8.53L15.64 12.38V7.62L18.44 11.47Z"/>`,
    fr: `<path fill="#0055a4" d="M0 0h10v20H0z"/>
      <path fill="#fff" d="M10 0h10v20H10z"/>
      <path fill="#ef4135" d="M20 0h10v20H20z"/>`
  };

  document.querySelectorAll('button[data-lang]').forEach((button) => {
    const flag = flags[button.dataset.lang];
    if (!flag) return;
    button.insertAdjacentHTML('afterbegin',
      `<svg class="flag" viewBox="0 0 30 20" width="18" height="12" aria-hidden="true">${flag}</svg>`);
  });

  document.head.insertAdjacentHTML('beforeend', `<style>
    .flag { margin-right: 6px; vertical-align: -1px; }
    @media (max-width: 480px) {
      header button[data-lang] { padding: 2px 5px; font-size: .875rem; }
      .flag { width: 15px; height: 10px; margin-right: 4px; }
    }
  </style>`);
})();
