// StatAtlas 视图层：哈希路由 + 八个页面（首页、人口、经济、物价与就业、
// 贸易、国际比较、指标库、数据来源）。每个页面都由真实数据渲染，
// 每张图表、每张表格下方都写清来源与年份。

import { YEARS, SERIES, SOURCES, SECTORS_2024, PROVINCES_2024, PARTNERS_2024, COMPARE_2024, INDICATORS, CATEGORIES, seriesValue, fmt } from './data.js';
import { lineChart, barChart, groupedBarChart, donutChart } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function sourceLine(source) {
  return `<p class="src">来源：${esc(source)}</p>`;
}

function statCard(label, value, unit, sub, route) {
  const inner = `<div class="stat-num">${value}<span class="stat-unit">${unit}</span></div><div class="stat-label">${label}</div><div class="stat-sub">${sub}</div>`;
  return route ? `<a class="stat-card" href="${route}">${inner}</a>` : `<div class="stat-card">${inner}</div>`;
}

function sectionHead(kicker, title, lead) {
  return `<div class="section-head"><p class="kicker">${kicker}</p><h2>${title}</h2><p class="lead">${lead}</p></div>`;
}

// ---------- 首页 ----------
function viewHome() {
  return `
  <section class="hero">
    <p class="kicker">中国 · 国家统计图鉴 · 最新完整年度 2024</p>
    <h1>一个国家的数字，<br>一页看得明白。</h1>
    <p class="hero-lead">StatAtlas 把中国的人口、经济、物价、就业与贸易装进一个离线可用的小站：每张图都有来源，每组数字都能按年份查。先从 2024 年的六个关键数开始。</p>
    <form class="hero-search" id="hero-search" action="#/indicators">
      <input id="hero-q" type="search" placeholder="查一个指标，例如：人均 GDP、出生人口、CPI…" aria-label="搜索指标">
      <button type="submit">搜索指标</button>
    </form>
    <div class="year-picker">
      <label for="year-range">年份</label>
      <input id="year-range" type="range" min="2015" max="2024" step="1" value="2024">
      <output id="year-output" for="year-range">2024 年</output>
    </div>
    <div class="stat-grid" id="home-stats"></div>
    <p class="src">拖动年份滑块，六个数随之变化。城镇调查失业率自 2018 年起发布，2018 年前无值。</p>
  </section>

  <section class="card">
    <div class="card-head">
      <div><h2>国内生产总值：十年翻了一番</h2><p class="card-sub">2015–2024 年，万亿元人民币</p></div>
      <div class="toggle" role="group" aria-label="图表类型">
        <button data-chart="home-gdp" data-type="line" class="on">折线</button>
        <button data-chart="home-gdp" data-type="bar">柱状</button>
      </div>
    </div>
    <div id="chart-home-gdp"></div>
    ${sourceLine(SERIES.gdpYuan.source)}
  </section>

  <section class="link-grid">
    <a class="link-card" href="#/population"><span class="link-num">14.08 亿</span><h3>人口</h3><p>总人口连续第三年下降，城镇化率 67.0%，出生 954 万人。</p><span class="link-go">看人口 →</span></a>
    <a class="link-card" href="#/economy"><span class="link-num">134.9 万亿</span><h3>经济</h3><p>GDP 增长 5.0%，人均 GDP 13,303 美元，服务业占 56.7%。</p><span class="link-go">看经济 →</span></a>
    <a class="link-card" href="#/prices"><span class="link-num">+0.2%</span><h3>物价与就业</h3><p>CPI 全年仅涨 0.2%，城镇调查失业率 5.1%，人均可支配收入 41,314 元。</p><span class="link-go">看物价与就业 →</span></a>
    <a class="link-card" href="#/trade"><span class="link-num">9,922 亿</span><h3>贸易</h3><p>货物出口 3.58 万亿美元，顺差创纪录，达 9,922 亿美元。</p><span class="link-go">看贸易 →</span></a>
    <a class="link-card" href="#/compare"><span class="link-num">世界第 2</span><h3>国际比较</h3><p>与美国、德国、日本、印度、英国比 GDP、人均收入与寿命。</p><span class="link-go">去比较 →</span></a>
    <a class="link-card" href="#/indicators"><span class="link-num">24 项</span><h3>指标库</h3><p>全部关键指标一张表：值、年份、单位、来源，可搜索、可筛选。</p><span class="link-go">查指标 →</span></a>
  </section>

  <section class="card note-card">
    <h2>先读懂三句话</h2>
    <ol class="takeaways">
      <li><strong>人口在缩，但城市在长。</strong>2024 年末总人口 14.0828 亿，减少 139 万人；常住人口城镇化率升至 67.0%。</li>
      <li><strong>经济在长，但物价几乎没动。</strong>GDP 增长 5.0%，CPI 全年只涨 0.2%，是 2015 年以来第二低的年份。</li>
      <li><strong>出口是增长的主力。</strong>净出口对 GDP 增长的贡献约 1.5 个百分点，货物贸易顺差创下 9,922 亿美元的历史纪录。</li>
    </ol>
    <p class="src">口径：中国大陆，不含香港、澳门、台湾。详见<a href="#/sources">数据来源与方法</a>。</p>
  </section>`;
}

function bindHome() {
  const range = document.getElementById('year-range');
  const output = document.getElementById('year-output');
  const stats = document.getElementById('home-stats');
  function render(year) {
    output.textContent = year + ' 年';
    const unemp = seriesValue('unemployment', year);
    stats.innerHTML =
      statCard('国内生产总值', fmt(seriesValue('gdpYuan', year)), '万亿元', '当年价 · 国家统计局', '#/economy') +
      statCard('GDP 实际增速', fmt(seriesValue('gdpGrowth', year)), '%', '可比价 · 国家统计局', '#/economy') +
      statCard('年末总人口', fmt(seriesValue('population', year) / 100, 2), '亿人', '国家统计局', '#/population') +
      statCard('居民消费价格涨幅', fmt(seriesValue('cpi', year)), '%', 'CPI · 国家统计局', '#/prices') +
      statCard('城镇调查失业率', unemp === null ? '—' : fmt(unemp), '%', unemp === null ? '该指标自 2018 年起发布' : '年均值 · 国家统计局', '#/prices') +
      statCard('居民人均可支配收入', fmt(seriesValue('income', year), 0), '元', '国家统计局', '#/prices');
  }
  range.addEventListener('input', () => render(Number(range.value)));
  render(2024);
  bindChartToggle('home-gdp', (type) =>
    type === 'bar'
      ? barChart(YEARS, SERIES.gdpYuan.values, { label: '国内生产总值 2015–2024 年柱状图', highlightLast: true })
      : lineChart(YEARS, SERIES.gdpYuan.values, { label: '国内生产总值 2015–2024 年折线图' }));
  document.getElementById('hero-search').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('hero-q').value.trim();
    location.hash = '#/indicators' + (q ? '?q=' + encodeURIComponent(q) : '');
  });
}

// 图表类型切换：同一张图在折线与柱状之间切换
function bindChartToggle(key, render) {
  const box = document.getElementById('chart-' + key);
  if (!box) return;
  const buttons = document.querySelectorAll(`[data-chart="${key}"]`);
  function draw(type) {
    box.innerHTML = render(type);
    buttons.forEach((b) => b.classList.toggle('on', b.dataset.type === type));
  }
  buttons.forEach((b) => b.addEventListener('click', () => draw(b.dataset.type)));
  draw('line');
}

// ---------- 人口 ----------
function viewPopulation() {
  const rows = YEARS.map((y, i) => `<tr><th scope="row">${y}</th><td>${fmt(SERIES.population.values[i], 2)}</td><td>${fmt(SERIES.births.values[i], 0)}</td><td>${fmt(SERIES.deaths.values[i], 0)}</td><td>${fmt(SERIES.urbanRate.values[i])}</td></tr>`).join('');
  return `
  ${sectionHead('人口 · Population', '14.08 亿人，连续第三年减少', '2024 年末总人口 14.0828 亿人，比上年末减少 139 万人。出生 954 万人，死亡 1,093 万人，自然增长率为 -0.99‰。与此同时，城镇常住人口 9.4368 亿人，城镇化率 67.0%。')}
  <div class="stat-grid">
    ${statCard('年末总人口', '14.08', '亿人', '2024 年 · 减少 139 万人')}
    ${statCard('出生人口', '954', '万人', '2024 年 · 出生率 6.77‰')}
    ${statCard('死亡人口', '1,093', '万人', '2024 年 · 死亡率 7.76‰')}
    ${statCard('城镇化率', '67.0', '%', '常住人口口径 · 2024 年')}
    ${statCard('出生时预期寿命', '78.0', '岁', '2023 年 · 世界银行')}
    ${statCard('总和生育率', '1.0', '', '2023 年 · 国家统计局')}
  </div>
  <section class="card">
    <div class="card-head">
      <div><h2>出生与死亡：剪刀差从 2022 年开始</h2><p class="card-sub">2015–2024 年，万人</p></div>
      <div class="toggle" role="group" aria-label="图表类型">
        <button data-chart="pop-birth-death" data-type="bar" class="on">柱状</button>
        <button data-chart="pop-birth-death" data-type="line">折线</button>
      </div>
    </div>
    <div id="chart-pop-birth-death"></div>
    ${sourceLine(SERIES.births.source)}
    <p class="reading">怎么读：2016 年出生人口达到 1,786 万人的十年峰值，随后逐年回落；死亡人口在 2022 年首次突破 1,000 万人。两条线在 2022 年交叉，此后人口自然减少。</p>
  </section>
  <section class="card">
    <div class="card-head"><div><h2>总人口：2021 年见顶回落</h2><p class="card-sub">2015–2024 年末总人口，百万人</p></div></div>
    <div id="chart-pop-total"></div>
    ${sourceLine(SERIES.population.source)}
  </section>
  <section class="card">
    <h2>十年人口表</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>年份</th><th>年末总人口（百万人）</th><th>出生人口（万人）</th><th>死亡人口（万人）</th><th>城镇化率（%）</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${sourceLine(SERIES.population.source + '；城镇化率为常住人口城镇化率。')}
  </section>`;
}

function bindPopulation() {
  bindChartToggle('pop-birth-death', (type) =>
    type === 'line'
      ? lineChart(YEARS, SERIES.births.values, { label: '出生人口 2015–2024 年', color: '#0e6b62' })
      : groupedBarChart(YEARS, { name: '出生', values: SERIES.births.values }, { name: '死亡', values: SERIES.deaths.values }, { label: '出生与死亡人口 2015–2024 年' }));
  document.getElementById('chart-pop-total').innerHTML =
    lineChart(YEARS, SERIES.population.values, { label: '年末总人口 2015–2024 年', color: '#c8401f' });
}

// ---------- 经济 ----------
function viewEconomy() {
  const provRows = PROVINCES_2024.map((p, i) => `<tr><th scope="row">${i + 1}</th><td>${p.name}</td><td>${p.gdp.toLocaleString('en-US')}</td><td>+${fmt(p.growth)}%</td><td><span class="bar" style="--w:${Math.round((p.gdp / 141633) * 100)}%"></span></td></tr>`).join('');
  const sectorList = SECTORS_2024.map((s) => `<li><span class="dot" style="background:${s.name.startsWith('第一') ? '#0e6b62' : s.name.startsWith('第二') ? '#d9930d' : '#c8401f'}"></span><strong>${s.name}：${fmt(s.share)}%</strong> — ${s.note}</li>`).join('');
  return `
  ${sectionHead('经济 · Economy', '134.9 万亿元，增长 5.0%', '2024 年国内生产总值 134.9 万亿元，按不变价格计算比上年增长 5.0%。按美元计约 18.74 万亿美元，居世界第二；人均 GDP 13,303 美元。')}
  <div class="stat-grid">
    ${statCard('国内生产总值', '134.9', '万亿元', '2024 年 · 当年价')}
    ${statCard('GDP 实际增速', '5.0', '%', '2024 年 · 可比价')}
    ${statCard('人均 GDP', '13,303', '美元', '2024 年 · 世界银行')}
    ${statCard('GDP（购买力平价）', '38.19', '万亿美元', '2024 年 · 世界第一')}
    ${statCard('R&D 经费占比', '2.68', '%', '占 GDP 比重 · 2024 年')}
    ${statCard('粮食总产量', '7.07', '亿吨', '2024 年 · 连续十年超 6.5 亿吨')}
  </div>
  <section class="card">
    <div class="card-head">
      <div><h2>GDP：十年从 68.9 万亿到 134.9 万亿</h2><p class="card-sub">2015–2024 年，万亿元人民币</p></div>
      <div class="toggle" role="group" aria-label="图表类型">
        <button data-chart="eco-gdp" data-type="line" class="on">折线</button>
        <button data-chart="eco-gdp" data-type="bar">柱状</button>
      </div>
    </div>
    <div id="chart-eco-gdp"></div>
    ${sourceLine(SERIES.gdpYuan.source)}
  </section>
  <section class="card">
    <div class="card-head"><div><h2>增速：疫情低谷后的修复</h2><p class="card-sub">2015–2024 年实际增速，%</p></div></div>
    <div id="chart-eco-growth"></div>
    ${sourceLine(SERIES.gdpGrowth.source)}
    <p class="reading">怎么读：2020 年增速跌至 2.2%，2021 年反弹至 8.6%，2022 年回落到 3.0%，2023、2024 年稳定在 5.2% 与 5.0%。</p>
  </section>
  <section class="card two-col">
    <div>
      <h2>三次产业结构（2024 年）</h2>
      ${donutChart(SECTORS_2024)}
    </div>
    <div>
      <ul class="plain-list">${sectorList}</ul>
      <p class="reading">服务业连续十年是第一大产业；第二产业中制造业增加值约占 GDP 的 26%，仍是经济的压舱石。</p>
      ${sourceLine(SERIES.gdpYuan.source)}
    </div>
  </section>
  <section class="card">
    <h2>GDP 前五省份（2024 年）</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>排名</th><th>省份</th><th>GDP（亿元）</th><th>实际增速</th><th>规模</th></tr></thead>
      <tbody>${provRows}</tbody>
    </table></div>
    ${sourceLine(SOURCES.nbsYearbook + '。广东连续 36 年居全国首位。')}
  </section>`;
}

function bindEconomy() {
  bindChartToggle('eco-gdp', (type) =>
    type === 'bar'
      ? barChart(YEARS, SERIES.gdpYuan.values, { label: '国内生产总值 2015–2024 年柱状图', highlightLast: true })
      : lineChart(YEARS, SERIES.gdpYuan.values, { label: '国内生产总值 2015–2024 年折线图' }));
  document.getElementById('chart-eco-growth').innerHTML =
    barChart(YEARS, SERIES.gdpGrowth.values, { label: 'GDP 实际增速 2015–2024 年', color: '#0e6b62' });
}

// ---------- 物价与就业 ----------
function viewPrices() {
  return `
  ${sectionHead('物价与就业 · Prices & Jobs', '物价几乎没涨，失业率 5.1%', '2024 年居民消费价格比上年上涨 0.2%，是 2015 年以来第二低的年份；全国城镇调查失业率年均 5.1%。居民人均可支配收入 41,314 元，实际增长 5.1%。')}
  <div class="stat-grid">
    ${statCard('CPI 涨幅', '0.2', '%', '2024 年 · 居民消费价格')}
    ${statCard('城镇调查失业率', '5.1', '%', '2024 年 · 年均值')}
    ${statCard('人均可支配收入', '41,314', '元', '2024 年 · 实际增长 5.1%')}
    ${statCard('社会消费品零售总额', '48.8', '万亿元', '2024 年 · 增长 3.5%')}
  </div>
  <section class="card">
    <div class="card-head"><div><h2>CPI：十年来的低通胀年份</h2><p class="card-sub">2015–2024 年居民消费价格涨幅，%</p></div></div>
    <div id="chart-cpi"></div>
    ${sourceLine(SERIES.cpi.source)}
    <p class="reading">怎么读：2019 年 CPI 涨 2.9% 是十年高点（猪肉价格推动）；2023、2024 年连续两年仅涨 0.2%，反映需求偏弱。</p>
  </section>
  <section class="card">
    <div class="card-head"><div><h2>失业率：疫情冲击后回到 5.1%</h2><p class="card-sub">2018–2024 年城镇调查失业率，%</p></div></div>
    <div id="chart-unemp"></div>
    ${sourceLine(SERIES.unemployment.source + '。该指标自 2018 年起按月发布，此处为年均值。')}
  </section>
  <section class="card">
    <div class="card-head"><div><h2>收入：十年接近翻番</h2><p class="card-sub">2015–2024 年居民人均可支配收入，元</p></div></div>
    <div id="chart-income"></div>
    ${sourceLine(SERIES.income.source)}
  </section>`;
}

function bindPrices() {
  document.getElementById('chart-cpi').innerHTML =
    lineChart(YEARS, SERIES.cpi.values, { label: 'CPI 涨幅 2015–2024 年', color: '#c8401f' });
  const uYears = YEARS.slice(3);
  const uVals = SERIES.unemployment.values.slice(3);
  document.getElementById('chart-unemp').innerHTML =
    lineChart(uYears, uVals, { label: '城镇调查失业率 2018–2024 年' });
  document.getElementById('chart-income').innerHTML =
    barChart(YEARS, SERIES.income.values, { label: '居民人均可支配收入 2015–2024 年', highlightLast: true });
}

// ---------- 贸易 ----------
function viewTrade() {
  const balance = SERIES.exports.values.map((v, i) => Math.round((v - SERIES.imports.values[i]) * 100) / 100);
  const partnerRows = PARTNERS_2024.map((p) => `<tr><th scope="row">${p.name}</th><td>${fmt(p.total, 2)}</td><td>${p.note}</td></tr>`).join('');
  return `
  ${sectionHead('贸易 · Trade', '出口 3.58 万亿美元，顺差创纪录', '2024 年货物贸易总额 6.16 万亿美元，增长 3.8%。其中出口 3.58 万亿美元，增长 5.9%；进口 2.59 万亿美元，增长 1.1%；顺差 9,922 亿美元，创历史新高。')}
  <div class="stat-grid">
    ${statCard('货物出口', '3.58', '万亿美元', '2024 年 · 增长 5.9% · 世界第一')}
    ${statCard('货物进口', '2.59', '万亿美元', '2024 年 · 增长 1.1%')}
    ${statCard('货物贸易顺差', '9,922', '亿美元', '2024 年 · 历史新高')}
    ${statCard('货物贸易总额', '6.16', '万亿美元', '2024 年 · 增长 3.8%')}
  </div>
  <section class="card">
    <div class="card-head"><div><h2>出口与进口：十年走势</h2><p class="card-sub">2015–2024 年，万亿美元</p></div></div>
    <div id="chart-trade"></div>
    ${sourceLine(SERIES.exports.source)}
    <p class="reading">怎么读：出口在 2021 年跃升至 3.36 万亿美元，此后站稳 3.4 万亿以上；进口增长明显更慢，顺差随之扩大。</p>
  </section>
  <section class="card">
    <div class="card-head"><div><h2>贸易顺差：从 0.59 万亿到 0.99 万亿</h2><p class="card-sub">2015–2024 年货物贸易差额，万亿美元</p></div></div>
    <div id="chart-balance"></div>
    ${sourceLine(SERIES.exports.source + '。差额为出口减进口。')}
  </section>
  <section class="card">
    <h2>主要贸易伙伴（2024 年）</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>伙伴</th><th>货物贸易总额（万亿元人民币）</th><th>备注</th></tr></thead>
      <tbody>${partnerRows}</tbody>
    </table></div>
    ${sourceLine(SOURCES.gacc + '。东盟连续五年为第一大贸易伙伴。')}
  </section>`;
}

function bindTrade() {
  document.getElementById('chart-trade').innerHTML =
    groupedBarChart(YEARS, { name: '出口', values: SERIES.exports.values }, { name: '进口', values: SERIES.imports.values }, { label: '货物进出口 2015–2024 年' });
  const balance = SERIES.exports.values.map((v, i) => Math.round((v - SERIES.imports.values[i]) * 100) / 100);
  document.getElementById('chart-balance').innerHTML =
    barChart(YEARS, balance, { label: '货物贸易顺差 2015–2024 年', color: '#c8401f', highlightLast: true });
}

// ---------- 国际比较 ----------
const COMPARE_METRICS = {
  gdp: { label: 'GDP（万亿美元）', get: (c) => c.gdp, fmt: (v) => fmt(v, 2) },
  gdpPc: { label: '人均 GDP（美元）', get: (c) => c.gdpPc, fmt: (v) => Math.round(v).toLocaleString('en-US') },
  growth: { label: 'GDP 增速（%）', get: (c) => c.growth, fmt: (v) => fmt(v) },
  life: { label: '出生时预期寿命（岁）', get: (c) => c.life, fmt: (v) => fmt(v) },
};

function viewCompare() {
  const rows = COMPARE_2024.map((c) => `<tr><th scope="row">${c.country}</th><td>${fmt(c.gdp, 2)}</td><td>${c.pop.toLocaleString('en-US')}</td><td>${c.gdpPc.toLocaleString('en-US')}</td><td>${c.growth > 0 ? '+' : ''}${fmt(c.growth)}%</td><td>${fmt(c.life)}</td></tr>`).join('');
  const checks = COMPARE_2024.map((c) => `<label class="check"><input type="checkbox" data-country="${c.country}" checked> ${c.country}</label>`).join('');
  return `
  ${sectionHead('国际比较 · Compare', '中国与世界前六大经济体', '2024 年，中国 GDP 18.74 万亿美元，居世界第二，约为美国的 64%；按购买力平价计为 38.19 万亿美元，居世界第一。人均 GDP 13,303 美元，约为美国的 15%。')}
  <section class="card">
    <div class="card-head">
      <div><h2>选一个指标，看六个国家</h2><p class="card-sub">勾选国家、切换指标，柱状图即时更新</p></div>
      <div class="toggle" role="group" aria-label="比较指标" id="compare-metric">
        ${Object.entries(COMPARE_METRICS).map(([k, m], i) => `<button data-metric="${k}" class="${i === 0 ? 'on' : ''}">${m.label.split('（')[0]}</button>`).join('')}
      </div>
    </div>
    <div class="checks">${checks}</div>
    <div id="chart-compare"></div>
    ${sourceLine(SOURCES.wdi + '。人口为 2024 年年中估计；预期寿命为 2023 年。')}
    <p class="reading">怎么读：总量上中美遥遥领先；人均上，美国 85,810 美元约为中国的 6.5 倍；增速上，印度 6.5% 最高，中国 5.0% 次之，德国为负增长。</p>
  </section>
  <section class="card">
    <h2>六国对照表（2024 年）</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>国家</th><th>GDP（万亿美元）</th><th>人口（百万人）</th><th>人均 GDP（美元）</th><th>GDP 增速</th><th>预期寿命（岁）</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${sourceLine(SOURCES.wdi + '。GDP 为现价美元；德国、印度人口为 2024 年年中估计。')}
  </section>`;
}

function bindCompare() {
  let metric = 'gdp';
  function draw() {
    const picked = [...document.querySelectorAll('[data-country]:checked')].map((el) => el.dataset.country);
    const rows = COMPARE_2024.filter((c) => picked.includes(c.country));
    const box = document.getElementById('chart-compare');
    if (rows.length === 0) { box.innerHTML = '<p class="reading">请至少勾选一个国家。</p>'; return; }
    const m = COMPARE_METRICS[metric];
    box.innerHTML = barChart(rows.map((c) => c.country), rows.map((c) => m.get(c)), { label: m.label + '（2024 年）', color: '#0e6b62', showValues: true });
  }
  document.querySelectorAll('#compare-metric button').forEach((b) => b.addEventListener('click', () => {
    metric = b.dataset.metric;
    document.querySelectorAll('#compare-metric button').forEach((x) => x.classList.toggle('on', x === b));
    draw();
  }));
  document.querySelectorAll('[data-country]').forEach((el) => el.addEventListener('change', draw));
  draw();
}

// ---------- 指标库 ----------
function viewIndicators() {
  return `
  ${sectionHead('指标库 · Indicators', '24 项关键指标，一张表查完', '每项都写明数值、年份、单位与来源；点“趋势”跳到对应页面看十年走势。')}
  <section class="card">
    <div class="indicator-tools">
      <input id="ind-q" type="search" placeholder="搜索指标，例如：CPI、人口、出口…" aria-label="搜索指标">
      <select id="ind-cat" aria-label="按分类筛选">
        ${CATEGORIES.map((c) => `<option value="${c}">${c}</option>`).join('')}
      </select>
    </div>
    <p class="reading" id="ind-count"></p>
    <div class="table-wrap"><table id="ind-table">
      <thead><tr><th>指标</th><th>数值</th><th>年份</th><th>分类</th><th>来源</th><th></th></tr></thead>
      <tbody id="ind-body"></tbody>
    </table></div>
  </section>`;
}

function bindIndicators() {
  const q = document.getElementById('ind-q');
  const cat = document.getElementById('ind-cat');
  const body = document.getElementById('ind-body');
  const count = document.getElementById('ind-count');
  function draw() {
    const query = q.value.trim().toLowerCase();
    const c = cat.value;
    const list = INDICATORS.filter((d) => (c === '全部' || d.category === c) && (!query || d.name.toLowerCase().includes(query)));
    body.innerHTML = list.map((d) => `<tr><th scope="row">${esc(d.name)}</th><td><strong>${esc(d.value)}</strong></td><td>${d.year}</td><td>${d.category}</td><td class="src-cell">${esc(d.source)}</td><td><a href="${d.route}">趋势 →</a></td></tr>`).join('') ||
      `<tr><td colspan="6">没有找到匹配的指标，换个关键词试试。</td></tr>`;
    count.textContent = `共 ${INDICATORS.length} 项指标 · 找到 ${list.length} 项`;
  }
  q.addEventListener('input', draw);
  cat.addEventListener('change', draw);
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  const preset = params.get('q');
  if (preset) q.value = preset;
  draw();
}

// ---------- 数据来源 ----------
function viewSources() {
  return `
  ${sectionHead('数据来源与方法 · Sources', '每个数字都能追到出处', '本站全部数字来自下列公开来源，最新完整年度为 2024 年。不同来源的同一指标可能因修订口径略有差异，本站以脚注所列来源的版本为准。')}
  <section class="card">
    <h2>主要来源</h2>
    <ul class="source-list">
      <li><strong>国家统计局《2024 年国民经济和社会发展统计公报》</strong>（2025 年 2 月 28 日发布）：人口、GDP、CPI、失业率、收入、粮食产量、R&D 经费等年度核心数据。</li>
      <li><strong>世界银行《世界发展指标》（WDI，2026 年 7 月更新）</strong>：美元计 GDP、人均 GDP、购买力平价 GDP、预期寿命，以及国际比较的全部六国数据。</li>
      <li><strong>海关总署 2024 年进出口统计</strong>（2025 年 1 月 13 日发布）：货物进出口、贸易顺差、主要贸易伙伴。</li>
      <li><strong>国家统计局《中国统计年鉴》及各省统计公报</strong>：分省 GDP 等地区数据。</li>
    </ul>
  </section>
  <section class="card">
    <h2>方法与口径</h2>
    <ul class="plain-list">
      <li>统计范围为<strong>中国大陆</strong>，不含香港特别行政区、澳门特别行政区和台湾省，与国家统计局公报口径一致。</li>
      <li>GDP 增速为<strong>不变价格</strong>计算的实际增速；GDP 总量为当年价格。</li>
      <li>人口为<strong>年末总人口</strong>；城镇化率为常住人口城镇化率。</li>
      <li>城镇调查失业率为<strong>年均值</strong>，该指标自 2018 年起按月发布。</li>
      <li>贸易数据为<strong>货物贸易</strong>，不含服务贸易；金额按美元计为海关总署公布值。</li>
      <li>本站为静态页面，数据以文件形式随站发布，<strong>不联网、不采集、不留存</strong>任何访问信息。</li>
    </ul>
  </section>
  <section class="card">
    <h2>下载数据</h2>
    <p>本站全部关键数列可下载为 CSV，随意使用（请注明来源）：</p>
    <p><a class="btn" href="data/china-key-indicators.csv" download>下载 china-key-indicators.csv</a></p>
    <p class="src">引用建议：StatAtlas 中国国家统计图鉴，数据来源：国家统计局、世界银行 WDI、海关总署，2024 年。</p>
  </section>`;
}

// ---------- 路由 ----------
export const ROUTES = {
  '': { title: 'StatAtlas · 中国国家统计图鉴', render: viewHome, bind: bindHome },
  '/': { title: 'StatAtlas · 中国国家统计图鉴', render: viewHome, bind: bindHome },
  '/population': { title: '人口 · StatAtlas', render: viewPopulation, bind: bindPopulation },
  '/economy': { title: '经济 · StatAtlas', render: viewEconomy, bind: bindEconomy },
  '/prices': { title: '物价与就业 · StatAtlas', render: viewPrices, bind: bindPrices },
  '/trade': { title: '贸易 · StatAtlas', render: viewTrade, bind: bindTrade },
  '/compare': { title: '国际比较 · StatAtlas', render: viewCompare, bind: bindCompare },
  '/indicators': { title: '指标库 · StatAtlas', render: viewIndicators, bind: bindIndicators },
  '/sources': { title: '数据来源与方法 · StatAtlas', render: viewSources, bind: null },
};

export function currentRoute() {
  const raw = location.hash.replace(/^#/, '');
  const path = raw.split('?')[0];
  return ROUTES[path] ? path : '/';
}
