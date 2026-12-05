export interface NavItem {
  label: string;
  href: string;
  description?: string;
  mark?: string;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  {
    label: '评测与排行',
    href: '/reviews/',
    description: '先看结论，再读证据',
    children: [
      {
        label: '2026 机场推荐榜',
        href: '/compare/',
        description: '评分、价格与能力横向比较',
        mark: '',
      },
      {
        label: '品牌评测总览',
        href: '/brands/',
        description: '集中浏览全部收录服务商',
        mark: '',
      },
      {
        label: '机场深度评测',
        href: '/category/airport/',
        description: '线路、稳定性与解锁实测',
        mark: '',
      },
      {
        label: '稳定机场推荐',
        href: '/blog/stable-airport-2026/',
        description: '按长期可用性筛选服务',
        mark: '',
      },
      {
        label: '机场评价核验',
        href: '/blog/airport-review-verification-guide/',
        description: '从测速、反馈与售后判断评价可信度',
        mark: '',
      },
    ],
  },
  {
    label: '入门与使用',
    href: '/guides/',
    description: '从第一次连接到日常维护',
    children: [
      {
        label: '新手入门',
        href: '/category/beginner/',
        description: '概念、购买与首次连接',
        mark: '',
      },
      {
        label: '配置教程',
        href: '/category/tutorial/',
        description: '订阅导入、分流与 TUN',
        mark: '',
      },
      {
        label: '客户端下载',
        href: '/tools/',
        description: 'Windows/macOS/Android/iOS 全平台工具',
        mark: '',
      },
      {
        label: 'Clash 机场入门',
        href: '/blog/clash-airport-beginner-checklist-2026/',
        description: '订阅兼容与购买前核对',
        mark: '',
      },
      {
        label: '故障排查',
        href: '/category/troubleshoot/',
        description: '连接、DNS 与应用异常',
        mark: '',
      },
      {
        label: 'VPN 软件还是机场',
        href: '/blog/vpn-software-vs-airport-guide/',
        description: '按设备、预算与维护成本分流选择',
        mark: '',
      },
    ],
  },
  {
    label: '选购与场景',
    href: '/decisions/',
    description: '按预算和用途做选择',
    children: [
      {
        label: '购买与续费',
        href: '/category/decision/',
        description: '套餐、周期与风险判断',
        mark: '',
      },
      {
        label: '公益机场指南',
        href: '/blog/public-benefit-airport-guide-2026/',
        description: '免费节点的成本与风险',
        mark: '',
      },
      {
        label: '主备预算分配',
        href: '/blog/airport-budget-allocation/',
        description: '降低单一服务中断风险',
        mark: '',
      },
      {
        label: '流媒体与 AI',
        href: '/category/streaming/',
        description: 'Netflix、Disney+、ChatGPT',
        mark: '',
      },
      {
        label: '安全与隐私',
        href: '/category/security/',
        description: '账号、日志与使用边界',
        mark: '',
      },
    ],
  },
  {
    label: '专题与方法',
    href: '/knowledge/',
    description: '系统知识与评测方法',
    children: [
      {
        label: '专题集群',
        href: '/topics/',
        description: '按主题连续深入阅读',
        mark: '',
      },
      {
        label: '常见问题',
        href: '/category/faq/',
        description: '高频疑问集中解答',
        mark: '',
      },
      {
        label: '评测方法论',
        href: '/about/#criteria',
        description: '排序评分说明与复测建议',
        mark: '',
      },
      {
        label: '机场术语词典',
        href: '/blog/airport-terms-dictionary/',
        description: '线路、协议与节点概念速查',
        mark: '',
      },
      {
        label: '稳定节点与线路检查',
        href: '/blog/stable-node-line-check-guide/',
        description: '晚高峰、丢包与备用入口复测方法',
        mark: '',
      },
    ],
  },
  {
    label: 'AI 工具',
    href: '/ai-tools/',
    description: '第三方 AI 模型中转服务',
    children: [
      {
        label: 'AI 节点指南',
        href: '/category/ai/',
        description: 'ChatGPT、Claude 与 API 场景',
        mark: '',
      },
      {
        label: '黑喵 AI 测评',
        href: '/blog/heimao-ai-review-2026/',
        description: '黑喵 AI 中转站计费与核验说明',
        mark: '',
      },
      {
        label: '快AI 测评',
        href: '/blog/kuai-ai-review-2026/',
        description: '快AI 中转服务模型支持与评测',
        mark: '',
      },
      {
        label: '科技狐测评',
        href: '/blog/keji-hu-review-2026/',
        description: '科技狐 AI 中转站稳定性与注意事项',
        mark: '',
      },
      {
        label: '犀速AI 测评',
        href: '/blog/xisu-ai-review-2026/',
        description: '犀速AI 中转服务使用前核验指南',
        mark: '',
      },
    ],
  },
  { label: '关于本站', href: '/about/' },
];

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const footerColumns: FooterColumn[] = [
  {
    title: '开始探索',
    links: [
      { label: '评测与排行', href: '/reviews/' },
      { label: '入门与使用', href: '/guides/' },
      { label: '选购与场景', href: '/decisions/' },
      { label: '专题与方法', href: '/knowledge/' },
    ],
  },
  {
    title: '学习与使用',
    links: [
      { label: '新手入门', href: '/category/beginner/' },
      { label: '配置教程', href: '/category/tutorial/' },
      { label: '客户端下载', href: '/tools/' },
      { label: 'AI 工具导航', href: '/ai-tools/' },
    ],
  },
  {
    title: '决策与标准',
    links: [
      { label: '购买与续费决策', href: '/category/decision/' },
      { label: '流媒体与 AI', href: '/category/streaming/' },
      { label: '6 维核验与整理标准', href: '/about/#criteria' },
      { label: '免责与隐私声明', href: '/about/#disclaimer' },
    ],
  },
];
