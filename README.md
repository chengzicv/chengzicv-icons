<div align="center">

<a href="https://chengzicv.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/chengzicv-logo-dark.webp">
    <source media="(prefers-color-scheme: light)" srcset="assets/chengzicv-logo-light.webp">
    <img src="assets/chengzicv-logo-light.webp" alt="橙子简历" width="280">
  </picture>
</a>

[![访问官网](https://img.shields.io/badge/%E5%AE%98%E7%BD%91-chengzicv.com-F47B20?style=flat-square&logo=googlechrome&logoColor=white)](https://chengzicv.com)
[![Icons](https://img.shields.io/badge/ChengziCV-5%2C658%20Icons-F47B20?style=flat-square&logo=github&logoColor=white)](./catalog/merged-catalog.json)
[![Career Skills](https://img.shields.io/badge/ChengziCV-Career%20Skills-F47B20?style=flat-square&logo=github&logoColor=white)](https://github.com/chengzicv/chengzicv-career-skills)
[![License](https://img.shields.io/badge/License-MIT-27272A?style=flat-square)](./LICENSE)

[免费优化简历（无广告、无水印）→](https://chengzicv.com)

<sub>2,948 所大陆高校 · 1,133 所港澳台与海外高校 · 1,577 项名企院所与学科竞赛</sub>

</div>

# ChengziCV Icons

`chengzicv-icons` 是橙子简历开源的高校校徽、名企徽标与中文求职简称检索词表。仓库收录 **5,658** 张 `96×96` 像素透明背景 `.webp` 图标与结构化 JSON 索引，覆盖中国大陆本专科高校、港澳台与海外 QS 前 1000 留学院校、校招雇主企业、科研院所、大学生学科竞赛及职业资格认证机构。

<p>
  <img src="assets/editor-demo.webp" alt="橙子简历编辑器自动剥离绩点括注、隔离独立学院并匹配高校与名企图标演示" width="100%" />
</p>

## 为什么单独整理这套库

我们在开发橙子简历编辑器的自动配图标功能时，现成开源库卡在三个地方：

- `simple-icons` 等通用图标库以欧美软件和开发者工具为主，缺少国内银行、新能源车企、芯片制造、央国企、中科院系研究所和大学生竞赛标志。
- 常见高校校徽整理包大多只收百余所重点大学，普通公办本科、民办本科、独立学院转设院校、高职专科以及海外留学院校大量缺失。
- 真实简历里的学校栏很少只填标准全称，常见写法有带成绩排名的 `香港中文大学（GPA 3.9/4.0，QS 前 50）`、带办学地后缀的 `香港中文大学（深圳）` 与 `中国石油大学（华东）`，以及转设前的历史校名 `中山大学新华学院`。只按全称硬匹配识别不出，简单按前缀包含匹配又会把独立学院误挂成母体高校校徽。

我们把橙子简历生产环境正在使用的 **5,658** 张清洗后真标与简称排除词表单独拆出开源，供简历工具、个人主页、校友邮箱识别和学术履历项目直接接入。

## 收录范围

全库共 **5,658** 项，全部图片统一为 `96×96` 像素、RGBA 透明通道 `.webp`，四周留 `4px` 安全边距，单张体积大多在 `1 KB` 到 `6.5 KB` 之间，兼顾简历正文 `15px` 行内排版与 `64px` 悬停大图预览：

- **中国大陆高校（2,948 所）**：索引位于 `catalog/cn-schools.json`，图片位于 `webp/cn-schools/<slug>.webp`。对齐教育部普通高等学校名单与军事院校，覆盖本科 1,417 所、高职专科 1,531 所（含民办高校 835 所），覆盖率 `99.56%`。为 295 所母体高校配置了 `excludeAliases` 排除词，把独立学院及转设院校与母体校严格隔开。
- **港澳台及海外高校（1,133 所）**：索引位于 `catalog/global-schools.json`，图片位于 `webp/global-schools/<slug>.webp`。非大陆 QS 前 500 覆盖率 `98.51%`，QS 前 1000 覆盖率 `94.60%`，配齐中文译名、英文原名、常用口语简称（如 `港中文`、`UCL`、`NUS`）与学校官网域名。
- **校招雇主、科研院所与竞赛证书（1,577 项）**：索引位于 `catalog/employers-certs.json`，图片位于 `webp/employers-certs/<slug>.webp`。包含互联网、出海硬件、具身智能、车企、半导体、银行券商、四大、咨询与央国企品牌 1,538 项，中科院与新型实验室 18 项，挑战杯、互联网+、ICPC、数学建模、CFA、CPA 等竞赛与证书 21 项。
- **全量合并索引（5,658 项）**：位于 `catalog/merged-catalog.json`，由脚本从上述三份子索引自动合并校验生成。

## 怎么接入使用

### 1. 按需加载图片（无需把 35MB 图片打进前端包）

推荐前端只在用户触发匹配或打开图标选择器时异步加载 JSON 索引，命中的单张 `.webp` 直接走静态资源目录或 jsDelivr CDN 按需请求：

```text
https://cdn.jsdelivr.net/gh/chengzicv/chengzicv-icons@main/webp/cn-schools/cn-pku.webp
https://cdn.jsdelivr.net/gh/chengzicv/chengzicv-icons@main/webp/global-schools/cuhk.webp
https://cdn.jsdelivr.net/gh/chengzicv/chengzicv-icons@main/webp/employers-certs/byd.webp
```

每条索引记录里的 `webp` 字段就是仓库内的相对路径，前面直接拼上你的静态域名或 `https://cdn.jsdelivr.net/gh/chengzicv/chengzicv-icons@main/` 即可访问。

### 2. 索引字段说明

三类子索引共用 `slug`、`name`、`category`、`aliases`、`webp`、`source` 基础字段，并各自保留领域元数据：

- `catalog/cn-schools.json` 额外提供教育部院校代码 `code`、省份 `province`、所在地 `location`、办学层次 `level`（本科或专科）、办学性质 `ownership`（公办、民办或中外合作办学）、`is985`、`is211`、`isDoubleFirstClass` 以及独立学院隔离词 `excludeAliases`。
- `catalog/global-schools.json` 额外提供英文全称 `enName`、国家或地区 `country` 与 `countryCode`、`qsRank`、`arwuRank`、学校域名数组 `domains`（可用于高校邮箱识别）以及 Wikidata 编号 `qid`。
- `catalog/employers-certs.json` 额外提供细分行业 `subCategory` 与预编译的词边界正则 `autoPattern`。

单条高校索引示例：

```json
{
  "slug": "cn-bjtu",
  "category": "cn-schools",
  "code": "4111010004",
  "name": "北京交通大学",
  "enName": "Beijing Jiaotong University",
  "aliases": ["北交", "北交大", "BJTU", "北京交大"],
  "level": "本科",
  "ownership": "公办",
  "province": "北京市",
  "is985": false,
  "is211": true,
  "isDoubleFirstClass": true,
  "excludeAliases": ["沧州交通学院", "北京交通大学海滨学院"],
  "webp": "webp/cn-schools/cn-bjtu.webp"
}
```

### 3. 真实简历学校栏的模糊匹配与候选推荐示例

匹配用户填写的教育背景时，先剥离括号里的绩点、排名、学制等非校名描述，保留 `（深圳）`、`（华东）` 等真实办学地后缀，再检查 `excludeAliases` 并返回聚焦的 Top 5 候选供用户一键点选：

```js
import cnSchools from "./catalog/cn-schools.json" with { type: "json" }
import globalSchools from "./catalog/global-schools.json" with { type: "json" }

const ALL_SCHOOLS = [...cnSchools, ...globalSchools]

// 剥离（GPA 3.9/4.0，QS 前 50）（全日制）等成绩学制括注，保留（深圳）（华东）等真实分校后缀
const META_PAREN_RE =
  /[（(][^）)]*(?:GPA|绩点|QS|THE|ARWU|US\s*News|排名|Top|前\s*\d+|全日制|统招|双一流|985|211|推免|保研|学信网)[^）)]*[）)]/gi

export function cleanSchoolQuery(raw) {
  return String(raw || "").replace(META_PAREN_RE, "").trim()
}

export function searchSchoolCandidates(rawInput, limit = 5) {
  const query = cleanSchoolQuery(rawInput).toLowerCase()
  if (!query) return []

  const scored = []
  for (const item of ALL_SCHOOLS) {
    if ((item.excludeAliases || []).some((ex) => query.includes(ex.toLowerCase()))) {
      continue
    }
    const names = [item.name, item.enName, ...(item.aliases || [])].filter(Boolean)
    let best = 0
    for (const rawName of names) {
      const n = rawName.toLowerCase()
      if (n === query) best = Math.max(best, 100)
      else if (n.startsWith(query) || query.startsWith(n)) best = Math.max(best, 80)
      else if (n.includes(query)) best = Math.max(best, 60)
    }
    if (best > 0) scored.push({ item, score: best })
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.item)
}
```

## 补充图标与本地校验

欢迎提 Issue 或 PR 补充新成立的企业、更名院校或修正简称词表：

1. 准备官方来源的透明底徽标，导出为 `96×96` 像素 `.webp`（四周保留约 `4px` 留白，单张建议不超过 `8 KB`），放入对应 `webp/<子目录>/<slug>.webp`。
2. 在对应 `catalog/<子目录>.json` 中补充条目与公开来源 `source`。
3. 运行零依赖校验合并脚本，确认全局 `slug` 无冲突、正则合法、无孤儿文件且全部图片尺寸为 `96×96`：

```bash
node scripts/verify-catalog.mjs --merge
```

## 许可与商标声明

本仓库内的校验构建脚本与目录检索词表元数据遵循 [LICENSE](./LICENSE) 中的 MIT 许可证开放。

仓库收录的企业商标、高校校徽、科研院所徽章与竞赛认证标志，其商标权与著作权均归各自原权利人所有，仅限个人求职简历与学术履历场景做客观身份指认使用，不代表任何官方隶属、合作或商业背书。权利人更新或移除标志的处理通道见 [DISCLAIMER.md](./DISCLAIMER.md)。
