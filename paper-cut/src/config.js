export const VIEW = { width: 390, height: 760 };
export const MAT = { x: 28, y: 291, width: 334, height: 281, paperX: 81, paperY: 343 };
export const RULES = {
  attempts: 3,
  minStroke: 20,
  edgeSlack: 10,
  settleTime: 0.96,
  maxDelta: 0.05,
  precision: 98,
};

export const PALETTES = {
  coral: ['#ffd1ac', '#f78175', '#a83564'],
  amber: ['#ffe8aa', '#f6a747', '#b05547'],
  lilac: ['#ebddff', '#bb91f0', '#7048b5'],
  mint: ['#d6f7cb', '#66caaa', '#267b83'],
  rose: ['#fbd5e1', '#f479a8', '#9e3e74'],
};

const rectangle = [[0, 0], [228, 0], [228, 180], [0, 180]];
const bevel = [[28, 0], [202, 0], [228, 30], [228, 152], [202, 180], [26, 180], [0, 148], [0, 29]];
const kite = [[110, 0], [228, 64], [199, 161], [103, 180], [0, 106], [25, 42]];
const prism = [[27, 24], [147, 0], [228, 67], [207, 167], [74, 180], [0, 109]];
const points = (pairs) => pairs.map(([x, y]) => ({ x, y }));

// Cut coordinates are relative to the sheet. Direction sets which side stays.
export const LEVELS = [
  { name: '剪去一角', tier: '入门', tint: 'coral', sheet: rectangle, cut: [[0, 167], [217, 0]], goal: 84, guide: true },
  { name: '金色边线', tier: '入门', tint: 'amber', sheet: rectangle, cut: [[228, 112], [0, 112]], goal: 86, guide: true },
  { name: '紫色斜切', tier: '入门', tint: 'lilac', sheet: rectangle, cut: [[228, 38], [69, 180]], goal: 88 },
  { name: '翡翠丝带', tier: '进阶', tint: 'mint', sheet: bevel, cut: [[83, 0], [126, 180]], goal: 89 },
  { name: '玫瑰花瓣', tier: '进阶', tint: 'rose', sheet: kite, cut: [[212, 118.4], [14, 70.16]], goal: 90 },
  { name: '半月', tier: '进阶', tint: 'lilac', sheet: bevel, cut: [[195, 180], [31, 0]], goal: 91 },
  { name: '铜色风筝', tier: '进阶', tint: 'amber', sheet: prism, cut: [[20, 46.04], [221, 100.33]], goal: 92 },
  { name: '绿色棱镜', tier: '大师', tint: 'mint', sheet: prism, cut: [[183, 29.78], [35, 142.58]], goal: 93 },
  { name: '丝缎新月', tier: '大师', tint: 'rose', sheet: kite, cut: [[60, 149.11], [160, 27.12]], goal: 94 },
  { name: '最后一剪', tier: '大师', tint: 'coral', sheet: bevel, cut: [[224, 156.31], [21, 7.25]], goal: 95 },
].map(({ sheet, cut, ...level }) => ({ ...level, sheet: points(sheet), cut: points(cut) }));
