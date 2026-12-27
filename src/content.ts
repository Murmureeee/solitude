export const github = 'https://github.com/Murmureeee'
export const assets = import.meta.env.BASE_URL + 'images/'
export const scenes = [
  { file: 'summit', zh: '暮色之巅', en: 'Above the clouds' },
  { file: 'coast', zh: '落日灯塔', en: 'Coastal dusk' },
  { file: 'aurora', zh: '极光之夜', en: 'Northern lights' },
] as const
export const navigation = [
  { id: 'home', zh: '首页', en: 'Home' },
  { id: 'projects', zh: '作品', en: 'Work' },
  { id: 'about', zh: '关于', en: 'About' },
] as const

export const labNavigation = { id: 'lab', zh: '实验室', en: 'Lab' } as const

export const projects = [
  {
    id: 'pilot',
    title: 'Pilot',
    zh: '基于 pi 的桌面 AI 工作台，让计划、审查和验证代码在同一个窗口完成。',
    en: 'A desktop AI workspace built on pi. Plan, review diffs and run checks in one window.',
    category: 'product',
    year: '2026',
    status: { zh: '持续迭代', en: 'Active' },
    role: { zh: '产品设计与桌面端开发', en: 'Product design and desktop development' },
    workflow: {
      zh: ['开始会话', '确认计划', '审查差异', '运行检查'],
      en: ['Start a session', 'Approve a plan', 'Review diffs', 'Run checks'],
    },
    tech: ['Electron', 'React', 'TypeScript', 'pi'],
    links: {
      repo: github + '/Pilot',
      primary: github + '/Pilot/releases/latest',
      primaryLabel: { zh: '下载最新版', en: 'Latest release' },
    },
  },
  {
    id: 'nest-course',
    title: 'nest-course',
    zh: '一套中文 NestJS 实战课，从工单接口一路走到多租户服务与部署。',
    en: 'A Chinese NestJS course that takes WorkHub from a ticket API to a multi-tenant service and deployment.',
    category: 'course',
    year: '2026',
    status: { zh: '持续更新', en: 'In progress' },
    role: { zh: '课程设计与工程实现', en: 'Course design and engineering' },
    workflow: {
      zh: ['核心上手', '数据库与多租户', '认证与隔离', '可靠性与部署'],
      en: [
        'NestJS foundations',
        'Data and tenancy',
        'Auth and isolation',
        'Reliability and delivery',
      ],
    },
    tech: ['NestJS 12', 'Fastify', 'Zod', 'Prisma', 'PostgreSQL', 'Vitest'],
    links: {
      repo: github + '/nest-course',
      primary: 'https://murmureeee.github.io/nest-course/',
      primaryLabel: { zh: '在线阅读', en: 'Read online' },
    },
  },
] as const

export const notes = [
  {
    date: '2026',
    category: { zh: '产品过程', en: 'Product notes' },
    title: {
      zh: '把计划、审查和验证放进一个会话',
      en: 'Keeping plan, review and verification in one session',
    },
    summary: {
      zh: 'Pilot 试图减少开发过程中的上下文切换，让每一步都能被检查，也能在下一次打开时继续。',
      en: 'Pilot reduces context switching in a coding session, keeping every step inspectable and resumable.',
    },
  },
  {
    date: '2026',
    category: { zh: '后端学习', en: 'Backend learning' },
    title: {
      zh: '从第一个请求走到可部署服务',
      en: 'From the first request to a deployable service',
    },
    summary: {
      zh: 'nest-course 用 WorkHub 串起 NestJS、数据建模、认证、多租户、测试和部署。',
      en: 'nest-course uses WorkHub to connect NestJS, data modeling, auth, tenancy, testing and delivery.',
    },
  },
  {
    date: '2026',
    category: { zh: '交互实验', en: 'Interaction notes' },
    title: {
      zh: '让粒子系统在浏览器里保持可控',
      en: 'Keeping a particle system under control in the browser',
    },
    summary: {
      zh: 'StarLab 记录 WebGL、Canvas 2D 降级、可见性暂停和高分辨率导出的取舍。',
      en: 'StarLab explores WebGL, Canvas 2D fallback, visibility pausing and high-resolution export trade-offs.',
    },
  },
] as const

export const resources = [
  {
    group: 'Frontend',
    name: 'Vue',
    reason: {
      zh: 'Solitude 的界面和交互基础',
      en: 'The UI and interaction foundation for Solitude',
    },
    url: 'https://vuejs.org/',
  },
  {
    group: 'Frontend',
    name: 'TypeScript',
    reason: {
      zh: '为组件、路由和工具提供类型约束',
      en: 'Type constraints for components, routes and tools',
    },
    url: 'https://www.typescriptlang.org/docs/',
  },
  {
    group: 'Frontend',
    name: 'Vite',
    reason: { zh: '开发服务器和静态构建工具', en: 'The dev server and static build tool' },
    url: 'https://vite.dev/guide/',
  },
  {
    group: 'Backend',
    name: 'NestJS',
    reason: { zh: 'nest-course 的主线框架', en: 'The main framework in nest-course' },
    url: 'https://docs.nestjs.com/',
  },
  {
    group: 'Backend',
    name: 'Fastify',
    reason: { zh: '轻量的 HTTP 服务和插件系统', en: 'A lightweight HTTP server and plugin system' },
    url: 'https://fastify.dev/docs/latest/',
  },
  {
    group: 'Backend',
    name: 'Prisma',
    reason: { zh: '类型安全的数据建模和查询', en: 'Type-safe data modeling and queries' },
    url: 'https://www.prisma.io/docs',
  },
  {
    group: 'Quality',
    name: 'Vitest',
    reason: { zh: '单元测试、浏览器模式和覆盖率', en: 'Unit tests, browser mode and coverage' },
    url: 'https://vitest.dev/guide/',
  },
  {
    group: 'Web platform',
    name: 'MDN Web Docs',
    reason: {
      zh: 'HTML、CSS、JavaScript 和 Web API 参考',
      en: 'Reference for HTML, CSS, JavaScript and Web APIs',
    },
    url: 'https://developer.mozilla.org/zh-CN/docs/Web',
  },
] as const

export type Section = (typeof navigation)[number]['id'] | typeof labNavigation.id
export type Project = (typeof projects)[number]['id']
export type ProjectCategory = (typeof projects)[number]['category']
export type Tool = 'json' | 'time' | 'regex' | 'uuid'
export type Panel = Project | Tool | 'search' | 'focus' | 'scenery' | 'resources'
export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
export const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'
