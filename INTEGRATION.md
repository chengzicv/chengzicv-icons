# ChengziCV Icons 接入指南

[图标目录与许可范围](README.md)

## 按需加载图片

推荐前端只在用户触发匹配或打开图标选择器时异步加载 JSON 索引，命中的单张 `.webp` 直接走静态资源目录或 jsDelivr CDN 按需请求。

```text
https://cdn.jsdelivr.net/gh/chengzicv/chengzicv-icons@main/webp/cn-schools/cn-pku.webp
https://cdn.jsdelivr.net/gh/chengzicv/chengzicv-icons@main/webp/global-schools/cuhk.webp
https://cdn.jsdelivr.net/gh/chengzicv/chengzicv-icons@main/webp/employers-certs/byd.webp
```

每条索引记录里的 `webp` 字段就是仓库内的相对路径，前面直接拼上你的静态域名或 `https://cdn.jsdelivr.net/gh/chengzicv/chengzicv-icons@main/` 即可访问。

## 索引字段

三类子索引共用 `slug`、`name`、`category`、`aliases`、`webp`、`source` 基础字段，并各自保留领域元数据。

- `catalog/cn-schools.json` 额外提供教育部院校代码 `code`、省份 `province`、所在地 `location`、办学层次 `level`（本科或专科）、办学性质 `ownership`（公办、民办或中外合作办学）、`is985`、`is211`、`isDoubleFirstClass` 以及独立学院隔离词 `excludeAliases`。
- `catalog/global-schools.json` 额外提供英文全称 `enName`、国家或地区 `country` 与 `countryCode`、`qsRank`、`arwuRank`、学校域名数组 `domains`（可用于高校邮箱识别）以及 Wikidata 编号 `qid`。
- `catalog/employers-certs.json` 额外提供细分行业 `subCategory` 与预编译的词边界正则 `autoPattern`。

以下为高校索引的部分字段。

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

## 匹配学校名称

匹配用户填写的教育背景时，先剥离括号里的绩点、排名、学制等非校名描述，保留 `（深圳）`、`（华东）` 等真实办学地后缀，再检查 `excludeAliases` 并返回聚焦的 Top 5 候选供用户一键点选。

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

新增图标或修正简称后，请提交 Issue 或 PR。

- 准备官方来源的透明底徽标，导出为 `96×96` 像素 `.webp`（四周保留约 `4px` 留白，单张建议不超过 `8 KB`），放入对应 `webp/<子目录>/<slug>.webp`。
- 在对应 `catalog/<子目录>.json` 中补充条目与公开来源 `source`。
- 运行零依赖校验合并脚本，确认全局 `slug` 无冲突、正则合法、无孤儿文件且全部图片尺寸为 `96×96`。

```bash
node scripts/verify-catalog.mjs --merge
```
