// 站点全局 SEO 配置
export const SITE = {
  domain:      'tuijichang.org',
  url:         'https://tuijichang.org',
  name:        '推机场',
  tagline:     '2026 机场推荐与节点对比指南｜线路参数、客户端配置与购前核验',
  keywords:    '机场推荐, 机场对比, Clash配置, Shadowrocket教程, IEPL专线, 节点核验',
  description: '推机场专注中文机场对比、线路参数整理与代理客户端配置指南，系统汇总主流服务商的协议支持、IEPL/IPLC 专线差异、Clash 与 Shadowrocket 使用教程及购前核验清单，帮助按预算与设备场景理性决策。',
  lang:        'zh-CN',
  locale:      'zh_CN',
  author:      '推机场编辑团队',
  twitterHandle: '',
  ogImage:     '/og-cover.png',
  ogImageWidth:  1200,
  ogImageHeight: 630,
  themeColor:  '#f7f4ec',
} as const;

export type SiteConfig = typeof SITE;
