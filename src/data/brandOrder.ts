interface OrderableBrand {
  slug: string;
  data: {
    name: string;
    rating: number;
  };
}

export const brandPriority = [
  'jilian-yun',      // #1 极连云
  'guangnian-ti',    // #2 光年梯
  'yuntu',           // #3 云图
  'shun-yun',        // #4 瞬云
  'kunpeng-jiasu',   // #5 鲲鹏加速
  'kexinyun',        // #6 可信云
  'dalao-yun',       // #7 大佬云
  'feimao-yun',      // #8 飞猫云
  'jisu-cloud',      // #9 极速cloud
  'jiuyun',          // #10 九云机场
  'sujie',           // #11 速界
  'kuaili',          // #12 快狸
  'bianyuan-jd',     // #13 边缘节点
  'dengta',          // #14 灯塔机场
  'guangsu-yun',     // #15 光速云
  'yingzi',          // #16 影子
  'bianjie-yun',     // #17 边界云
  'nice-jiasu',      // #18 Nice加速
  'lingmao',         // #19 灵猫网络
  'xingdao-meng',    // #20 星岛梦
  'quanqiu-yun',     // #21 全球云
  'huanyuyun',       // #22 寰宇云
  'huanqiu-ti',      // #23 环球梯
  'liulian-yun',     // #24 榴莲云
  'shandianshu',     // #25 闪电鼠
  'shenxing-jiasu',  // #26 神行加速
  'yunjiexian',      // #27 云界线
] as const;

const priorityIndex = new Map<string, number>(
  brandPriority.map((slug, index) => [slug, index])
);

export function compareBrands(a: OrderableBrand, b: OrderableBrand): number {
  const aPriority = priorityIndex.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
  const bPriority = priorityIndex.get(b.slug) ?? Number.MAX_SAFE_INTEGER;

  if (aPriority !== bPriority) return aPriority - bPriority;
  if (a.data.rating !== b.data.rating) return b.data.rating - a.data.rating;
  return a.data.name.localeCompare(b.data.name, 'zh-CN');
}
