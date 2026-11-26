// StatAtlas 图表库：把数列画成内联 SVG，不依赖任何外部库。
// 所有图表都带坐标轴、刻度与数值标签，在桌面与手机上都能读。

const COLORS = {
  teal: '#0e6b62',
  vermilion: '#c8401f',
  ochre: '#d9930d',
  slate: '#5a6b69',
  grid: '#e3e0d6',
  ink: '#1d2b2a',
};

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const stepRaw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(stepRaw)));
  const norm = stepRaw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step * 0.5; v += step) ticks.push(Math.round(v * 100) / 100);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + 'k';
  if (Number.isInteger(v)) return String(v);
  return String(Math.round(v * 10) / 10);
}

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

// 折线图：labels 为年份数组，values 为数值数组（null 表示缺失）
export function lineChart(labels, values, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 52, padR = 16, padT = 18, padB = 34;
  const pts = values.map((v, i) => ({ x: labels[i], v })).filter((p) => p.v !== null);
  const nums = pts.map((p) => p.v);
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const ticks = niceTicks(min, max);
  const tMin = ticks[0], tMax = ticks[ticks.length - 1];
  const iw = w - padL - padR, ih = h - padT - padB;
  const xAt = (i) => padL + (iw * i) / (labels.length - 1);
  const yAt = (v) => padT + ih - ((v - tMin) / (tMax - tMin)) * ih;
  let s = svgOpen(w, h, opts.label || '折线图');
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="none"/>`;
  for (const t of ticks) {
    const y = yAt(t);
    s += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${COLORS.grid}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${COLORS.slate}">${fmtTick(t)}</text>`;
  }
  labels.forEach((lb, i) => {
    if (i % 2 === 0 || labels.length <= 6) {
      s += `<text x="${xAt(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="${COLORS.slate}">${lb}</text>`;
    }
  });
  const path = pts.map((p, i) => {
    const idx = labels.indexOf(p.x);
    return `${i === 0 ? 'M' : 'L'}${xAt(idx).toFixed(1)},${yAt(p.v).toFixed(1)}`;
  }).join(' ');
  s += `<path d="${path}" fill="none" stroke="${opts.color || COLORS.teal}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (const p of pts) {
    const idx = labels.indexOf(p.x);
    s += `<circle cx="${xAt(idx)}" cy="${yAt(p.v)}" r="3.5" fill="#fff" stroke="${opts.color || COLORS.teal}" stroke-width="2"/>`;
  }
  const last = pts[pts.length - 1];
  const li = labels.indexOf(last.x);
  s += `<text x="${Math.min(xAt(li) + 10, w - padR - 60)}" y="${Math.max(yAt(last.v) - 8, padT + 4)}" font-size="12" font-weight="700" fill="${opts.color || COLORS.teal}">${last.v.toLocaleString('en-US')}</text>`;
  s += '</svg>';
  return s;
}

// 柱状图
export function barChart(labels, values, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 52, padR = 16, padT = 26, padB = 34;
  const max = Math.max(...values);
  const ticks = niceTicks(0, max);
  const tMax = ticks[ticks.length - 1];
  const iw = w - padL - padR, ih = h - padT - padB;
  const slot = iw / labels.length;
  const bw = Math.min(44, slot * 0.62);
  let s = svgOpen(w, h, opts.label || '柱状图');
  for (const t of ticks) {
    const y = padT + ih - (t / tMax) * ih;
    s += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${COLORS.grid}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${COLORS.slate}">${fmtTick(t)}</text>`;
  }
  labels.forEach((lb, i) => {
    const v = values[i];
    const bh = (v / tMax) * ih;
    const x = padL + slot * i + (slot - bw) / 2;
    const y = padT + ih - bh;
    const color = opts.highlightLast && i === labels.length - 1 ? COLORS.vermilion : (opts.color || COLORS.teal);
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${color}"/>`;
    if (opts.showValues !== false) {
      s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${COLORS.ink}">${v.toLocaleString('en-US')}</text>`;
    }
    if (i % 2 === 0 || labels.length <= 6) {
      s += `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="${COLORS.slate}">${lb}</text>`;
    }
  });
  s += '</svg>';
  return s;
}

// 分组柱状图：两组数列并列
export function groupedBarChart(labels, seriesA, seriesB, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 52, padR = 16, padT = 26, padB = 34;
  const max = Math.max(...seriesA.values, ...seriesB.values);
  const ticks = niceTicks(0, max);
  const tMax = ticks[ticks.length - 1];
  const iw = w - padL - padR, ih = h - padT - padB;
  const slot = iw / labels.length;
  const bw = Math.min(26, slot * 0.32);
  let s = svgOpen(w, h, opts.label || '分组柱状图');
  for (const t of ticks) {
    const y = padT + ih - (t / tMax) * ih;
    s += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${COLORS.grid}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${COLORS.slate}">${fmtTick(t)}</text>`;
  }
  labels.forEach((lb, i) => {
    const cx = padL + slot * i + slot / 2;
    for (const [series, color, off] of [[seriesA, COLORS.teal, -bw / 2 - 2], [seriesB, COLORS.vermilion, bw / 2 + 2]]) {
      const v = series.values[i];
      const bh = (v / tMax) * ih;
      s += `<rect x="${(cx + off - bw / 2).toFixed(1)}" y="${(padT + ih - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${color}"/>`;
    }
    if (i % 2 === 0 || labels.length <= 6) {
      s += `<text x="${cx.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="${COLORS.slate}">${lb}</text>`;
    }
  });
  s += `<g font-size="12" fill="${COLORS.ink}"><rect x="${padL}" y="2" width="12" height="12" rx="2" fill="${COLORS.teal}"/><text x="${padL + 17}" y="12">${seriesA.name}</text><rect x="${padL + 120}" y="2" width="12" height="12" rx="2" fill="${COLORS.vermilion}"/><text x="${padL + 137}" y="12">${seriesB.name}</text></g>`;
  s += '</svg>';
  return s;
}

// 环形图：parts 为 {name, share}，share 之和约 100
export function donutChart(parts, opts = {}) {
  const size = opts.size || 220;
  const r = 82, cx = size / 2, cy = size / 2, thick = 34;
  const colors = [COLORS.teal, COLORS.ochre, COLORS.vermilion, COLORS.slate];
  const total = parts.reduce((a, p) => a + p.share, 0);
  let s = svgOpen(size, size, opts.label || '环形图');
  let acc = 0;
  parts.forEach((p, i) => {
    const a0 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((acc + p.share) / total) * Math.PI * 2 - Math.PI / 2;
    acc += p.share;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi0 = cx + (r - thick) * Math.cos(a0), yi0 = cy + (r - thick) * Math.sin(a0);
    const xi1 = cx + (r - thick) * Math.cos(a1), yi1 = cy + (r - thick) * Math.sin(a1);
    s += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${r - thick},${r - thick} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
  });
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" fill="${COLORS.slate}">2024 年</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="15" font-weight="700" fill="${COLORS.ink}">三次产业</text>`;
  s += '</svg>';
  return s;
}

// 迷你折线（用于指标卡片）
export function sparkline(values, opts = {}) {
  const w = opts.width || 120, h = opts.height || 36;
  const nums = values.filter((v) => v !== null);
  const min = Math.min(...nums), max = Math.max(...nums);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = (w * i) / (values.length - 1);
    const y = v === null ? null : h - 4 - ((v - min) / span) * (h - 8);
    return { x, y };
  }).filter((p) => p.y !== null);
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${path}" fill="none" stroke="${opts.color || COLORS.teal}" stroke-width="2"/></svg>`;
}
