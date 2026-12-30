export const WIDTH = 400;
export const HEIGHT = 711;
export const MAX_DT = 0.05;
export const BLITZ_TRIES = 3;
export const ART = {
  ink: '#211b39', paper: '#fff4dc', pink: '#ff4f89', gold: '#ffca55',
  mint: '#a3f5c4', purple: '#b7a0ff', white: '#fffbee'
};
export const THEMES = {
  lilac: ['#c2a3f6', '#6b4baa', '#ffd077'],
  coral: ['#ffae93', '#b75065', '#ffe18b'],
  lagoon: ['#9de6d0', '#387d8c', '#ffcd83'],
  sky: ['#a7d9ff', '#5b68a8', '#ffc3df'],
  gold: ['#ffdb8e', '#ab6d73', '#abf0d2']
};

const clue = (id, name, art, x, y, scale = 1) => ({ id, name, art, x, y, scale });

export const LEVELS = [
  {
    title: '最吵的袜子', theme: 'lilac', set: 'studio',
    prompt: '这里有个东西比闹钟还吵。把它叫醒。',
    clues: [clue('clock', '闹钟', 'clock', 96, 342), clue('sock', '袜子', 'sock', 203, 345, 1.16), clue('plant', '仙人掌', 'plant', 302, 358)],
    steps: [{ tap: 'sock', hint: '袜子鼓得这么大，有点可疑。', effect: 'sock', note: '袜子里居然藏着一个小汽笛！' }],
    punch: '原来它一直在憋着气发牢骚。'
  },
  {
    title: '早餐紧急事件', theme: 'gold', set: 'kitchen',
    prompt: '吐司死活不肯起床。快去叫它醒来。',
    clues: [clue('toast', '吐司', 'toast', 207, 325, 1.32), clue('clock', '闹钟', 'clock', 93, 416), clue('cup', '咖啡', 'cup', 304, 416)],
    steps: [{ from: 'clock', to: 'toast', hint: '把闹钟拖到贪睡的吐司上。', effect: 'toast', note: '吐司一下子从床上弹了起来。' }],
    punch: '这一下，吐司连黄油都惊飞了。'
  },
  {
    title: '打雷下雨了', theme: 'sky', set: 'rooftop',
    prompt: '仙人掌渴了。可那朵雨云却一点动静也没有。',
    clues: [clue('cloud', '乌云', 'cloud', 201, 285, 1.25), clue('plant', '仙人掌', 'plant', 214, 444, 1.16), clue('bell', '铃铛', 'bell', 88, 402), clue('cup', '咖啡', 'cup', 310, 396, .85)],
    steps: [
      { from: 'bell', to: 'cloud', hint: '让云发出声音吧：把铃铛拖到云上。', effect: 'cloud', note: '打雷声恢复了。' },
      { from: 'cloud', to: 'plant', hint: '把热闹的云拖到口渴的仙人掌上方。', effect: 'plant', note: '仙人掌如愿等到了一场暴雨。' }
    ],
    punch: '来一杯气泡水，要特大号雷鸣特效。'
  },
  {
    title: '月亮的秘密', theme: 'lagoon', set: 'space',
    prompt: '一只鞋迈出了一小步。看看月亮到底藏着什么。',
    clues: [clue('moon', '月亮', 'moon', 219, 283, 1.32), clue('boot', '靴子', 'boot', 94, 414), clue('cheese', '奶酪', 'cheese', 301, 405)],
    steps: [
      { from: 'boot', to: 'moon', hint: '把靴子拖到月亮上，留下一个脚印。', effect: 'moon', note: '脚印里出现了一条拉链。' },
      { tap: 'moon', hint: '点击月亮上的拉链。', effect: 'moon', note: '月亮里面是一大块奶酪！' }
    ],
    punch: '原来月亮只是奶酪穿的伪装服。'
  },
  {
    title: '面无表情的侦探', theme: 'coral', set: 'studio',
    prompt: '青蛙看见了谁偷走午餐。但它只肯在镜头外说话。',
    clues: [clue('frog', '青蛙', 'frog', 204, 331, 1.32), clue('camera', '相机', 'camera', 303, 380), clue('hat', '帽子', 'hat', 93, 379)],
    steps: [
      { from: 'hat', to: 'camera', hint: '用帽子盖住相机的镜头。', effect: 'camera', note: '相机现在只能拍到帽子。' },
      { tap: 'frog', hint: '镜头被盖住后，点击青蛙。', effect: 'frog', note: '青蛙满嘴食物，当场招了。' }
    ],
    punch: '目击者把证据吃掉了。'
  },
  {
    title: '零食求职记', theme: 'gold', set: 'kitchen',
    prompt: '冰箱只给员工开门。帮奶酪找份工作吧。',
    clues: [clue('fridge', '冰箱', 'fridge', 263, 319, 1.34), clue('cheese', '奶酪', 'cheese', 104, 422), clue('badge', '空白工牌', 'badge', 204, 442), clue('pen', '钢笔', 'pen', 306, 446, .85)],
    steps: [
      { from: 'pen', to: 'badge', hint: '把钢笔拖到空白工牌上，签个名。', effect: 'badge', note: '正式工牌到手，完全没做背景调查。' },
      { from: 'badge', to: 'cheese', hint: '把签好的工牌贴到奶酪上。', effect: 'cheese', note: '欢迎新任乳制品部经理。' },
      { from: 'cheese', to: 'fridge', hint: '把奶酪送到冰箱去上第一天班。', effect: 'fridge', note: '冰箱批准它入内了。' }
    ],
    punch: '没过多久，它就升职成了碎奶酪总管。'
  },
  {
    title: '技术故障', theme: 'lagoon', set: 'rooftop',
    prompt: '机器人播报天气时卡住了。用最直接的方法让它重新启动。',
    clues: [clue('robot', '机器人', 'robot', 199, 323, 1.42), clue('boot', '靴子', 'boot', 92, 427), clue('cloud', '乌云', 'cloud', 304, 374, .91), clue('bell', '铃铛', 'bell', 306, 462, .84)],
    steps: [
      { from: 'boot', to: 'robot', hint: '先把靴子穿到机器人身上。', effect: 'robot', note: '它又能走路了，但还缺天气预报。' },
      { from: 'cloud', to: 'robot', hint: '把整朵云上传给机器人。', effect: 'robot', note: '预报加载成功，机器人正在缓冲雷声。' },
      { from: 'bell', to: 'robot', hint: '把铃铛给机器人，让它完成播报。', effect: 'robot', note: '叮！天气预报安装成功。' }
    ],
    punch: '今日天气预报：局部地区有鞋。'
  },
  {
    title: '逆向肖像', theme: 'lilac', set: 'studio',
    prompt: '拍下镜子的真面目。它非常讨厌相机。',
    clues: [clue('mirror', '镜子', 'mirror', 210, 294, 1.26), clue('hat', '帽子', 'hat', 98, 395), clue('camera', '相机', 'camera', 286, 432), clue('frog', '青蛙', 'frog', 186, 439, .88)],
    steps: [
      { from: 'hat', to: 'camera', hint: '把帽子戴到相机上，给相机做个伪装。', effect: 'camera', note: '现在这台相机看起来就是一顶帽子。' },
      { from: 'frog', to: 'mirror', hint: '把青蛙拖到镜子前，吸引它的注意。', effect: 'mirror', note: '镜子放松了警惕。' },
      { from: 'camera', to: 'mirror', hint: '把伪装好的相机拖到镜子前。', effect: 'mirror', note: '成功拍到镜子在做鬼脸。' }
    ],
    punch: '照了半天，原来是青蛙的自画像。'
  },
  {
    title: '太空外卖', theme: 'sky', set: 'space',
    prompt: '给月亮送外卖。它点的是一份失重吐司。',
    clues: [clue('moon', '月亮', 'deliveryMoon', 268, 274, 1.12), clue('rocket', '火箭', 'rocket', 179, 373, 1.12), clue('toast', '吐司', 'toast', 87, 439), clue('cup', '咖啡', 'cup', 303, 442), clue('bell', '铃铛', 'bell', 85, 282, .9)],
    steps: [
      { from: 'cup', to: 'rocket', hint: '火箭烧的是咖啡。给它加点燃料。', effect: 'rocket', note: '火箭已经加满咖啡因。' },
      { from: 'toast', to: 'rocket', hint: '把吐司装进火箭。', effect: 'rocket', note: '吐司系好了安全带。' },
      { from: 'rocket', to: 'moon', hint: '把装好货的火箭拖到月亮上。', effect: 'moon', note: '外卖已送达，暂时还没收到小费。' },
      { from: 'bell', to: 'moon', hint: '把铃铛拖到月亮上，按响门铃。', effect: 'moon', note: '月亮签收了外卖。' }
    ],
    punch: '五星好评：这里连空气都欠奉。'
  },
  {
    title: '最后的笑点', theme: 'coral', set: 'studio',
    prompt: '机器人忘了笑话。帮它重新准备表演，摇铃迎来大结局。',
    clues: [clue('robot', '机器人', 'stageRobot', 213, 295, 1.25), clue('badge', '提示卡', 'badge', 103, 404), clue('pen', '钢笔', 'pen', 304, 317), clue('hat', '帽子', 'hat', 203, 447), clue('bell', '铃铛', 'bell', 306, 435)],
    steps: [
      { from: 'pen', to: 'badge', hint: '用钢笔在提示卡上写一个笑话。', effect: 'badge', note: '你写了一个关于断铅笔的笑话。' },
      { from: 'badge', to: 'robot', hint: '把写好的提示卡交给机器人。', effect: 'robot', note: '机器人记住了开场白。' },
      { from: 'hat', to: 'robot', hint: '给机器人戴上帽子，准备登台。', effect: 'robot', note: '机器人准备好面对镜头了。' },
      { from: 'bell', to: 'robot', hint: '把铃铛拖到机器人身上，摇铃请它上台。', effect: 'robot', note: '机器人面无表情地讲出了完美笑点。' }
    ],
    punch: '铅笔断了也没关系，笑点是断不了的。'
  }
];
