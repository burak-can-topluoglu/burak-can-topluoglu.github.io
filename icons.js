(() => {
  // [gri çizgiler, mavi çizgi]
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
})();
