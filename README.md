# Solitude

Murmure 的双语个人网站。源码和素材均可在本机运行，生产构建可直接部署到静态站点。

## 本地使用

开发时验证过的环境为 Node.js 26.13.0 和 pnpm 11.21.0。进入项目根目录后执行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

用浏览器打开终端打印的本地地址。按 Ctrl + K 或 ⌘ + K 进入独立搜索页，查找页面、项目和小工具。

| 命令             | 用途                                    |
| ---------------- | --------------------------------------- |
| `pnpm format`    | 使用 Oxfmt 整理源码                     |
| `pnpm lint`      | 使用 Oxlint 检查 TypeScript 和 Vue 文件 |
| `pnpm typecheck` | 使用 vue-tsc 检查类型                   |
| `pnpm check`     | 依次检查格式、代码和类型，生成生产构建  |
| `pnpm preview`   | 本机预览已生成的 dist 目录              |

## 页面与操作

- `#/` 为首页。左右方向键、触屏横滑或箭头按钮可换景。点风景会划过一颗流星。右上角的波形按钮控制环境声，默认静音。
- `#/projects` 展示精选项目。详情可通过 `#/projects/pilot` 和 `#/projects/nest-course` 单独打开。Pilot 支持查看深浅两版截图和进入发布页。nest-course 提供在线课程入口和 GitHub 仓库入口。
- `#/lab` 是独立的星尘实验室页面，不参与首页的「首页 → 作品 → 关于」连续滚动。拖动画面或将焦点移入画布后按方向键旋转。可暂停、重置、切换形态、全屏和导出长边 3840 像素的 PNG。导出沿用画布比例。手机内嵌视图允许纵向滚动，使用全屏可自由旋转。桌面端从导航右侧的实验室入口进入，也可以使用快捷搜索。
- `#/scenery` 进入沉浸模式。`#/lab/focus` 可设置 15、25、45 或 60 分钟。暂停后可继续，关闭界面后计时仍在进行。
- `#/lab/json`、`#/lab/time`、`#/lab/regex` 和 `#/lab/uuid` 是独立开发工具页面。JSON 支持校验、格式化和压缩，编辑器内 Ctrl + Enter 可格式化，只调整空白字符，保留大整数及转义文本。时间戳页面在 Unix 秒、毫秒、本地时间和 UTC 间换算。Regex 页面用于本地正则测试，UUID 页面生成 UUID v4。
- `#/resources` 展示笔记摘要和项目使用的技术官网入口。它从实验室的「笔记与技术栈」入口打开。
- `#/search` 是独立搜索页。顶栏的搜索按钮和 Ctrl + K 都会进入这里，结果选择后切换到对应页面或项目详情。
- `#/about` 展示个人介绍和 GitHub 链接。Esc 可关闭弹窗。系统设置减少动态效果后，停用首屏视差和流星，星尘默认暂停。

## 维护

| 文件                                                     | 职责                                                  |
| -------------------------------------------------------- | ----------------------------------------------------- |
| `src/content.ts`                                         | GitHub 用户地址、导航、场景、精选项目名称和摘要       |
| `src/components/ProjectGallery.vue`、`ProjectDetail.vue` | 项目封面、补充项目、截图和接口示例                    |
| `src/components/HeroSection.vue`、`AboutSection.vue`     | 首页文案和个人介绍                                    |
| `src/components/Landscape.vue`、`src/ambience.ts`        | 场景过渡、星光和 Web Audio 合成声景                   |
| `src/cosmos.ts`、`src/components/StarLab.vue`            | 粒子形态、WebGL 与 Canvas 2D 渲染、交互控件           |
| `src/components/FocusTimer.vue`、`DevTools.vue`          | 本地计时和开发工具                                    |
| `src/router.ts`、`src/store.ts`                          | Vue Router 路由、Pinia 状态、VueUse 存储              |
| `src/style.css`                                          | Tailwind CSS 4 主题、全局排版、焦点和减少动态效果规则 |

界面使用 Vue 3、TypeScript、Vite 和单文件组件。GSAP 与 ScrollTrigger 负责入场、视差、切换和弹窗动画。快捷搜索通过 es-toolkit 分组。所有字体、截图、背景均从站点本地加载。语言偏好和计时进度存于浏览器本地，开发工具不上传或持久化输入。剪贴板功能需要 HTTPS 或 localhost。

## 部署和素材

运行 `pnpm check` 后，把 `dist/` 内的内容部署到 HTTPS 静态站点。构建使用相对路径和哈希路由，支持子目录部署。请通过 HTTP 服务访问，直接双击 HTML 文件会受到浏览器模块加载限制。

- [Pilot](https://github.com/Murmureeee/Pilot) 的截图来自该仓库的 `docs/images/`，图标来自 `resources/`。详情页指向官方仓库及最新发布页。
- nest-course 的介绍、课程范围和在线地址来自 [公开仓库](https://github.com/Murmureeee/nest-course) 与 [在线课程站](https://murmureeee.github.io/nest-course/)。
- GitHub 和 NestJS 标志来自 [Simple Icons](https://simpleicons.org/)，对应品牌分别为 [GitHub](https://github.com/logos) 和 [NestJS](https://nestjs.com/)。
- 三幅风景为本项目生成的原创场景，使用 WebP 格式。其余图标采用 Lucide，字体由 Fontsource 提供，相关许可在 `public/licenses/`，动效使用 [GSAP](https://gsap.com/)。
