# 运行报告 — one-click-site-update · 2026-11-28

## 0. 执行概要

- **运行时间**：2026-11-28 12:45–14:15（本机 UTC+8），趋势窗口 2026-11-21 12:38 → 2026-11-28 12:38，geo=US。
- **触发方式**：用户指令「调用 one-click-site-update 更新网站，Google Trends 文件见 update-inbox 根目录，特别关注 breakout 是否值得建新页」。
- **仓库 / 分支**：`d:/Source/Try/fortunesweave`，`main`，起始 HEAD `ec5414b4a69be6fb8aa5003d0f5f60ee76319761`。
- **整体结论**：**成功**。本轮 **0 新建页面**，3 处吸收式站点改动，1 份新竞品深档，1 个 oEmbed 验证视频嵌入；构建 0 error / 0 warning，20 道审计门禁全绿。
- **Breakout 专项结论**：**全部不建新页**。本批 CSV 的 `increase percent` 列全部是数字百分比、无字面 `Breakout` 标记；把 ≥100% 的 6 条按 breakout 等价逐条判定后，3 条属他实体/零售意图，3 条本实体查询全部吸收进既有页。

---

## 1. 输入与准备（Phase 0）

### 1.1 本站域名（唯一事实源）
`fortunesweave.online` — 来自 `update-config.json` 的 `siteDomain`，与 `src/data/game.config.json#seo.baseUrl` 一致。本轮无需派生、无需写回。

### 1.2 输入来源与门禁
| 文件 | 说明 |
|---|---|
| `searched_with_top-searches_queries_US_20261121-1238_20261128-1238.csv` | Top searches，50 行 |
| `searched_with_rising-searches_queries_US_20261121-1238_20261128-1238.csv` | Rising searches，50 行 |

- **输入由用户提供**（已在 inbox 根目录），已完整使用；**未产生抓取失败**，本轮未调用 `fetch_google_trends_csv.py`。
- `inbox-batch-check.mjs`：**exit 0**，唯一批次、geo=US、窗口距今天 0 天；未触发陈旧/歧义告警。
- 检查点：`.run-state.json` 为 `{"reset":true}` → 新运行，不续跑。
- `gamePlatform`：**console**（配置显式声明）。`statsTarget` 为空，理由已固化在配置的 `statsTargetNote`：任天堂 Switch 2 游戏没有公开实时统计端点，绝不能接 Roblox/Steam 抓取器。
- 起始 git status：仅 2 个未跟踪 CSV；无其他改动。

### 1.3 子技能可调用性
`google-trends-to-pages`、`competitor-profiling`、`media-integrity-guard`、`youtube-intel`、`youtube-transcribe` 均成功加载。数据技能未按平台加载（console 无对应技能）；事件阶段按 `events.autoDetect:false` 跳过。

---

## 2. 趋势建页（Phase 1）

### 2.1 CSV 解析
两份 CSV 各 50 行，合并去重 **82** 个查询。Top 表最高兴趣词：`fire fortune's weave` (100)、`fire emblem fortune's weave` (97)、`fire emblem` (95)；Rising 表最高增长词见下表。

### 2.2 Breakout 专项判定（用户点名关注）

> 术语说明：本批导出的 `increase percent` 列全部是数字百分比（如 `200%`），**没有**字面 `Breakout` 字符串。按 ≥100% 作为 breakout 等价阈值逐条判定；六条全部 interest 0。

| 词 | 增长 | 实体判定 | 价值门槛 | 结论 / 落点 |
|---|---|---|---|---|
| `nintendo switch 2 black friday deals` | 200% | 平台/零售，非本游戏实体 | 0 兴趣，零售意图 | **拒绝**：本站不是零售商，促销页是有时效的薄页 |
| `fire emblem fortune's weave best buy` | 150% | 零售商导航，非编辑内容 | 0 兴趣 | **拒绝** |
| `is fortune's weave a prequel or sequel` | 140% | 本实体 | 0 兴趣，但真实信息缺口 | **吸收** → `/about/`：H2 改为 prequel/sequel 问法并补 50 词直答，依据 Nintendo Ask the Developer Vol. 23 |
| `splatoon raiders` | 130% | **另一款 Nintendo Switch 2 游戏**（官方 2026-07-23 发售） | 0 兴趣，无交集 | **拒绝**，不建档、不引为来源 |
| `fire emblem fortune's weave physical copy` | 110% | 本实体（版本） | 0 兴趣，已有版本页 | **吸收** → `/expansion-pass/` 补字面变体 |
| `fire emblem fortune's weave playtime` | 110% | 本实体 | 0 兴趣，但全站无答案 | **吸收** → `/review/` 新建时长章节（详见 §4） |

其余高价值上升词：`how long is…` +20%、`best class for each character` +60%、`dagdan collection` +80%、`serenes forest` +80%、`map` +20%、`dante` +20%、`eshmel` +10%、`pepper leaves` +20% —— 均已由既有页/数据行覆盖或按既有规则拒绝（第三方站、他实体、无来源），逐条记入 `trend-keywords.json#lastRun.rejectedThisWeek`。

### 2.3 词表与门禁
`scripts/trend-keywords.json`：`version`→2026-11-28，新增 4 条带 `g` 标志的门禁词（`playtime` min 2、`how long` min 1、`prequel or a sequel` min 1、`physical copy` min 1）。`min` 按「现有命中数 + 期望新增覆盖」设定，避免门禁形同虚设。`node scripts/audit-trend-coverage.mjs --strict`：**162 词全部命中，exit 0**。

---

## 3. 数据刷新（Phase 2）

**按配置跳过**：`gamePlatform:"console"`、`statsTarget:""`、`statsRefresh:"none"`。Nintendo Switch 2 游戏没有公开实时统计端点，本轮无任何 stats 抓取，也未编造数值。`config.audits.data` 随构建链运行无 error。

---

## 4. 竞品研究（Phase 3）

- 执行 4 条 `web_search` + 4 次 `web_fetch` 深读；KB 从 15 份 active + 1 watch-only 增至 **16 active + 1 watch-only**。
- **新增深档**：`competitor-profiles/fortunesweave-wiki-wiki.md`（34 页、8 个分区、所有可见文章日期均为 2026-09-27、无署名、FAQ 空白、Popular Pages 列表重复两遍；覆盖 prequel/sequel 与 growth rates，但**没有** playtime、datamine、manga）。原始摘要存 `competitor-profiles/raw/fortunesweave-wiki-wiki/2026-11-28/scrapes/home.md`。
- **域名基线核对**：逐条核对全部 profile 的 host，无任何一条等于本站 `fortunesweave.online`。`fortunesweave.wiki`、`fireemblemfortunesweave.online`、`fire-emblem-fortunes-weave.wiki`、`fortunesweave.wiki.fextralife.com`、`fortunesweave-wiki.wiki` 均为竞品，未被当作本站或引用来源。
- Game8 本轮抓取命中 JavaScript 反机器人检查点，按技能规则记为「监控、不做新断言」，未写成空结论。

### 4.1 真实站点改动（3 处，均不新建 URL）

| 页面 | 改动 | 依据 | 改动前基线 |
|---|---|---|---|
| `src/app/review/page.tsx` | 新增「How long is Fire Emblem: Fortune's Weave?」章节 + FAQ 1 条；GameRant 段删掉「字幕数字不可靠所以不写」的免责句 | IGN hub 社区 time-to-beat 组件：99h 主线 / 143h 含支线 / 205h 全收集 / 149h all styles（2026-11-28 核对） | 只有一句消极免责，零时长答案 |
| `src/app/about/page.tsx` | H2 改为 "Is Fortune's Weave a prequel or a sequel to Three Houses?"，前置 50 词直答 | 同页已有的 Nintendo Ask the Developer Vol. 23 官方引述 | H2 只含 "sequel"，无直答 |
| `src/app/expansion-pass/page.tsx` | Dagdan Collection 段补 "physical copy" 字面变体 | Nintendo 官方商店实体版信息（已在同页引用） | 只有 "physical special edition" |

**「可执行结论」自检（时长章节）**：① 首段直答 4 个时长数字；② 3 条动作（先打一条领主路线 / 二周目跳过 Part II 吃经验补偿 / 全收集预算）；③ 取舍判断（主线数值 vs 全收集数值对应不同玩家）；④ 反直觉点（Part II 短且跳过有补偿，因此 all-styles 低于 everything）；⑤ FAQ 答案为答案。五项全过。

---

## 5. 视频资产（Phase 3.5）

- **3.5a 媒体审计**：`node scripts/audit-media-integrity.mjs` 两轮均 **exit 0**（嵌入前、嵌入后各一次）；oEmbed 存活、标题伪造、跨主题错配、本地缩略图、同页重复全部通过。
- **3.5b 发现**：PowerShell 5.1 串行，自主推导 6 组检索词（实体基准 + 本轮 breakout + 站点主题），`python -m yt_dlp 2026.08.19`，36 条原始候选；频道聚类得到 Jay Dunna / Faz Faz / PlayerEssence / BeardBear / Rednu / Nagapedia。oEmbed 门禁 3 条通过。
- **嵌入 1 条**：`DMDYFrVTENE`（Rednu，51,871 views，真实标题 "I Played 250 Hours of Fire Emblem Fortune's Weave And These Are My Thoughts"）→ `/review/` 时长章节。静态产物 `out/review/index.html` 已 grep 到该 ID，证明没有被访问器静默丢弃。缩略图 `public/images/yt/DMDYFrVTENE.webp` 已由 `optimize-media` 生成。
- **未采用候选**（逐条理由已写入 `.evidence/3.5b-discovery.txt`）：`uTDqiRYgDQE`、`EFZEHUqeILY`（已嵌/同题重复）、`DQJrtnDgDSE`（已嵌 /deities）、`tI6Rl-EEDCk`、`od3wR1p7Bks`（全流程实机，不适合评测 Hub）、`6UBPk0WHvxc`（同题第二条）、`TSVkW7E0Rzs`（149 播放、无权威）、`iLOzF85C0sw`（标题把本作称为前作，与官方口径冲突，诚信排除）。
- **3.5c 字幕**：控制探针失败（yt-dlp 2026.08.19 的 EJS n-challenge solver 在本机 Node 24 下抛 `a.addOnDisposeCallback is not a function`），Invidious 备用实例返回 `forbidden`。因此**全部候选字幕状态为 UNKNOWN**，按技能视为「不转录」，而非「无英文字幕」。新视频为 embed-only，不附转录要点、不从音频取数字。**全程未调用 whisper，未编造转录**。

---

## 6. 构建门禁（Phase 4）

- 入口：项目级 `build.cmd`（`rd /s /q .next` + `out`，再 `npm run build`），PowerShell 原生调用，输出 `build_run.log`。
- **EXIT=0**；日志含 `✓ Compiled successfully in 8.6s`、`❌ Errors: 0 | ⚠️ Warnings: 0`；无 `SAFE_DELETE_BULK_CONFIRM_REQUIRED`、无 `FAILED/Traceback`。
- `postbuild` 20 道审计全绿：site / hero / orphans / seo-meta / nav / header-footer / links / thin-content / language / trust-copy / ui-integrity / author-eeat / updates / sources / data-drift / media-integrity / trend-coverage(162) / browserslist / partners-scope。
- 额外单跑 `node scripts/audit-ui-integrity.mjs` → exit 0；`npx tsc --noEmit` → exit 0。

---

## 7. 提交 + Push + IndexNow（Phase 5）

- `gitCommit:false`、`gitPush:false` → **未提交、未推送**，改动保留在工作区。`phases["5"].commitHash` 记为当前 HEAD `ec5414b4a69be6fb8aa5003d0f5f60ee76319761`（契约允许的等价分支）。
- **IndexNow 主动跳过（判断项，非失败）**：配置虽为 `indexnow:true`，但 commit/push 均关闭意味着本轮内容**尚未部署**；此时按 sitemap lastmod 变化广播 `/review/` 等 URL，会让 Bing/Yandex 抓到旧版本。沿用 2026-10-30 的既定处置：部署后手动执行一次 `npm run submit-indexnow`。
- 已清理 `optimize-media` 附带生成但未被任何页面引用的 `public/images/yt/DMDYFrVTENE.jpg`；保留 WebP 门面。

---

## 8. 技能自修补清单（Phase 6 / skillIssues）

1. **Google Trends 导出格式漂移**：本批 CSV 用数字百分比而非字面 `Breakout`。`one-click-site-update` Phase 1 与 `google-trends-to-pages` §0.5 只认字面 token，易把真 breakout 漏判。建议补「≥100% 视为 breakout 等价」的判定分支。风险：低（会多判，但仍有价值门槛兜底）。
2. **字幕探测链路在本机 Node 24 下失效**：yt-dlp 2026.08.19 的 EJS n-challenge solver 抛 `a.addOnDisposeCallback is not a function`，控制探针也失败；备用 Invidious 实例 `yt.chocolatemoo53.com` 返回 `forbidden`。建议在 `youtube-transcribe` 的硬约束中补 Node 24 诊断条目与备用实例轮换。本轮按 UNKNOWN 处理，未把工具故障写成视频事实。
3. **3.5a 与 3.5b 的先后顺序**：技能在 3.5a 跑媒体审计，3.5b 再嵌入新视频；若只跑一次审计，「嵌入后」的门禁其实没跑。本轮 agent 主动在嵌入后再跑一次。建议把「嵌入后重跑 3.5a」写进 3.5 完成判据。
4. **上轮已记录、本轮仍存在的结构性问题**：`audit-header-footer` 每列 15 条上限与「零孤儿必须进 Footer」冲突（本项目 Footer 长期打满，新页只能挂 Header + 正文内链）；`trend-keywords.json#decisionLog` 是双重编码字符串，只能靠 `lastRun` 追加。本轮均未触发新页面，冲突未复发。
5. **IndexNow 与 `gitCommit:false` 的组合语义仍缺硬规则**：技能默认「IndexNow 先于 commit」，但未部署时广播会抓旧版。建议补「commit/push 任一 false 时默认跳过并告警」。

本轮**未自动修改任何技能文件**。

---

## 9. 归档与产物（Phase 7）

- 归档目录：`update-inbox/archive/2026-11-28/`（= 运行日，非 CSV 窗口结束日）。
- 已归档：2 份 `searched_with_*.csv`、`run-report.md`、`run-state.json` 副本。
- `.evidence/`：本轮更新 `3-competitors.txt`、`3.5a-media.txt`、`3.5b-discovery.txt`、`3.5c-captions-log.txt`；新增 `3.5a-optimize.log`。
- `public/` 与 `out/` 下 `searched_with_*.csv` 残留检查：**均为空**。
- `verify-run.mjs --archive 2026-11-28`：**exit 0**，`✅ 所有 done phase 均具备产物证据`；附带的 `audit-orphans.mjs` 同时通过（45 路由 / 0 硬问题 / 0 软警告 / 100% 首页可达）。

## 10. 待用户跟进

1. 本轮改动**未提交**，请在确认后自行 `git add` / `git commit`（若要部署则再 push）。
2. 部署完成后手动执行一次 `npm run submit-indexnow`，让 `/review/` 的新内容被 Bing/Yandex 及时抓取。
3. 若希望下一轮继续沿用「breakout ≥100% 等价」判定，建议按 §8 第 1 条修补技能。
