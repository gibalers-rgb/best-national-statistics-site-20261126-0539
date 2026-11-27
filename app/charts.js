// Hand-drawn SVG charts for the NSO Nusaraya site.
//
// No library, no network: every chart is a string of SVG built from the
// numbers in data.js. Each function takes plain arrays and returns the
// markup for one chart, with a <title> so screen readers can name it and
// axis labels so the figures read without hovering.

const PALETTE = ['#0c5a52', '#d9931e', '#7a9e7e', '#4a6f8a', '#b45309', '#8a6fb8'];

const W = 640;
const H = 300;
const PAD = { top: 16, right: 14, bottom: 30, left: 52 };

function svgOpen(title, width = W, height = H) {
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${title}"><title>${title}</title>`;
}

function fmtNum(n, digits = 1) {
  return Number(n).toLocaleString('en-US', { maximumFractionDigits: digits });
}

// Pick a round top for an axis that holds the biggest value with headroom.
function axisTop(values) {
  const top = Math.max(...values.map((v) => Math.abs(v)));
  if (top <= 0) return 1;
  const step = 10 ** Math.floor(Math.log10(top));
  return Math.ceil(top / step) * step;
}

function gridLines(top, bottom, plotH, plotW) {
  let out = '';
  for (let i = 0; i <= 4; i += 1) {
    const y = PAD.top + (plotH * i) / 4;
    const val = top - ((top - bottom) * i) / 4;
    out += `<line class="grid" x1="${PAD.left}" y1="${y}" x2="${PAD.left + plotW}" y2="${y}"/>`;
    out += `<text class="axis" x="${PAD.left - 8}" y="${y + 4}" text-anchor="end">${fmtNum(val)}</text>`;
  }
  return out;
}

// A line chart: one series over the given labels (years, usually).
export function lineChart({ title, labels, values, unit = '' }) {
  const top = axisTop(values);
  const bottom = Math.min(0, ...values);
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const x = (i) => PAD.left + (plotW * i) / Math.max(1, labels.length - 1);
  const y = (v) => PAD.top + plotH * (1 - (v - bottom) / (top - bottom));
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="${PALETTE[0]}"><title>${labels[i]}: ${fmtNum(v)}${unit}</title></circle>`).join('');
  const labelsSvg = labels.map((label, i) =>
    `<text class="axis" x="${x(i).toFixed(1)}" y="${H - 10}" text-anchor="middle">${label}</text>`).join('');
  return `${svgOpen(title)}${gridLines(top, bottom, plotH, plotW)}`
    + `<polyline points="${points}" fill="none" stroke="${PALETTE[0]}" stroke-width="2.5" stroke-linejoin="round"/>`
    + `${dots}${labelsSvg}</svg>`;
}

// A vertical bar chart: one bar per label, values on top of each bar.
// Bars grow from a zero baseline, so a negative value (GDP fell 3.8% in
// 2020) hangs below the line instead of vanishing.
export function barChart({ title, labels, values, unit = '' }) {
  const top = axisTop(values);
  const bottom = Math.min(0, ...values);
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const span = top - bottom;
  const baseline = PAD.top + (plotH * top) / span;
  const slot = plotW / labels.length;
  const barW = Math.min(46, slot * 0.62);
  let bars = '';
  values.forEach((v, i) => {
    const h = (plotH * Math.abs(v)) / span;
    const bx = PAD.left + slot * i + (slot - barW) / 2;
    const by = v >= 0 ? baseline - h : baseline;
    const labelY = v >= 0 ? by - 5 : by + h + 14;
    bars += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${PALETTE[i % PALETTE.length]}" rx="3"><title>${labels[i]}: ${fmtNum(v)}${unit}</title></rect>`;
    bars += `<text class="value" x="${(bx + barW / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle">${fmtNum(v)}</text>`;
    bars += `<text class="axis" x="${(bx + barW / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle">${labels[i]}</text>`;
  });
  return `${svgOpen(title)}${gridLines(top, bottom, plotH, plotW)}${bars}</svg>`;
}

// A horizontal bar chart: label on the left, bar growing right, value at
// the end of the bar. Suits long category names.
export function hbarChart({ title, labels, values, unit = '' }) {
  const height = Math.max(180, labels.length * 44 + 30);
  const top = axisTop(values);
  const left = 150;
  const plotW = W - left - 64;
  const rowH = (height - 30) / labels.length;
  let rows = '';
  values.forEach((v, i) => {
    const y = 14 + rowH * i;
    const w = (plotW * v) / top;
    rows += `<text class="axis" x="${left - 10}" y="${(y + rowH / 2 + 4).toFixed(1)}" text-anchor="end">${labels[i]}</text>`;
    rows += `<rect x="${left}" y="${(y + 7).toFixed(1)}" width="${w.toFixed(1)}" height="${(rowH - 16).toFixed(1)}" fill="${PALETTE[i % PALETTE.length]}" rx="3"><title>${labels[i]}: ${fmtNum(v)}${unit}</title></rect>`;
    rows += `<text class="value" x="${(left + w + 7).toFixed(1)}" y="${(y + rowH / 2 + 4).toFixed(1)}">${fmtNum(v)}${unit}</text>`;
  });
  return `${svgOpen(title, W, height)}${rows}</svg>`;
}

// A donut: one ring segment per part, with a big centre figure. Segments
// are drawn as stroked circle arcs using dash patterns.
export function donutChart({ title, parts, centre }) {
  const total = parts.reduce((sum, p) => sum + p.value, 0) || 1;
  const cx = 130;
  const cy = 130;
  const r = 96;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  let rings = '';
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const len = Math.max(0, frac * circ - (parts.length > 1 ? 2 : 0));
    rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"><title>${p.label}: ${fmtNum(p.value)}%</title></circle>`;
    offset += frac * circ;
  });
  const legend = parts.map((p, i) =>
    `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${p.label} — ${fmtNum(p.value)}%</li>`).join('');
  return `<div class="donut-wrap">${svgOpen(title, 260, 260)}${rings}`
    + `<text class="donut-centre" x="${cx}" y="${cy + 7}" text-anchor="middle">${centre}</text></svg>`
    + `<ul class="legend">${legend}</ul></div>`;
}
