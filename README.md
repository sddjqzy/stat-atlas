# stat-atlas

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/sddjqzy/stat-atlas/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/sddjqzy/stat-atlas/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

StatAtlas 是一座中国国家统计图鉴：人口、经济、物价与就业、贸易、国际比较，全部用真实公开数据，每项注明来源与年份。首页有 2015–2024 年份滑块，六个关键数随年份变化；每页都有可切换折线/柱状的图表、十年数据表与“怎么读”；指标库 24 项可搜索、可筛选；国际比较页可勾选国家、切换指标；全部数列可下载 CSV。纯静态文件，零依赖、零外部请求，桌面与手机都能用。

## 数据来源

- 国家统计局《2024 年国民经济和社会发展统计公报》（2025 年 2 月 28 日）
- 世界银行《世界发展指标》（WDI，2026 年 7 月更新）
- 海关总署 2024 年进出口统计（2025 年 1 月 13 日）
- 国家统计局《中国统计年鉴》及各省统计公报

统计范围为中国大陆，最新完整年度为 2024 年。详见站内“数据来源与方法”页。

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=663520p3&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
