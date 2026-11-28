/**
 * pageDates.ts — 页面内容日期的唯一消费点
 *
 * ⚠️ 本文件由 scripts/gen-content-dates.mjs 自动生成（dev/build 前运行），
 *    **不要手工编辑**。禁止用 new Date() 驱动任何展示/SEO 日期。
 *  生成时间不可作为内容日期 —— 无内容改动时不产生 churn。
 */

export const PAGE_DATES: Record<string, string> = {
  '/': '2026-11-28',
  '/about': '2026-11-28',
  '/activities': '2026-10-30',
  '/battalions': '2026-10-30',
  '/boons': '2026-10-30',
  '/characters': '2026-11-21',
  '/classes': '2026-10-30',
  '/contact': '2026-10-30',
  '/crests': '2026-10-30',
  '/datamine': '2026-10-30',
  '/deeds': '2026-10-30',
  '/deities': '2026-10-30',
  '/equipment': '2026-10-16',
  '/expansion-pass': '2026-11-28',
  '/factions': '2026-10-30',
  '/farming': '2026-10-16',
  '/gameplay': '2026-11-05',
  '/gifts': '2026-09-30',
  '/growth-rates': '2026-10-30',
  '/locations': '2026-10-12',
  '/manga': '2026-10-30',
  '/map': '2026-10-30',
  '/materials': '2026-10-30',
  '/meals': '2026-09-30',
  '/mounts': '2026-10-30',
  '/paralogues': '2026-10-30',
  '/postgame': '2026-10-30',
  '/privacy': '2026-10-05',
  '/review': '2026-11-28',
  '/sidequests': '2026-10-30',
  '/sidequests/[slug]': '2026-09-30',
  '/supports': '2026-10-30',
  '/systems': '2026-10-30',
  '/talents': '2026-10-30',
  '/terms': '2026-10-30',
  '/tools/bird-time': '2026-10-30',
  '/tools/class-planner': '2026-10-30',
  '/tools/gift-finder': '2026-10-30',
  '/tools/paralogue-checklist': '2026-09-30',
  '/tools/recipe-solver': '2026-10-12',
  '/tools/recruitment-planner': '2026-09-30',
  '/tools/support-matrix': '2026-10-16',
  '/updates': '2026-11-05',
  '/walkthrough': '2026-10-01',
  '/weapons': '2026-10-30',
};

/** 返回 ISO 日期（YYYY-MM-DD）；未知路由回退到站点基线日期，绝不回退到“今天”。 */
export function pageDateIso(path: string): string {
  const normalized = path.endsWith('/') && path !== '/' ? path.slice(0, -1) : path;
  return PAGE_DATES[path] ?? PAGE_DATES[normalized] ?? PAGE_DATES['/'];
}

/** 返回展示用日期；固定按 UTC 解析，避免时区跨日错位。 */
export function pageDateFormatted(path: string): string {
  const iso = pageDateIso(path);
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
