'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { isComplianceExcludedPath } from '@/lib/adsterra';

interface AdWrapperProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * E-E-A-T 安全区防线选择器常量 (Content-First Mandate)
 * 严格排除 data-hero, page-header, h1, data-ad-ignore 避免广告切断作者信誉
 */
export const HERO_EXCLUSION_SELECTORS = [
  'data-hero',
  'page-header',
  'h1',
  'data-ad-ignore',
];

/**
 * AdWrapper — 全局页面调度外壳 (2026 生产级标准)
 *
 * 架构职责：
 * 1. 黄金主力 Native Banner：各页面模板静态硬预留在正文第 1 模块后，SSR 直出 290px/310px 骨架；
 * 2. 传统横幅彻底下线：文末 Banner 与双侧 160×600 摩天大楼全面下线，恢复纯净版心与极速性能；
 * 3. 法律合规绝对免除：/privacy, /terms 等合规页面严格零广告侵扰。
 */
export default function AdWrapper({ children, className = '' }: AdWrapperProps) {
  const pathname = usePathname();
  const isExcluded = isComplianceExcludedPath(pathname);

  if (isExcluded) {
    return <>{children}</>;
  }

  return (
    <div className={`ad-wrapper-hull relative w-full ${className}`}>
      {/* 主体页面内容 */}
      <div className="w-full">{children}</div>
    </div>
  );
}

export { AdWrapper };
