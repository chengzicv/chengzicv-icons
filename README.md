<p align="center">
  <a href="https://chengzicv.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://assets.onlybuiltcounts.cn/chengzicv/brand/chengzicv-horizontal-reversed-1126x353-v1.webp">
      <img src="https://assets.onlybuiltcounts.cn/chengzicv/brand/chengzicv-horizontal-full-color-512x161-v1.webp" width="250" alt="橙子简历">
    </picture>
  </a>
</p>

<p align="center"><strong>ChengziCV Icons</strong> · 整理了 5,658 个校徽与机构标志，覆盖海内外高校、企业、科研院所与竞赛认证。</p>

<p align="center">
  <a href="catalog/merged-catalog.json">查看 5,658 项索引</a> ·
  <a href="INTEGRATION.md">接入指南</a> ·
  <a href="https://assets.onlybuiltcounts.cn/chengzicv/github/icons/chengzicv-icons-1d8b3adec00e.mp4">观看 18 秒演示</a>
</p>

<p align="center">
  <a href="https://assets.onlybuiltcounts.cn/chengzicv/github/icons/chengzicv-icons-1d8b3adec00e.mp4"><img src="https://assets.onlybuiltcounts.cn/chengzicv/github/icons/editor-demo-preview-cd2923aeb77f.webp" alt="输入学校名称，自动匹配校徽。点击查看完整演示" width="100%"></a>
</p>

## 收录了什么

写简历找校徽和公司 Logo 时，经常遇到尺寸不一、带白底、简称搜不到的问题。这个仓库整理了 **5,658 个标准化图标**，做个人简历可以直接取图，做求职类产品也可以按中英文名称或简称自动匹配。

| 分类 | 数量 | 索引文件 | 说明 |
| :--- | :---: | :--- | :--- |
| 中国大陆高校 | 2,948 所 | [`catalog/cn-schools.json`](catalog/cn-schools.json) | 含院校代码、简称与排除词 |
| 港澳台与海外高校 | 1,133 所 | [`catalog/global-schools.json`](catalog/global-schools.json) | 含中英文校名、简称与学校域名 |
| 企业、科研院所、竞赛与认证 | 1,577 项 | [`catalog/employers-certs.json`](catalog/employers-certs.json) | 含行业分类与匹配规则 |

全量汇总索引见 [`catalog/merged-catalog.json`](catalog/merged-catalog.json)。

## 接入说明

每项包含一张 `96 × 96` 的透明底 WebP 图标及一条结构化 JSON 索引。接入时可通过 `name` 或 `aliases` 检索名称，按返回的 `webp` 路径按需加载图片。

- [按需加载与检索示例](INTEGRATION.md)
- [橙子简历官网](https://chengzicv.com)
- [ChengziCV Career Skills](https://github.com/chengzicv/chengzicv-career-skills)

## 许可与商标

- **代码与索引元数据**：校验构建脚本与索引元数据适用 [MIT 许可证](LICENSE)。
- **图标权利**：各校徽与机构标志的知识产权归各自权利人所有，仅限在个人求职简历与学术履历中用于标明真实经历。收录不代表官方授权或背书。
- **使用声明与移除渠道**：详见 [DISCLAIMER.md](DISCLAIMER.md)。
