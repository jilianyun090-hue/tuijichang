// 首页导览模块数据

export const stats = [
  { value: '27', label: '收录品牌档案' },
  { value: '6',  label: '购前核验维度' },
  { value: '90+', label: '配置与避坑指南' },
  { value: '透明', label: '推广外链披露' },
] as const;

export const homeSections = [
  {
    icon:        '',
    title:       '评测与排行',
    description: '查看横向对比表、品牌资料库、线路差异分析与稳定性筛选思路。',
    href:        '/reviews/',
    cta:         '进入评测栏目',
  },
  {
    icon:        '',
    title:       '入门与使用',
    description: '从首次购买、订阅导入到 Clash / Shadowrocket 配置与故障排查。',
    href:        '/guides/',
    cta:         '进入使用指南',
  },
  {
    icon:        '',
    title:       '选购与场景',
    description: '围绕预算分配、月付风控、流媒体解锁、AI 访问与安全边界做决策。',
    href:        '/decisions/',
    cta:         '进入选购指南',
  },
  {
    icon:        '',
    title:       '专题与方法',
    description: '阅读系统知识专题、术语词典、常见问题与本站资料整理标准。',
    href:        '/knowledge/',
    cta:         '进入知识专题',
  },
  {
    icon:        '',
    title:       'AI 工具',
    description: '查看 ChatGPT、Claude 节点选择指南与第三方 AI 中转站测评。',
    href:        '/ai-tools/',
    cta:         '查看 AI 工具',
  },
] as const;

export const heroHighlights = [
  { text: '27 家机场横向参数对比', href: '/compare/' },
  { text: '新手客户端安装与订阅导入', href: '/guides/' },
  { text: '预算分配、流媒体与防坑决策', href: '/decisions/' },
  { text: '系统知识专题与购前核验方法', href: '/knowledge/' },
] as const;
