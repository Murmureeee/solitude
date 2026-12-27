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
  { id: 'lab', zh: '实验室', en: 'Lab' },
  { id: 'about', zh: '关于', en: 'About' },
] as const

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

export type Section = (typeof navigation)[number]['id']
export type Project = (typeof projects)[number]['id']
export type ProjectCategory = (typeof projects)[number]['category']
export type Tool = 'json' | 'time'
export type Panel = Project | Tool | 'search' | 'focus' | 'scenery'
export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
export const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'
