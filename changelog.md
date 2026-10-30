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

