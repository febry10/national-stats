// Statistik Nusantara — hand-rolled SVG charts. No library: each function returns an SVG
// string drawn from plain data, with axis labels, gridlines and <title> tooltips so every
// point can be read exactly. Charts scale to their card via a viewBox.

export const PALETTE = ['#0c5b66', '#c8432b', '#e3a72f', '#3e7d4e', '#5b7fa6', '#7a5ba6', '#b0713a', '#4aa3a2', '#8c8c6a', '#94557d'];

export function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function fmtFixed(n, digits) {
  return n.toFixed(digits).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Smallest "round" step (1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10 × a power of ten) that is >= v.
function niceStep(v) {
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const unit = v / pow;
  for (const s of [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10]) if (unit <= s) return s * pow;
  return 10 * pow;
}

// Snap a data range to round axis bounds: returns {min, max, ticks} with ticks intervals.
function axisRange(rawMin, rawMax) {
  const step = niceStep((rawMax - rawMin) / 4);
  const min = Math.floor(rawMin / step) * step;
  const ticks = Math.max(1, Math.ceil((rawMax - min) / step));
  return { min, max: min + ticks * step, ticks };
}

// Line chart over {year, value} points. opts: {unit, color, min, max, height}
export function lineChart(points, opts = {}) {
  const w = 720, h = opts.height || 300, padL = 52, padR = 18, padT = 18, padB = 34;
  const color = opts.color || PALETTE[0];
  const unit = opts.unit || '';
  let rawMin = Math.min(...points.map(p => p.value));
  let rawMax = Math.max(...points.map(p => p.value));
  if (opts.min === undefined) rawMin = rawMin > 0 ? Math.max(0, rawMin - (rawMax - rawMin) * 0.3) : rawMin * 1.1;
  if (opts.max === undefined) rawMax = rawMax + (rawMax - rawMin) * 0.04;
  const range = axisRange(opts.min !== undefined ? opts.min : rawMin, opts.max !== undefined ? opts.max : rawMax);
  const min = range.min, max = range.max;
  const iw = w - padL - padR, ih = h - padT - padB;
  const x0 = points[0].year, x1 = points[points.length - 1].year;
  const X = yr => padL + ((yr - x0) / (x1 - x0)) * iw;
  const Y = v => padT + (1 - (v - min) / (max - min)) * ih;
  let grid = '';
  const yStep = (max - min) / range.ticks;
  for (let i = 0; i <= range.ticks; i++) {
    const v = min + yStep * i;
    const y = Y(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" class="grid"/>` +
      `<text x="${padL - 8}" y="${y + 4}" class="axis lab-r">${fmtFixed(v, opts.decimals || 0)}${unit}</text>`;
  }
  let xlabels = '';
  const step = Math.max(1, Math.round(points.length / 6));
  points.forEach((p, i) => {
    if (i % step === 0 || i === points.length - 1) {
      xlabels += `<text x="${X(p.year)}" y="${h - 10}" class="axis lab-c">${p.year}</text>`;
    }
  });
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(p.year).toFixed(1)},${Y(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${X(x1).toFixed(1)},${Y(min)} L${X(x0).toFixed(1)},${Y(min)} Z`;
  const dots = points.map(p =>
    `<circle cx="${X(p.year)}" cy="${Y(p.value)}" r="4" class="dot" fill="${color}"><title>${p.year}: ${fmtFixed(p.value, opts.decimals !== undefined ? opts.decimals : 1)}${unit}</title></circle>`).join('');
  const first = points[0], last = points[points.length - 1];
  const labels =
    `<text x="${X(first.year) + 2}" y="${Y(first.value) - 10}" class="val">${fmtFixed(first.value, opts.decimals !== undefined ? opts.decimals : 1)}${unit}</text>` +
    `<text x="${X(last.year) - 2}" y="${Y(last.value) - 10}" class="val lab-r">${fmtFixed(last.value, opts.decimals !== undefined ? opts.decimals : 1)}${unit}</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.label || 'Line chart')}">${grid}` +
    `<path d="${area}" fill="${color}" opacity="0.12"/><path d="${path}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>${dots}${labels}${xlabels}</svg>`;
}

// Vertical bar chart over {year|label, value}; handles negative values with a zero line.
export function barChart(points, opts = {}) {
  const w = 720, h = opts.height || 300, padL = 52, padR = 14, padT = 22, padB = 34;
  const color = opts.color || PALETTE[0];
  const unit = opts.unit || '';
  let rawMin = Math.min(0, ...points.map(p => p.value));
  let rawMax = Math.max(...points.map(p => p.value)) * 1.08;
  if (rawMin < 0) rawMin *= 1.15;
  const range = axisRange(rawMin, rawMax);
  const min = rawMin < 0 ? range.min : 0, max = range.max;
  const iw = w - padL - padR, ih = h - padT - padB;
  const Y = v => padT + (1 - (v - min) / (max - min)) * ih;
  let grid = '';
  const step = (max - min) / range.ticks;
  for (let i = 0; i <= range.ticks; i++) {
    const v = min + step * i;
    grid += `<line x1="${padL}" y1="${Y(v)}" x2="${w - padR}" y2="${Y(v)}" class="${Math.abs(v) < 1e-9 ? 'zero' : 'grid'}"/>` +
      `<text x="${padL - 8}" y="${Y(v) + 4}" class="axis lab-r">${fmtFixed(v, opts.decimals || 0)}${unit}</text>`;
  }
  const slot = iw / points.length;
  const bw = Math.min(46, slot * 0.62);
  let bars = '';
  points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const yTop = Y(Math.max(p.value, 0)), yBot = Y(Math.min(p.value, 0));
    const fill = p.value < 0 ? PALETTE[1] : color;
    const name = p.year !== undefined ? p.year : p.label;
    bars += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw}" height="${Math.max(2, yBot - yTop).toFixed(1)}" rx="3" fill="${fill}"><title>${name}: ${fmtFixed(p.value, opts.decimals !== undefined ? opts.decimals : 1)}${unit}</title></rect>` +
      `<text x="${cx}" y="${(p.value >= 0 ? yTop - 6 : yBot + 15).toFixed(1)}" class="val lab-c">${fmtFixed(p.value, opts.decimals !== undefined ? opts.decimals : 1)}</text>` +
      `<text x="${cx}" y="${h - 10}" class="axis lab-c">${name}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.label || 'Bar chart')}">${grid}${bars}</svg>`;
}

// Horizontal bars for ranked lists: [{label, value, display}].
export function hBars(rows, opts = {}) {
  const rowH = 34, w = 720, h = rows.length * rowH + 8, padL = 168, padR = 74;
  const max = Math.max(...rows.map(r => r.value));
  const color = opts.color || PALETTE[0];
  let out = '';
  rows.forEach((r, i) => {
    const y = i * rowH + 6;
    const bw = ((w - padL - padR) * r.value) / max;
    out += `<text x="${padL - 10}" y="${y + 17}" class="axis lab-r">${esc(r.label)}</text>` +
      `<rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="22" rx="4" fill="${color}"><title>${esc(r.label)}: ${esc(r.display)}</title></rect>` +
      `<text x="${(padL + bw + 8).toFixed(1)}" y="${y + 17}" class="val">${esc(r.display)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.label || 'Ranked bars')}">${out}</svg>`;
}

// Donut from [{label, value}] with a centre caption; legend is rendered by the caller.
export function donut(parts, opts = {}) {
  const size = 260, cx = size / 2, cy = size / 2, r = 96, sw = 40;
  const total = parts.reduce((s, p) => s + p.value, 0);
  const C = 2 * Math.PI * r;
  let acc = 0, arcs = '';
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const len = Math.max(0, frac * C - 2);
    arcs += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="${sw}" ` +
      `stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-acc * C).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"><title>${esc(p.label)}: ${fmtFixed(frac * 100, 1)}%</title></circle>`;
    acc += frac;
  });
  const centre = `<text x="${cx}" y="${cy - 4}" class="donut-big lab-c">${esc(opts.centreTop || '')}</text>` +
    `<text x="${cx}" y="${cy + 20}" class="donut-small lab-c">${esc(opts.centreBottom || '')}</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img" aria-label="${esc(opts.label || 'Donut chart')}">${arcs}${centre}</svg>`;
}

export function donutLegend(parts) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  return `<ul class="legend">${parts.map((p, i) =>
    `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span><span class="legend-name">${esc(p.label)}</span><span class="legend-val">${fmtFixed((p.value / total) * 100, 1)}%</span></li>`).join('')}</ul>`;
}

// Population pyramid from rows top-to-bottom: {band, male, female} in percent.
// Bars grow out of a labelled centre gutter that carries the age band.
export function pyramid(rows, opts = {}) {
  const w = 720, rowH = 25, h = rows.length * rowH + 30, mid = w / 2, gap = 34, half = 268;
  const max = opts.max || 6;
  let out = `<text x="${mid - gap - half}" y="14" class="axis">Male, % of population</text>` +
    `<text x="${mid + gap + half}" y="14" class="axis lab-r">Female, % of population</text>`;
  rows.forEach((r, i) => {
    const y = 22 + i * rowH;
    const mw = (r.male / max) * half, fw = (r.female / max) * half;
    out += `<rect x="${(mid - gap - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="17" rx="3" fill="${PALETTE[0]}"><title>Age ${esc(r.band)} male: ${r.male}%</title></rect>` +
      `<rect x="${mid + gap}" y="${y}" width="${fw.toFixed(1)}" height="17" rx="3" fill="${PALETTE[1]}"><title>Age ${esc(r.band)} female: ${r.female}%</title></rect>` +
      `<text x="${mid - gap - mw - 6}" y="${y + 13}" class="axis lab-r">${r.male}</text>` +
      `<text x="${mid + gap + fw + 6}" y="${y + 13}" class="axis">${r.female}</text>` +
      `<text x="${mid}" y="${y + 13}" class="axis lab-c band">${esc(r.band)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Population pyramid by age and sex">${out}</svg>`;
}
