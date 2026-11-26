// StatAtlas 数据层：全部数字来自公开统计来源，每项都注明来源与年份。
// 口径：中国大陆（不含香港、澳门、台湾），除非另有说明。
// 最新完整年度为 2024 年；世界银行 WDI 采用 2026 年 7 月更新版。

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const SOURCES = {
  nbs2024: '国家统计局《2024 年国民经济和社会发展统计公报》（2025 年 2 月 28 日）',
  wdi: '世界银行《世界发展指标》（WDI，2026 年 7 月更新）',
  gacc: '海关总署 2024 年进出口统计（2025 年 1 月 13 日发布）',
  nbsYearbook: '国家统计局《中国统计年鉴》及各省统计公报',
};

export const SERIES = {
  // 国内生产总值（万亿元人民币），国家统计局
  gdpYuan: { label: '国内生产总值', unit: '万亿元', source: SOURCES.nbs2024, values: [68.9, 74.6, 83.2, 91.9, 98.7, 101.4, 114.9, 120.5, 126.6, 134.9] },
  // 国内生产总值（万亿美元，现价），世界银行 WDI
  gdpUsd: { label: '国内生产总值（美元计）', unit: '万亿美元', source: SOURCES.wdi, values: [11.06, 11.23, 12.31, 13.89, 14.28, 14.69, 17.82, 18.32, 18.27, 18.74] },
  // GDP 实际增速（%），国家统计局
  gdpGrowth: { label: 'GDP 实际增速', unit: '%', source: SOURCES.nbs2024, values: [6.9, 6.8, 6.9, 6.7, 6.0, 2.2, 8.6, 3.0, 5.2, 5.0] },
  // 人均 GDP（现价美元），世界银行 WDI
  gdpPerCapita: { label: '人均 GDP', unit: '美元', source: SOURCES.wdi, values: [8063, 8148, 8881, 9977, 10262, 10411, 12617, 12971, 12951, 13303] },
  // 年末总人口（百万人），国家统计局
  population: { label: '年末总人口', unit: '百万人', source: SOURCES.nbs2024, values: [1374.62, 1382.71, 1390.08, 1395.38, 1400.05, 1411.78, 1412.60, 1411.75, 1409.67, 1408.28] },
  // 出生人口（万人），国家统计局
  births: { label: '出生人口', unit: '万人', source: SOURCES.nbs2024, values: [1655, 1786, 1723, 1523, 1465, 1200, 1062, 956, 902, 954] },
  // 死亡人口（万人），国家统计局
  deaths: { label: '死亡人口', unit: '万人', source: SOURCES.nbs2024, values: [975, 977, 986, 993, 998, 995, 1014, 1041, 1110, 1093] },
  // 常住人口城镇化率（%），国家统计局
  urbanRate: { label: '常住人口城镇化率', unit: '%', source: SOURCES.nbs2024, values: [56.1, 57.4, 58.5, 59.6, 60.6, 63.9, 64.7, 65.2, 66.2, 67.0] },
  // 居民消费价格指数涨幅（%），国家统计局
  cpi: { label: '居民消费价格涨幅（CPI）', unit: '%', source: SOURCES.nbs2024, values: [1.4, 2.0, 1.6, 2.1, 2.9, 2.5, 0.9, 2.0, 0.2, 0.2] },
  // 全国城镇调查失业率（%），国家统计局（该指标自 2018 年起按月发布，此处为年均值）
  unemployment: { label: '城镇调查失业率', unit: '%', source: SOURCES.nbs2024, values: [null, null, null, 4.9, 5.2, 5.6, 5.1, 5.6, 5.2, 5.1] },
  // 全国居民人均可支配收入（元），国家统计局
  income: { label: '居民人均可支配收入', unit: '元', source: SOURCES.nbs2024, values: [21966, 23821, 25974, 28228, 30733, 32189, 35128, 36883, 39218, 41314] },
  // 货物出口（万亿美元），海关总署 / 世界银行 WITS
  exports: { label: '货物出口', unit: '万亿美元', source: SOURCES.gacc, values: [2.27, 2.10, 2.26, 2.49, 2.50, 2.59, 3.36, 3.60, 3.38, 3.58] },
  // 货物进口（万亿美元），海关总署 / 世界银行 WITS
  imports: { label: '货物进口', unit: '万亿美元', source: SOURCES.gacc, values: [1.68, 1.59, 1.84, 2.14, 2.08, 2.06, 2.69, 2.72, 2.56, 2.59] },
};

// 2024 年三次产业占 GDP 比重（%），国家统计局
export const SECTORS_2024 = [
  { name: '第一产业（农林牧渔）', share: 6.8, note: '农林牧渔业增加值约 9.1 万亿元' },
  { name: '第二产业（工业、建筑业）', share: 36.5, note: '其中制造业占 GDP 约 26%' },
  { name: '第三产业（服务业）', share: 56.7, note: '连续十年为第一大产业' },
];

// 2024 年 GDP 前五省份（亿元），各省统计公报
export const PROVINCES_2024 = [
  { name: '广东', gdp: 141633, growth: 3.5 },
  { name: '江苏', gdp: 137008, growth: 5.8 },
  { name: '山东', gdp: 98166, growth: 5.7 },
  { name: '浙江', gdp: 90195, growth: 5.5 },
  { name: '四川', gdp: 64672, growth: 5.7 },
];

// 2024 年主要贸易伙伴货物贸易总额（万亿元人民币），海关总署
export const PARTNERS_2024 = [
  { name: '东盟', total: 6.99, note: '第一大贸易伙伴' },
  { name: '欧盟', total: 5.59, note: '第二大贸易伙伴' },
  { name: '美国', total: 4.90, note: '中美货物贸易 6,882.8 亿美元' },
  { name: '韩国', total: 2.33, note: '第四大贸易伙伴' },
];

// 2024 年国际比较（世界银行 WDI，2026 年 7 月更新）
export const COMPARE_2024 = [
  { country: '美国', gdp: 29.18, pop: 340, gdpPc: 85810, growth: 2.8, life: 78.4 },
  { country: '中国', gdp: 18.74, pop: 1409, gdpPc: 13303, growth: 5.0, life: 78.0 },
  { country: '德国', gdp: 4.66, pop: 84, gdpPc: 55800, growth: -0.2, life: 81.8 },
  { country: '日本', gdp: 4.03, pop: 124, gdpPc: 32476, growth: 0.1, life: 84.0 },
  { country: '印度', gdp: 3.91, pop: 1451, gdpPc: 2697, growth: 6.5, life: 67.7 },
  { country: '英国', gdp: 3.64, pop: 69, gdpPc: 52637, growth: 1.1, life: 79.6 },
];

// 指标库：首页与各页之外的全部关键指标（值、年份、单位、来源）
export const INDICATORS = [
  { name: '国内生产总值', value: '134.9 万亿元', year: 2024, category: '经济', source: SOURCES.nbs2024, route: '#/economy' },
  { name: 'GDP 实际增速', value: '5.0%', year: 2024, category: '经济', source: SOURCES.nbs2024, route: '#/economy' },
  { name: '人均 GDP', value: '13,303 美元', year: 2024, category: '经济', source: SOURCES.wdi, route: '#/economy' },
  { name: 'GDP（购买力平价）', value: '38.19 万亿美元', year: 2024, category: '经济', source: SOURCES.wdi, route: '#/compare' },
  { name: '年末总人口', value: '14.0828 亿人', year: 2024, category: '人口', source: SOURCES.nbs2024, route: '#/population' },
  { name: '出生人口', value: '954 万人', year: 2024, category: '人口', source: SOURCES.nbs2024, route: '#/population' },
  { name: '死亡人口', value: '1,093 万人', year: 2024, category: '人口', source: SOURCES.nbs2024, route: '#/population' },
  { name: '自然增长率', value: '-0.99‰', year: 2024, category: '人口', source: SOURCES.nbs2024, route: '#/population' },
  { name: '常住人口城镇化率', value: '67.00%', year: 2024, category: '人口', source: SOURCES.nbs2024, route: '#/population' },
  { name: '总和生育率', value: '1.0', year: 2023, category: '人口', source: SOURCES.nbs2024, route: '#/population' },
  { name: '出生时预期寿命', value: '78.0 岁', year: 2023, category: '人口', source: SOURCES.wdi, route: '#/population' },
  { name: '居民消费价格涨幅（CPI）', value: '0.2%', year: 2024, category: '物价与就业', source: SOURCES.nbs2024, route: '#/prices' },
  { name: '城镇调查失业率', value: '5.1%', year: 2024, category: '物价与就业', source: SOURCES.nbs2024, route: '#/prices' },
  { name: '居民人均可支配收入', value: '41,314 元', year: 2024, category: '物价与就业', source: SOURCES.nbs2024, route: '#/prices' },
  { name: '粮食总产量', value: '7.065 亿吨', year: 2024, category: '经济', source: SOURCES.nbs2024, route: '#/economy' },
  { name: '货物出口', value: '3.58 万亿美元', year: 2024, category: '贸易', source: SOURCES.gacc, route: '#/trade' },
  { name: '货物进口', value: '2.59 万亿美元', year: 2024, category: '贸易', source: SOURCES.gacc, route: '#/trade' },
  { name: '货物贸易顺差', value: '9,922 亿美元', year: 2024, category: '贸易', source: SOURCES.gacc, route: '#/trade' },
  { name: '货物贸易总额', value: '6.16 万亿美元', year: 2024, category: '贸易', source: SOURCES.gacc, route: '#/trade' },
  { name: '研究与试验发展（R&D）经费占 GDP 比重', value: '2.68%', year: 2024, category: '经济', source: SOURCES.nbs2024, route: '#/economy' },
  { name: '高铁营业里程', value: '4.8 万公里', year: 2024, category: '经济', source: SOURCES.nbs2024, route: '#/economy' },
  { name: '新能源汽车产量', value: '1,286.7 万辆', year: 2024, category: '经济', source: SOURCES.nbs2024, route: '#/economy' },
  { name: '社会消费品零售总额', value: '48.8 万亿元', year: 2024, category: '物价与就业', source: SOURCES.nbs2024, route: '#/prices' },
  { name: '全国一般公共预算收入', value: '21.97 万亿元', year: 2024, category: '经济', source: SOURCES.nbs2024, route: '#/economy' },
];

export const CATEGORIES = ['全部', '经济', '人口', '物价与就业', '贸易'];

export function seriesValue(key, year) {
  const s = SERIES[key];
  const i = YEARS.indexOf(year);
  return i === -1 ? null : s.values[i];
}

export function fmt(n, digits = 1) {
  if (n === null || n === undefined) return '—';
  return Number(n).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
