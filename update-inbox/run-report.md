# 运行报告 — oneshot-site-update · 2026-10-30

## 0. 执行概要

- **运行时间**：2026-10-30（趋势窗口 2026-10-23..2026-10-30，US）
- **触发方式**：用户一句话指令 + 用户手动放入 Google Trends CSV（inbox 根目录）
- **仓库 / 分支**：`d:/Source/Try/fortunesweave`，HEAD `90abdc6`（本轮 `gitCommit:false` → 未提交，见 §5）
- **整体结论**：**成功**。新增 3 个页面、1 个数据文件，吸收式改造 6 个既有页，构建与 20 道审计门禁全绿（exit 0）。
- **路由数**：45 → 48
- **Breakout 判定**：本周唯一 Breakout 词 `fortune's weave datamine` → **值得建新页，已建**（理由见 §1.3）

---

## 1. 输入与准备（Phase 0）

### 1.1 本站域名（唯一事实源）
`fortunesweave.online` — 来自 `update-config.json` 的 `siteDomain`，已与 `src/data/game.config.json` 的 `seo.baseUrl` 交叉核对一致。**本轮无需派生、无需写回。**

**同主题孪生域名（防回归）**：`fortunesweave.wiki`、`fire-emblem-fortunes-weave.wiki`、`fireemblemfortunesweave.online`、`fortunesweave.wiki.fextralife.com` 全部**不是本站**，均按竞品处理，未有一处被当作本站，也未有一处被当作引用来源。

### 1.2 inbox 实际文件与门禁
| 文件 | 大小 | 说明 |
|---|---|---|
| `searched_with_top-searches_queries_US_20261023-1025_20261030-1025.csv` | 2,180 B | Top searches，19 行 |
| `searched_with_rising-searches_queries_US_20261023-1025_20261030-1025.csv` | 2,566 B | Rising searches，≥29 行 |

- `inbox-batch-check.mjs`：**exit 0**（恰好一个批次、窗口结束日 2026-10-25，在 `--max-stale-days 2` 容差内）→ 正常走 Phase 1。
- `skipTrends=false`；未触发 Phase 0a 抓取（**输入已由用户提供、已完整使用、未产生抓取失败**，本轮不调用 `fetch_google_trends_csv.py`）。
- **检查点**：载入到的是 2026-10-21 旧批次的 `.run-state.json`，与本轮批次不匹配 → 判定为**非续跑**，按新批次重写检查点。

### 1.3 Breakout 专项判定（用户点名关注）

本周 Rising 表只有 **1 条 Breakout**：`fortune's weave datamine`（interest 1）。判定链：

| 环节 | 结论 | 证据 |
|---|---|---|
| ① 是否本实体 | 是 | 2026-10-26 社区数据挖掘者 Aveyn_Knight 首次公开 Switch 2 版本文件级发现；Nintendo Everything / ComicBook / TwistedVoxel / Output Lag 当日跟进 |
| ② 是否有可核实内容 | 是，且颗粒度很高 | 11 个未启用角色名（Chiara/Churness/Credna/Cleobulus/Gladius/Jurah/Kalla/Myson/Nomved/Smyrnos/Suarez）、其中 6 个进 costume 表、7 个进 support 表；每位 DLC 领主一座方尖碑 + 专属主题曲 + Part 2 后发光立绘（Orchel 例外）；Maddening 通关 UI；Diadem of Sagacity 关联 Crest of Macuil |
| ③ 价值门槛（≥20 点击/月） | **通过** | 单词本身量级小（interest 1），但它同时是 11 个未启用角色名的查询入口（`Cleobulus fortune's weave`、`Anna fortune's weave`、`Mars fortune's weave`…），并且与本周 +60% 的 `growth rates`、+40% 的 `serenes forest` 共享同一"文件/数据"意图簇 |
| ④ 竞品是否已占位 | 否 | 两份本周新档案均无 datamine 内容（详见 §3）。新闻媒体只有"一篇一事件"的报道，没有结构化页面 |
| ⑤ 诚信风险 | 可控 | 全页把"报道级 / 未官宣"写在表格首列，且**不写**任何抽包/改档方法 |

**结论：建 `/datamine/`。** 这是本轮唯一由 Breakout 直接驱动的页面，且我们把"证据强度分级"作为差异化主线（每条发现单独标"报道级/未官宣/效果不可读"），而不是复述新闻。

**其余高增长词判定（Rising 全表逐条过）**：

| 词 | 增长 | 判定 | 落点 |
|---|---|---|---|
| `fire emblem fortune's weave reviews` | +160% | 吸收 | `/review/` 已覆盖，补 "reviews" 复数措辞 |
| `giant's meat` | +100% | 吸收（**真缺口**） | `/materials/` 原文只有 "Giant Meat" 与 "Giants' Meat"，正则匹配不到单数所有格 |
| `fire emblem fortune's weave ao3` | +100% | **拒绝** | AO3 是同人小说平台，非游戏内容，本站无更优答案 |
| `paralogue list` | +90% | 吸收 | `/paralogues/` 补 "paralogue list" 措辞 |
| `lazanibata` | +80% | **继续拒绝** | 连续第 4 周无任何 Fortune's Weave 来源佐证，保持未验证、不发布 |
| `manga` | +70% | **建页** | 官方漫画（Kyou Kazuro／Saikyou Jump／Jump+）此前全站完全未覆盖 |
| `is FE FW a sequel` | +70% | 吸收 | `/about/` 新增章节，引 Nintendo Ask the Developer Vol. 23 官方原话 |
| `growth rates` + `best class for each character` + `esmeralda best class` | +60%／+30%／+50% | **建页** | 站内零成长率数据，是本轮最大的真实数据缺口 |
| `giants meat`、`wonder leaves`、`levin sword`、`lost temple cat`、`wandering wood`、`recruitment guide`、`paired endings`、`legacy of a legendary sculptor`、`theodora`、`dietrich`、`fabio`、`eshmel`、`orchel`、`ninae`、`cai`、`dante`、`io`、`leda`、`esmeralda`、`sandworm meat` | +20%～+50% | 已覆盖 | 既有页面/数据行覆盖，仅抽查确认 |
| `switch 2`、`switch 2 games`、`best switch 2 games`、`final fantasy resonance`、`serenes forest` | +30%～+60% | **拒绝** | 平台词、平台榜单词、无关作品、第三方数据站；后者的正确用法是被引用为来源 |

---

## 2. 数据刷新（Phase 2）

**跳过（按配置，非失败）**：`gamePlatform: "console"`、`statsTarget: ""`。Nintendo Switch 2 游戏没有任何公开实时统计端点，`update-config.json` 明确注明"绝不给任天堂游戏接 Roblox/Steam 抓取器"。本轮未做任何 stats 抓取，也未做任何数值编造。

**本轮的"数据"工作改为静态数据建设**：新建 `src/data/growth-rates.json`（63 角色 + 60 职业修正），见 §4.2。

---

## 3. 竞品洞察（Phase 3）

发现方式：4 条 `web_search`（datamine／growth rates／manga+sequel／竞品站发现）+ 4 次 `web_fetch` 深读。

**知识库**：11 → 13 份 profile + 1 份 watch-only。新增：
- `competitor-profiles/fire-emblem-fortunes-weave-wiki.md`（深读）
- `competitor-profiles/fireemblemfortunesweave-online.md`（深读）
- `competitor-profiles/thegameswiki.md`（**抓取被 Vercel Security Checkpoint 拦截**，如实记为"监控未建档"，不对其强弱做任何断言）

**三条支撑本轮建页的竞品事实**：

1. **成长率在粉丝维基层完全缺席**。两份新档案各 15～29 页，零成长率、零属性表；此前已建档的 `fortunesweave.co.uk`、`firefortunesweave.com` 同样没有。只有 Serenes Forest 与 KeenGamer 这类"数据站"有，而它们不是攻略站。
2. **datamine 无人占位**。`fireemblemfortunesweave.online` 明确回避（全站推给从未补上的 "day-one data"），`fire-emblem-fortunes-weave.wiki` 干脆没有该栏目。
3. **漫画零覆盖**。任何层级的竞品都没有漫画内容，站内此前也没有。

**顺手拿到的可证伪证据**（写进档案，供后续引用）：`fire-emblem-fortunes-weave.wiki` 在一个首页内自相矛盾三处——可玩英雄数 20+/four/5、章节数 14/22/"4"、Theodora 同页 A 级与 S 级；并混入本作不存在的抽卡话术（free gems／summon recruiting／traits reroll），属模板灌错游戏。

---

## 4. 站点改动（Phase 1 + Phase 3 落地）

### 4.1 新建页面（3）

| 页面 | 承接词 | 内容与差异化 |
|---|---|---|
| `/datamine/` | `fortune's weave datamine`（Breakout） | 时间线（2026-10-26）→ 六项发现总览表（含"置信度"列）→ 11 个未启用名字的三表交叉矩阵（roster / costume / support）→ DLC 领主方尖碑与 Orchel 例外 → Maddening 与 Diadem of Sagacity → 与 Serenes 的 DLC 标记表交叉印证 → "该给多大权重" → 5 条 FAQ。全篇不提供任何提取/改档方法 |
| `/growth-rates/` | `growth rates`（+60%）/`best class`（+30%）/`esmeralda best class`（+50%） | 机制说明（**成长率在游戏内状态栏可直接查看**，这是全文的诚信基石）→ 六项属性极值榜 → 63 名角色成长率表（按阵营分组，含推荐职业）→ 60 条职业修正表（按 Base→Divine 分层）→ "如何把两张表变成 build" → 5 条 FAQ → 1 个视频（Jay Dunna 职业指南，标注"仅作语境、非数据来源"） |
| `/manga/` | `manga`（+70%） | 官方漫画定位、作画 Kyou Kazuro（前作 Engage 漫画 2023-02～2026-06）、Saikyou Jump 月刊 + Jump+ 免费、章节表（Chapter 0 序章 2026-09-04 / Chapter 1 2026-10-02）、英文化现状（仅序章经 Nintendo Today! 官方英译）、与游戏剧情关系的"已知/未知"分栏、5 条 FAQ |

### 4.2 新建数据文件（1）

`src/data/growth-rates.json`
- 角色 63 行（两表共同覆盖的全部单位，含 Mu 的 Signs of Growth 双行），每行带 `sources` / `grade` / `asOf`。
- 职业 60 行（Base/Beginner/Specialty/Advanced/Master/Divine），每行带来源。
- **双源冲突不掩盖**：Sofia 的 Serenes 记录为 Spd 30/Dex 40、KeenGamer 为 Spd 40/Dex 30，行内 `note` 明写冲突并说明本文件采信哪一份。
- 16 行做了逐值比对（全部一致）；文件顶部 `_crossCheck` 说明采样比对的规模，不夸大为"全表双源"。
- **刻意排除**：Serenes 标着 "DLC?" 的 10 个名字与 6 名 guest 不进本表，改在 `/datamine/` 讨论——因为它们不是已确认的名册单位。

### 4.3 吸收式改造（6 个既有页，不新建 URL）

| 页面 | 改动 | 性质 |
|---|---|---|
| `/about/` | ① 删掉"本作无法被 datamine"的**过期断言**（2026-10-26 起已不成立）② 删掉"目前没有广告"的错误表述 ③ 新增"Is Fortune's Weave a sequel to Three Houses?"章节，引 Higuchi/Yokota 原话与 Kusakihara 的 Dagda 地理说明 | **纠错 + 承接 +70% 查询** |
| `/classes/` | FAQ 里"职业数据无法从文件读出"改为"尚无来源报道该字段"，并链到成长率表 | **纠错（与 datamine 并存后原说法不成立）** |
| `/materials/` | 补 `Giant's Meat` 单数所有格写法 | 承接 +100% |
| `/paralogues/` | 引入 "paralogue list" 措辞 | 承接 +90% |
| `/review/` | 首段改用 "Fire Emblem: Fortune's Weave reviews" 复数措辞 | 承接 +160% |
| `/characters/` | 补 7 名"两表均收录但名册快照缺失"的单位（Sofia/Centurio/Nathan/Creek/Tahonia/Aswan/Klapak）说明并链到成长率表 | 补数据缺口，且**不**伪装成已确认招募 |

> 关于 2026-10-26 的两处过期文案：这是本轮除建页外最重要的事。`/about/` 原写着"本作无法被 datamine，所以任何数值都不能从游戏文件读出"，在数据挖掘公开后已成为可被读者一眼证伪的断言，属于典型的"过期占位文案"，必须当轮改掉而不是等下一轮。

### 4.4 注册与零孤儿

- `game.config.json#routes`：新增 3 条（`/growth-rates` 0.8/monthly、`/datamine` 0.7/weekly、`/manga` 0.6/monthly）。
- `nav.config.json`：Header "Reference" 加 Growth Rates；Header "Systems and reference" 加 Datamine Findings、Official Manga。
- **Footer 未加**：两列已各 15 条，`audit-header-footer` 硬上限就是 15（首次构建即被拦下），故 Footer 保持不动，三页靠 Header + 正文内链达成 ≥2 入链。
- 结果：`audit-orphans` → 0 孤儿 / 0 孤岛 / 100% 首页可达（BFS ≤2）/ 0 断链。

### 4.5 视频（Phase 3.5）

- 自动派生 4 组检索词（datamine / datamine-unused / growth+class / manga），`python -m yt_dlp 2026.08.19`，清空 `NODE_OPTIONS`。
- 字幕探测用纯读取字典（`--print "%(automatic_captions)s %(subtitles)s"`），4 个候选全部 EN_YES，游客态即可，无需 cookie。
- **只嵌入 1 个**：`4eAmLCXvqRQ`（Jay Dunna CLASS GUIDE，98k）放 `/growth-rates/`，oEmbed 标题逐字校验。
- **`/datamine/` 刻意不嵌入**：唯一同题命中 `RhCRbHYZt9E` 标着 [Fire Emblem Heroes]，是另一款游戏的数据挖掘；`/manga/` 全网无相关视频。两处均如实记录而非静默跳过。

---

## 5. 构建与门禁（Phase 4 / 5）

- **构建**：`$env:CODEBUDDY_SAFE_DELETE_ENABLED='0'; npm run build` → **exit 0**，48 个静态页，`prebuild` 含 optimize-media / gen-content-dates / trust-copy / sources。
- **20 道审计全绿**：site（45 页 canonical 逐字一致）、hero、orphans、seo-meta、nav、header-footer、links、thin-content、language、trust-copy、ui-integrity、author-eeat、updates、sources、data-drift、media-integrity、trend-coverage（145 词）、browserslist、partners-scope。
- **首轮失败两次，均为真实门禁生效，非绕过**：
  1. `/datamine/` description 161 字符超上限（110-158）→ 改写为 148。
  2. Footer 两列 16/17 条超上限 15 → 撤回 Footer 新增，保留 Header。
- **Phase 5 commit/push**：`gitCommit:false`、`gitPush:false` → **未提交、未推送**，改动保留在工作区；`phases["5"].commitHash` 记为当前 HEAD `90abdc693b69bab3f160b87905af2a08ccecee8f`（契约允许的等价分支）。
- **IndexNow 本轮主动跳过（判断项，非失败）**：配置里 `indexnow:true`，但 commit/push 均关闭意味着站点未部署，此时提交 3 个尚未上线的 URL（`/datamine/`、`/growth-rates/`、`/manga/`）会让 Bing/Yandex 抓到 404，反向伤害收录。**建议部署完成后再手动 `npm run submit-indexnow` 一次。**

---

## 6. 技能改进观察（skillIssues）

1. **`audit-header-footer` 的 15 条上限与"零孤儿必须进 Footer"存在结构性冲突**。本项目 Footer 两列长期打满 15 条，任何新页都只能挂 Header。建议 `one-click-site-update` 的零孤儿章节补一句：Footer 列已满时，允许"Header + 正文 ≥2 字面量内链"作为等价方案，并明确此时不需要为了 Footer 入链去删既有链接。
2. **`trend-keywords.json` 的 `decisionLog` 字段在本项目是"双重编码的字符串"**（JSON 里塞了一段 JSON 字符串），导致无法按数组追加。本轮改用新增 `lastRun` 结构化字段记录建页/吸收/拒绝三类决策，`decisionLog` 原样未动。建议技能在 Phase 1 产出的 schema 里统一为数组。
3. **正则必须带 `g` 标志这一点仍会咬人**。本轮实测：不带 `g` 时 `String.match()` 恒返回 1 个元素，任何 `min>1` 的条目永远无法通过；统计命中数时同理（首轮统计全部返回 1，差点据此把 min 全设成 1）。已全部使用 `gi`。
4. **`audit-seo-meta` 的 title 上限 65 是含品牌后缀的总长**，留给正文只有 ~34 字符。新建页面标题容易一上手就超；建议在技能模板里直接给"title ≤34 字符"的经验值。
5. **IndexNow 与 `gitCommit:false` 的组合语义缺失**。技能默认"IndexNow 先于 commit"，但当 commit/push 都被关掉时，IndexNow 提交的是未上线 URL。建议补一条硬规则：`gitCommit && gitPush` 任一为 false 时默认跳过 IndexNow（或至少告警）。

---

## 7. 归档与产物

- 归档目录：`update-inbox/archive/2026-10-30/`（= 运行日，**不是** CSV 窗口结束日 2026-10-25）
- 已归档：2 份 `searched_with_*.csv`、`run-report.md`、`run-state.json` 副本
- `public/` 与 `out/` 下 `searched_with_*.csv` 残留检查：**均为空**（无污染）
- 证据文件：`.evidence/3-competitors.txt`、`.evidence/3.5b-discovery.txt`、`.evidence/3.5c-captions-log.txt`
- 归因记录：`changelog.md`（本轮建立，此前项目无该文件）

### 本轮改动文件清单（15 + 生成物）

新增 3 页 · 新增 1 数据文件 · 新增 `changelog.md` · 改 6 页 · 改 2 配置 · 改 1 趋势词表；生成物 `src/data/pageDates.ts`、`public/images/yt/4eAmLCXvqRQ.webp`。
