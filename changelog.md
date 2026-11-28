# Changelog — fortunesweave.online

每轮 one-click-site-update 的改动归因记录。格式：日期 / 文件 / 变量或区块 / 目的 / 改动前基线。
（本文件自 2026-10-30 起建立：此前轮次未落盘，历史归因只能依据 `update-inbox/archive/*/run-report.md`。）

---

## 2026-10-30 — 趋势窗口 2026-10-23..2026-10-30（US）

**基线**：HEAD `90abdc6`，45 个静态路由，无成长率数据、无 datamine 页、无漫画页；`about` 仍称"本作无法被 datamine"。

### 新增页面（3）

| 文件 | 触发词 | 目的 |
|---|---|---|
| `src/app/datamine/page.tsx` | fortune's weave datamine（Breakout，interest 1） | 承接本周唯一 Breakout 词：11 个未启用角色名、DLC 领主方尖碑与主题曲、Maddening 通关 UI、Crest of Macuil 头冠，全部标注为"报道级、未官宣" |
| `src/app/growth-rates/page.tsx` | fortune's weave growth rates（+60%）、best class for each character（+30%）、esmeralda best class（+50%） | 补真实数据缺口：游戏内状态栏直接显示成长率，站内此前无任何成长率数据 |
| `src/app/manga/page.tsx` | fortune's weave manga（+70%） | 官方漫画（Kyou Kazuro／Saikyou Jump／Jump+）章节与英文化状态 |

### 新增数据文件（1）

| 文件 | 内容 | 来源 |
|---|---|---|
| `src/data/growth-rates.json` | 63 名角色 + 60 条职业成长率修正（含 Mu 的 Signs of Growth 双行、Sofia 的双源冲突记录） | 角色行 Serenes Forest（in-game 状态栏整理）；职业行 KeenGamer（Serenes 表格文本抽取丢空列）；16 行逐值交叉核对一致 |

### 修改（吸收式，不新建 URL）

| 文件 | 区块 | 改动 |
|---|---|---|
| `src/app/about/page.tsx` | 数据来源段 | 删除"本作无法被 datamine"的过期断言（2026-10-26 起已存在社区 datamine），改为"数值来自游戏内界面 + 抓帧 + 交叉核对，文件级发现归入 /datamine/ 且标报道级" |
| `src/app/about/page.tsx` | 商业模式段 | 删除"目前没有广告"的错误表述，改为"仅区块之间的展示广告，不进数据表" |
| `src/app/about/page.tsx` | 新增章节 | "Is Fortune's Weave a sequel to Three Houses?"：引 Ask the Developer Vol. 23（2026-09-15）Higuchi／Yokota 原话 + Kusakihara 的 Dagda 地理说明，回答 +70% 的 "is FE FW a sequel" |
| `src/app/classes/page.tsx` | FAQ "not recorded" | 删除"职业数据无法从文件中读出"的过期理由，改为"尚无来源报道该字段"+ 指向成长率表 |
| `src/app/classes/page.tsx` | 引言段 | 增加指向 /growth-rates/ 的字面量内链 |
| `src/app/paralogues/page.tsx` | 引言段 | 引入 "paralogue list" 措辞（+90% 查询） |
| `src/app/review/page.tsx` | 首段 | 引入 "Fire Emblem: Fortune's Weave reviews" 复数措辞（+160% 查询） |
| `src/app/materials/page.tsx` | 速答段 | 补 "Giant's Meat" 单数所有格写法（原正则只覆盖 "Giant Meat"/"Giants' Meat"），承接 +100% 查询 |
| `src/app/characters/page.tsx` | 名册概览段 | 增加 7 名"两表均收录、但名册快照缺失"的单位说明（Sofia／Centurio／Nathan／Creek／Tahonia／Aswan／Klapka）并链接成长率表 |

### 配置 / 注册（3）

| 文件 | 改动 |
|---|---|
| `src/data/game.config.json` | `routes` 增加 `/growth-rates`（0.8/monthly）、`/datamine`（0.7/weekly）、`/manga`（0.6/monthly） |
| `src/data/nav.config.json` | Header "Reference" 加 Growth Rates；Header "Systems and reference" 加 Datamine Findings、Official Manga。Footer 两列已各 15 条上限，**未加**（避免 header-footer 门禁失败），三页依靠 header + 正文内链达成 ≥2 入链 |
| `scripts/trend-keywords.json` | 版本 2026-10-21 → 2026-10-30，新增 8 条覆盖规则（全部带 `g` 标志），新增 `lastRun` 决策记录（建页 3 / 吸收 5 / 拒绝 4） |

### 生成物（脚本产出，非手改）

| 文件 | 说明 |
|---|---|
| `src/data/pageDates.ts` | 由 `gen-content-dates.mjs` 生成，三新页 lastmod = 2026-10-30 |
| `public/images/yt/4eAmLCXvqRQ.webp` | `optimize-media.mjs` 为成长率页嵌入的 Jay Dunna 职业指南视频本地化海报（oEmbed 标题已校验） |

### 未做 / 留待下轮

- `lazanibata`：连续第四周无 Fortune's Weave 来源佐证，继续不发布。
- `thegameswiki.com`：抓取被 Vercel Security Checkpoint 拦截，记为"监控未建档"，不臆断强弱。
- IndexNow：本轮 `gitCommit:false` + `gitPush:false`，站点未部署，提交未上线 URL 会产生 404，故跳过；部署后再单独执行 `npm run submit-indexnow`。

---

## 2026-10-30（追加）— 视频补充与转录（youtube-intel + youtube-transcribe）

**基线**：上一条改动后的工作区；`/datamine/` 无视频，`/growth-rates/` 仅 1 支视频且无转录要点，`/manga/` 无视频。

| 文件 | 区块 | 改动 |
|---|---|---|
| `src/app/datamine/page.tsx` | 新增「What players expect the Maddening screen to become」 | 嵌入 `_Ey5yecZPHc`（Mangs，25k，oEmbed 标题已校验）+ 3 条转录要点：Three Houses 最难难度的设计反面教材、最难难度历史上随波次而非首发上线、创作者称主线多数敌人暴击被固定压制的可自验观察。全部标为 creator claim |
| `src/app/growth-rates/page.tsx` | 「The class system in motion」 | 在原嵌入 `4eAmLCXvqRQ` 下补 3 条转录要点：考试的 Renown 4/8 门槛（与本站职业表一致）、路线锁职业（Leda/Cai/Dietrich 的具体例）、职业界面用肩键切换 stat / growth 两种视图 |
| `src/app/growth-rates/page.tsx` | 新增「Why luck and charm sit outside the main four」 | 嵌入 `MCK26qhpgjI`（Jay Dunna，40k）+ 3 条要点：Lck/Cha 被刻意降权的原因（Lck 只影响暴击与抗暴且与 Dex 重叠）、Base stat total 误导（最高总值的两人并非最强）、弓手力量成长分化与本表逐值一致（Inyoni 独高、其余 35 一档） |

**方法要点（写入 `update-inbox/.evidence/yt-transcripts-2026-10-30.md`）**：本轮 yt-dlp 的 `--print "%(subtitles.keys)s"` 通道中途整体失效（连已知有字幕的对照视频也返回 `NA|NA`），若据此外判会把全部候选误判为「无英文字幕」；改用 Invidious 语言表判定 + `--write-subs --no-subs-langs` 实际落盘双重确认，11 支候选全部 EN_YES。转录用结构事实，数字一律取自本站数据表，未从自动字幕转抄。

**未采用**：`lXtdkk5BeGg`（与已嵌职业视频重叠）、`IgYB7ou-E2w`（隐藏剧情非文件级内容，避免稀释 datamine 主题）、`RhCRbHYZt9E`（标题含 [Fire Emblem Heroes]，属另一游戏）、`1wfetfUZUPM` / `8kTTjIOKRr4` / `_yDRqg5qo5M` / `tZuC4wKF9qg`（已分别嵌在 expansion-pass / talents / classes / characters，不跨页重复）。漫画类视频不存在 → `/manga/` 不嵌入。

---

## 2026-10-30（第三段）— 全站用户视角审读与修复（47 页逐页）

**方法**：从 `out/` 抽取 47 个路由的正文做全站扫描（跨页重复句、页内重复句、占位/过期措辞、单复数、计数与数据一致性、乱码），再回源码逐条修。以下为发现并已修的问题。

| 类别 | 问题 | 修复 |
|---|---|---|
| 乱码 | 10 个文件共 105 处 `~s` 撇号损坏（`Hero~s Relic`、`lord~s routes`、deeds 来源标签 84 处 `Fortune~s Weave`）直接显示给用户 | 批量还原为 `'s`，仅保留 `~100 hours` / `~Lv 45` 这类合法约数 |
| 乱码 | `/battalions`、`/gameplay` 的 JSX 属性里写了 `\u0027`，JSX 属性不做转义 → 页面显示 "Theodora\u0027s" | 改为 `&apos;` / `&amp;` |
| 过期断言 | 首页 FAQ + 信任段落、`/terms`、`/updates`、`/contact` 共 6 处仍称"本作无法被 datamine" | 改为"数值在游戏内屏幕上读出、跨来源核对；文件级内容归入 /datamine/ 且标报道级" |
| 术语错误 | 首页 Gifts 卡："across all four houses"（Three Houses 术语） | 改为 "four routes" |
| 计数矛盾 | `/factions` 说"six unaffiliated clans"，同页 FAQ 又说"four Heroic Games clans"，`/characters` 说"four unaffiliated clans" | 全部去掉硬编码数字，改为数据驱动 + "unaffiliated clan groupings" |
| 计数矛盾 | `/growth-rates` 标题动态渲染 64（行数）而 FAQ 写 63（单位数）；JSON 注释说 60 个职业 | 页面改用去重后的 63 units；注释修正为 64 行 / 63 单位 / 59 职业 |
| 首页过期 | "9 Databases" / "Nine verified databases" 不含新成长率库 | 新增 Growth Rates 库卡，三处计数改为 `DATABASES.length`（现为 10） |
| 语法 | `/weapons`："The spell list is 14 entries" | 改为 "runs to 14 entries" |
| 语法 | `/weapons` 描述："The weapon and spell table checked lists…" | 一并改写 |
| 单复数 | `/map`："1 dungeons"、"1 recorded treasures" | 改为条件单复数 |
| 表格缺陷 | `/mounts` 机制表无表头、渲染原始小写键名（`availability`/`unlock`）与原始 sourceNote | 加 Step / How it works / Source 表头，键名首字母大写 |
| 错向引用 | `/mounts`："recorded in the table above"（表在下方） | 改为 "in the stable reference further down this page" |
| 自指文案 | `/expansion-pass` 一段在讲"本页为何存在、旧文案已修正"（内部变更记录） | 整段删除 |
| 波次歧义 | `/expansion-pass` "Confirmed contents" 列表里 Wave 2/3 条目未标波次 | 补 "Wave 2 — new units" / "Wave 3 — new story" |
| 免责声明自相矛盾 | 8 个页面的视频注释写"auto-generated captions (community-reported; not verified in-game)"，紧邻"Verified English Captions"徽章 | 统一为"Summarised from the creator's auto-generated English captions and reworded; treat names and figures as the creator's wording" |
| 重复句 | `/talents` 引言与 `_mechanics.scope` 重复同一句"route talents only work on own path" | scope 改写为"每条路线的空闲经济不同，攻略不可移植" |
| 重复句 | `/deities` 大陆/万神殿/首都命名一句出现两次 | `what` 与 `naming` 改为各讲新信息（商店转化、词义随语境变化） |
| 重复句 | `/crests` 同一段落里"relic 效果未记录"说两遍 | 合并为一句 |
| 未解释的空值 | `/classes`（26 处）、`/crests`（30 处）、`/mounts`（24 处）满屏 "Not recorded" 无说明 | 各加一段图例：该值无来源报道、行保留是为了显示缺什么 |
| 工具文案 | `/tools/gift-finder` "32 of 32 characters match" 会被读成全站只有 32 名角色 | 改为 "32 of 32 characters with recorded reactions" |
| 拼写 | `/tools/class-planner` "Shidto"（应为 Shido，与职业表不一致） | 修正 2 处 |
| 术语 | 首页工具卡 "support points per tea time"（Three Houses 的茶会机制，本作无据） | 改为 "spend the inventory you already have" |

**未改但记录**：`/boons` 的六祝福卡片与其下方总表重复显示 tier 数值（判断为便捷冗余，保留）；`/tools/bird-time` 默认只显示 60/475 条提示，但页面已提示"输入几个词即可缩小"，属设计取舍；首页与 `/gameplay` 各有一句关于 62 章的相同表述（摘要页与详情页的正常复用）。

---

## 2026-11-28 — 趋势窗口 2026-11-21..2026-11-28（US）

**基线**：HEAD `ec5414b`，45 个静态路由，趋势词表 158 条。本批 Rising CSV 的 `increase percent` 列全部是数字百分比、无字面 `Breakout` 标记；把 ≥100% 的 6 条作为 breakout 等价逐条判定，结论 **0 新建页**（全部 interest 0，低于 20 增量点击/月门槛或属他实体）。

### 修改（吸收式，不新建 URL）

| 文件 | 区块 | 改动 | 动因 |
|---|---|---|---|
| `src/app/review/page.tsx` | 新增「How long is Fire Emblem: Fortune's Weave?」章节 | IGN hub 的社区通关时长（99h 主线 / 143h 含支线 / 205h 全收集 / 149h all styles，2026-11-28 核对），加 3 条规划动作、路线取舍判断、Part II 跳过的补偿经验这一反直觉点 | `playtime` +110%、`how long is…` +20%：此前页面只有一句"字幕数字不可靠所以不写"，属消极薄内容 |
| `src/app/review/page.tsx` | GameRant 视频段 | 删除"具体时长因字幕不可靠而不写"的免责句，改为指向 IGN 数据的来源说明 | 内容质量总纲：不以不确定为由删除答案 |
| `src/app/review/page.tsx` | FAQ 新增 1 条 | "How long is…" 直接给出 4 个数字并标注为 IGN 社区估计 | 承接 breakout 查询，FAQ 答案必须是答案 |
| `src/app/about/page.tsx` | H2 + 新增首段直答 | H2 从 "a sequel to Three Houses" 改为 "a prequel or a sequel to Three Houses?"，前置 50 词直答，原 Nintendo Ask the Developer 引述保留 | `is fortune's weave a prequel or sequel` +140% |
| `src/app/expansion-pass/page.tsx` | Dagdan Collection 段 | 补 "physical copy" 变体写法 | `physical copy` +110%；不新建版本页 |
| `scripts/trend-keywords.json` | version + keywords + lastRun | version→2026-11-28；新增 4 条带 `g` 标志的门禁词（playtime min 2 / how long min 1 / prequel or a sequel min 1 / physical copy min 1）；lastRun 记录六条 breakout 的实体·价值·诚信判定 | 把本轮判定固化为构建期门禁；`min` 按现有命中数+新增覆盖设定 |

### 竞品知识库

| 文件 | 改动 | 依据 |
|---|---|---|
| `competitor-profiles/fortunesweave-wiki-wiki.md` | 新建深档：34 页结构、无署名、FAQ 空白、无 datamine/manga/playtime 覆盖 | 2026-11-28 web_fetch 深读首页 |
| `competitor-profiles/raw/fortunesweave-wiki-wiki/2026-11-28/scrapes/home.md` | 原始抓取摘要 | 同上 |
| `competitor-profiles/_summary.md` | Round 5 更新 | 本轮发现与覆盖结论 |

**未建页的六条 breakout**：`nintendo switch 2 black friday deals` 200%（平台/零售，拒绝）、`best buy` 150%（零售商导航，拒绝）、`is fortune's weave a prequel or sequel` 140%（吸收 /about/）、`splatoon raiders` 130%（另一款 Nintendo 游戏，2026-07-23 发售，拒绝）、`physical copy` 110%（吸收 /expansion-pass/）、`playtime` 110%（吸收 /review/）。


