/**
 * Adsterra 广告系统全局核心常量与合规配置 (2026 生产级标准)
 * 严格遵循 adsterra-setup 铁律：
 * 1. 零手动 iframe 封装（严禁任何形式的 manual iframe 沙盒）
 * 2. 官方纯净 URL 规范（严禁追加 ?_t 等自定义参数）
 * 3. 法律合规绝对免除（Strict Zero-Ad）
 * 4. 黄金次屏 Native Banner（全站唯一保留主力高曝光位）
 * 5. 全面彻底下线传统横幅（文末 728x90/300x250 与双侧 160x600 摩天大楼已彻底移除）
 */

// ==========================================
// 1. 广告 Keys 与官方 CDN 资源定义
// ==========================================

export const ADSTERRA_CONFIG = {
  // 1. 黄金位置 Native Banner (主力原生信息流卡片)
  native: {
    key: '3e83c9fd7e6aaa8d0dc9a95949603ca2',
    containerId: 'container-3e83c9fd7e6aaa8d0dc9a95949603ca2',
    scriptUrl: 'https://pl31580965.profitableratecpmnetwork.com/3e83c9fd7e6aaa8d0dc9a95949603ca2/invoke.js',
    frameDesktopHeight: 290,
    frameMobileHeight: 310,
    innerDesktopHeight: 235,
    innerMobileHeight: 255,
  },
};

// 兼容别名导出
export const NATIVE_BANNER_KEY = ADSTERRA_CONFIG.native.key;
export const NATIVE_BANNER_SRC = ADSTERRA_CONFIG.native.scriptUrl;
export const NATIVE_CONTAINER_ID = ADSTERRA_CONFIG.native.containerId;
export const NATIVE_FRAME_DESKTOP_HEIGHT = ADSTERRA_CONFIG.native.frameDesktopHeight;
export const NATIVE_FRAME_MOBILE_HEIGHT = ADSTERRA_CONFIG.native.frameMobileHeight;
export const NATIVE_INNER_DESKTOP_HEIGHT = ADSTERRA_CONFIG.native.innerDesktopHeight;
export const NATIVE_INNER_MOBILE_HEIGHT = ADSTERRA_CONFIG.native.innerMobileHeight;

// ==========================================
// 2. 法律合规与绝对免除路径 (Strict Zero-Ad)
// ==========================================
export const COMPLIANCE_EXCLUDED_PATHS = [
  '/privacy',
  '/privacy-policy',
  '/terms',
  '/terms-of-service',
  '/contact',
  '/contact-us',
  '/about',
  '/links',
  '/disclaimer',
  '/_not-found',
  '/404',
];

/**
 * 判定当前路径是否属于法律合规豁免页面（严格 0 广告）
 */
export function isComplianceExcludedPath(pathname?: string | null): boolean {
  if (!pathname) return false;
  const normalized = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  return COMPLIANCE_EXCLUDED_PATHS.some((p) => normalized === p || normalized.startsWith(`${p}/`));
}

export const isAdExcludedPath = isComplianceExcludedPath;
