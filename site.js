(() => {
  const canvas = document.getElementById('field');
  const ctx = canvas.getContext('2d');
  const LINES = 34;
  const POINTS = 220;
  const REST = 0.5;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sabit tohum: çizim her ziyarette aynı görünür
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const noise = Array.from({ length: LINES }, () => {
    let v = 0;
    return Array.from({ length: POINTS + 1 }, () => (v = v * 0.86 + (random() - 0.5) * 0.62));
  });

  let split = still ? REST : 0.8; // çizgilerin birleştiği nokta
  let target = REST;
  let frame = 0;

  const clean = (x, h) => h * (0.68 - 0.38 * x + 0.05 * Math.sin(x * 7));

  function draw() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(148, 161, 171, .42)';
    noise.forEach((line, i) => {
      ctx.beginPath();
      line.forEach((n, j) => {
        const x = j / POINTS;
        let k = Math.max(0, Math.min(1, (x - split + 0.2) / 0.4));
        k = k * k * (3 - 2 * k);
        const raw = h * (0.1 + (0.8 * i) / (LINES - 1)) + n * h * 0.13;
        ctx.lineTo(x * w, raw + (clean(x, h) - raw) * k);
      });
      ctx.stroke();
    });

    ctx.lineWidth = 3;
    ctx.strokeStyle = '#a8d8f5';
    ctx.beginPath();
    const start = split + 0.12;
    for (let q = 0; q <= 100; q++) {
      const x = start + ((1 - start) * q) / 100;
      ctx.lineTo(x * w, clean(x, h));
    }
    ctx.stroke();
  }

  function step() {
    split += (target - split) * 0.09;
    const done = Math.abs(target - split) < 0.001;
    if (done) split = target;
    draw();
    frame = done ? 0 : requestAnimationFrame(step);
  }

  function moveTo(value) {
    target = Math.max(0.15, Math.min(0.8, value));
    if (still) {
      split = target;
      draw();
    } else if (!frame) {
      frame = requestAnimationFrame(step);
    }
  }

  canvas.addEventListener('pointermove', (e) => {
    const box = canvas.getBoundingClientRect();
    moveTo((e.clientX - box.left) / box.width);
  });
  canvas.addEventListener('pointerleave', () => moveTo(REST));

  new ResizeObserver(draw).observe(canvas);
  moveTo(REST);
})();
