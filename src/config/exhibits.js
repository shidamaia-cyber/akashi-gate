import portalHeroImage from '../assets/images/exhibits/01_portal.jpg';
import degreeHeroImage from '../assets/images/exhibits/02_degree.jpg';
import citypulseHeroImage from '../assets/images/exhibits/03_citypulse.jpg';
import kolHeroImage from '../assets/images/exhibits/04_kol.jpg';
import fruitNinjaHeroImage from '../assets/images/exhibits/05_fruitninja.jpg';

export const akashiExhibits = [
  {
    spaceId: 'da-vinci-workshop',
    hotspotId: 'codex-gear-table',
    heroImage: portalHeroImage,
    title: 'Portal Playground',
    subtitle: '让规则成为材料',
    body: '这个作品把二维世界重新拆解。玩家不再只依靠跳跃，而是通过传送门重新组合路径、速度与空间关系。每一次通关，都是一次关于规则的再发明。',
    fact: '许多创造，不是发明全新的世界，而是重新组织一套规则。',
    demoUrl: 'https://trae71jjh3b7-3126169963-6209-suns-projects-019c8519.vercel.app',
  },
  {
    spaceId: 'newton-observatory',
    hotspotId: 'orbital-prism',
    heroImage: degreeHeroImage,
    title: '城市脉动',
    subtitle: '发现正在发生的连接',
    body: '作品通过理解用户偏好、身份特征与时间安排，为城市居民推荐更适合的公共空间活动、展览与生活体验。它不是简单搜索信息，而是让人重新发现城市。',
    fact: '当 AI 理解人的兴趣，城市就不再只是地图，而是一张持续变化的生活星图。',
    demoUrl: 'https://traetraeprojectss6qd-h2ss-0227-7529-h2sss-projects.vercel.app',
  },
  {
    spaceId: 'columbus-deck',
    hotspotId: 'navigation-map',
    heroImage: citypulseHeroImage,
    title: '田原村计划',
    subtitle: '把地图重新变成冒险',
    body: '作品基于真实校园地图，结合 GPS 定位、谜题解密、角色管理与任务系统，为线下跑团活动提供数字化支持。玩家可以在真实空间中移动探索，让现实场景成为游戏世界。',
    fact: '地图的意义，不只是标记地点，也可以成为故事开始的地方。',
    demoUrl: 'https://traeslgipnp0.vercel.app/',
  },
  {
    spaceId: 'future-ai-plaza',
    hotspotId: 'ai-core-node',
    heroImage: kolHeroImage,
    title: 'KOL 投资分析平台',
    subtitle: '把分散观点变成投资洞察',
    body: '这个作品面向投资者，后端通过 FastAPI 与爬虫实时采集东方财富、雪球等平台数据，并结合 DeepSeek 等大语言模型进行深度分析，帮助用户总结 KOL 观点与投资建议。前端以数据看板形式呈现 KOL 基本信息、活跃度分析与 AI 生成结论。',
    fact: '当观点被持续收集与理解，信息不再只是噪声，而可以成为辅助决策的线索。',
    demoUrl: 'http://81.70.81.203:5173/',
  },
  {
    spaceId: 'immersive-gallery',
    hotspotId: 'featured-work',
    heroImage: fruitNinjaHeroImage,
    title: '摄像头水果忍者',
    subtitle: '让身体成为游戏控制器',
    body: '这是一个基于浏览器的互动游戏作品，使用摄像头捕捉玩家手部动作，并通过 MediaPipe Hands 实现实时手势识别。玩家无需外设，只需要挥动手臂，就能在屏幕上切开飞出的水果，获得沉浸式的体感游戏体验。',
    fact: '当代码开始理解身体动作，屏幕就不再只是被观看，而成为可以被挥动的空间。',
    demoUrl: 'https://webcam-fruit-ninja.netlify.app/',
  },
];

export function getExhibitByHotspot(spaceId, hotspotId) {
  return akashiExhibits.find(
    (exhibit) => exhibit.spaceId === spaceId && exhibit.hotspotId === hotspotId,
  );
}
