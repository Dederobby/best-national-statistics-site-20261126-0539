// charts.js — grafik kanvas buatan sendiri (tanpa library) untuk DataNusa.
// Satu tugas: menggambar grafik batang, garis, dan batang berkelompok dari
// larik angka, lengkap dengan label nilai dan sumbu. Semua grafik digambar
// ulang setiap kali halaman dirender, jadi selalu cocok dengan datanya.

function setupCanvas(canvas, cssHeight) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = cssHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function niceMax(values) {
  const max = Math.max.apply(null, values);
  const min = Math.min.apply(null, values.concat([0]));
  const span = max - min || 1;
  const step = Math.pow(10, Math.floor(Math.log10(span)));
  const top = Math.ceil(max / step) * step;
  return { min: min < 0 ? Math.floor(min / step) * step : 0, max: top === max ? top + step : top };
}

function drawAxes(ctx, x0, y0, x1, y1, gridlines) {
  ctx.strokeStyle = '#d8d2c4';
  ctx.lineWidth = 1;
  ctx.fillStyle = '#6b7280';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  gridlines.forEach(function (g) {
    ctx.beginPath();
    ctx.moveTo(x0, g.y);
    ctx.lineTo(x1, g.y);
    ctx.stroke();
    ctx.fillText(g.label, x0 - 8, g.y);
  });
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0, y1);
  ctx.stroke();
}

// Grafik batang vertikal. values: [{label, value}], format: fungsi angka->teks.
function barChart(canvas, series, opts) {
  const height = opts.height || 260;
  const box = setupCanvas(canvas, height);
  const ctx = box.ctx;
  const padL = 52, padR = 12, padT = 26, padB = 30;
  const plotW = box.width - padL - padR;
  const plotH = box.height - padT - padB;
  const bounds = niceMax(series.map(function (s) { return s.value; }));
  const yFor = function (v) { return padT + plotH - ((v - bounds.min) / (bounds.max - bounds.min)) * plotH; };
  const gridlines = [];
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = bounds.min + ((bounds.max - bounds.min) * i) / steps;
    gridlines.push({ y: yFor(v), label: opts.format(v) });
  }
  drawAxes(ctx, padL, padT, box.width - padR, padT + plotH, gridlines);
  const slot = plotW / series.length;
  const barW = Math.min(56, slot * 0.62);
  series.forEach(function (s, i) {
    const cx = padL + slot * i + slot / 2;
    const y = yFor(s.value);
    const zeroY = yFor(0);
    const top = Math.min(y, zeroY);
    const h = Math.abs(zeroY - y);
    ctx.fillStyle = s.value < 0 ? '#c0392b' : (opts.color || '#0d7a68');
    ctx.beginPath();
    ctx.roundRect(cx - barW / 2, top, barW, Math.max(h, 2), 3);
    ctx.fill();
    ctx.fillStyle = '#1a2a33';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(opts.format(s.value), cx, top - 5);
    ctx.fillStyle = '#6b7280';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(String(s.label), cx, padT + plotH + 8);
  });
}

// Grafik garis dengan titik dan area. values: [{label, value}].
function lineChart(canvas, series, opts) {
  const height = opts.height || 260;
  const box = setupCanvas(canvas, height);
  const ctx = box.ctx;
  const padL = 52, padR = 16, padT = 26, padB = 30;
  const plotW = box.width - padL - padR;
  const plotH = box.height - padT - padB;
  const bounds = niceMax(series.map(function (s) { return s.value; }));
  const yFor = function (v) { return padT + plotH - ((v - bounds.min) / (bounds.max - bounds.min)) * plotH; };
  const xFor = function (i) { return padL + (plotW * i) / (series.length - 1); };
  const gridlines = [];
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = bounds.min + ((bounds.max - bounds.min) * i) / steps;
    gridlines.push({ y: yFor(v), label: opts.format(v) });
  }
  drawAxes(ctx, padL, padT, box.width - padR, padT + plotH, gridlines);
  const color = opts.color || '#0d7a68';
  ctx.beginPath();
  series.forEach(function (s, i) {
    if (i === 0) ctx.moveTo(xFor(i), yFor(s.value));
    else ctx.lineTo(xFor(i), yFor(s.value));
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.lineTo(xFor(series.length - 1), padT + plotH);
  ctx.lineTo(xFor(0), padT + plotH);
  ctx.closePath();
  ctx.fillStyle = color + '22';
  ctx.fill();
  series.forEach(function (s, i) {
    const x = xFor(i), y = yFor(s.value);
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#1a2a33';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(opts.format(s.value), x, y - 9);
    ctx.fillStyle = '#6b7280';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(String(s.label), x, padT + plotH + 8);
  });
}

// Grafik batang berkelompok (dua seri berdampingan per label).
// groups: [{label, a, b}], aLabel/bLabel: nama seri.
function groupedBarChart(canvas, groups, opts) {
  const height = opts.height || 260;
  const box = setupCanvas(canvas, height);
  const ctx = box.ctx;
  const padL = 52, padR = 12, padT = 26, padB = 30;
  const plotW = box.width - padL - padR;
  const plotH = box.height - padT - padB;
  const all = [];
  groups.forEach(function (g) { all.push(g.a, g.b); });
  const bounds = niceMax(all);
  const yFor = function (v) { return padT + plotH - ((v - bounds.min) / (bounds.max - bounds.min)) * plotH; };
  const gridlines = [];
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = bounds.min + ((bounds.max - bounds.min) * i) / steps;
    gridlines.push({ y: yFor(v), label: opts.format(v) });
  }
  drawAxes(ctx, padL, padT, box.width - padR, padT + plotH, gridlines);
  const slot = plotW / groups.length;
  const barW = Math.min(30, slot * 0.3);
  groups.forEach(function (g, i) {
    const cx = padL + slot * i + slot / 2;
    [['a', g.a, opts.colorA || '#0d7a68'], ['b', g.b, opts.colorB || '#e9a13b']].forEach(function (pair, j) {
      const x = cx + (j === 0 ? -barW - 2 : 2);
      const y = yFor(pair[1]);
      ctx.fillStyle = pair[2];
      ctx.beginPath();
      ctx.roundRect(x, y, barW, padT + plotH - y, 3);
      ctx.fill();
    });
    ctx.fillStyle = '#1a2a33';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(opts.format(g.a), cx - barW / 2 - 2, yFor(g.a) - 4);
    ctx.fillText(opts.format(g.b), cx + barW / 2 + 2, yFor(g.b) - 4);
    ctx.fillStyle = '#6b7280';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(String(g.label), cx, padT + plotH + 8);
  });
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const legendY = 12;
  ctx.fillStyle = opts.colorA || '#0d7a68';
  ctx.fillRect(padL, legendY - 5, 12, 10);
  ctx.fillStyle = '#1a2a33';
  ctx.fillText(opts.aLabel, padL + 17, legendY);
  const wA = ctx.measureText(opts.aLabel).width;
  ctx.fillStyle = opts.colorB || '#e9a13b';
  ctx.fillRect(padL + 22 + wA, legendY - 5, 12, 10);
  ctx.fillStyle = '#1a2a33';
  ctx.fillText(opts.bLabel, padL + 39 + wA, legendY);
}
