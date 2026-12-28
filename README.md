# laplace-field

[访问 laplace](https://l4place0-labs.github.io/laplace-field/) · [订阅笔记](https://l4place0-labs.github.io/laplace-field/feed.xml)

“Field” 取自首页的粒子场。工程名为 laplace-field，站点上的署名仍然是 laplace。

个人数字空间。站点使用英文，首页、项目、探索、笔记、关于与联系组成六个主入口。三件互动作品直接在浏览器运行，没有后台服务、分析脚本或在线字体请求。六篇短文为本网站创作的初始内容。

## 本地运行

使用 Node.js 22.18 或更高版本，推荐 Node.js 24 和 npm 11。先在项目根目录执行以下命令。

```sh
npm ci
npm run dev
```

打开 http://localhost:3000 。要验证完整静态站点，先关闭开发服务，再执行以下命令。

```sh
npm run typecheck
npm test
npm run build
node scripts/check-export.mjs
npm start
```

生产构建由 Next.js App Router 静态导出。部署时保留 out 目录中的目录索引和 _next 静态文件。不要用文件管理器直接打开 HTML，路由与后台绘制线程需要 HTTP 服务。首次部署到其他域名时，把 .env.example 复制为 .env.local，设置 NEXT_PUBLIC_SITE_URL，重新构建。站点地图、RSS、分享链接、规范网址及社交元数据会随之更新。订阅者需要有权访问该域名。

## GitHub Pages

仓库为 [l4place0-labs/laplace-field](https://github.com/l4place0-labs/laplace-field)。在仓库 Settings → Pages 中将发布来源设为 GitHub Actions。推送到 main 时，.github/workflows/pages.yml 会安装锁定版本的依赖、运行测试、构建静态网站、检查链接并发布 out。也能从 Actions 手动运行。

工作流从 Pages 读取完整网址。Next.js 据此设置 basePath，站内链接、Worker、图片、字体、RSS 与社交分享链接会使用同一路径。开发环境默认使用根路径。需要在本地复现生产子路径时，使用以下命令。

```sh
export NEXT_PUBLIC_SITE_URL=https://l4place0-labs.github.io/laplace-field
npm run build
node scripts/check-export.mjs
npm --prefix tests/browser ci
npm --prefix tests/browser test
```

浏览器测试识别上面的子路径。结束后执行 `unset NEXT_PUBLIC_SITE_URL` 可恢复根路径构建。

## 内容维护

| 位置 | 用途 |
| --- | --- |
| config/profile.ts | 姓名、角色、定位、简介、六个领域、公开邮箱与社交链接 |
| config/site.ts | 标题、摘要、语言与域名 |
| config/navigation.ts | 导航次序和路径 |
| content/projects.ts | 项目说明、标签、状态和可选外链 |
| content/explorations.ts | 三个实验的文案和标识 |
| content/notes.ts | 文章、日期、关联阅读，按新到旧排列 |
| app/ | 页面、静态详情路由、RSS、站点地图和 robots |
| components/ | 布局、导航、章节、绘制和动效 |
| lib/ | 粒子采样、帧绘制、实验算法 |
| styles/ | 基础设计变量、首页和内页样式 |
| public/art/ | 原创静帧、纹理和作品封面 |
| scripts/ 与 tests/ | 静帧生成、静态导出检查和算法测试 |

邮箱可在 .env.local 设置 NEXT_PUBLIC_CONTACT_EMAIL。外链可在 profile.social 数组中添加 name 和 url，使用完整的 HTTPS 链接。两者缺省时，不显示邮件或社交入口。站点本身不接收或存储私信。

## 技术细节

- Next.js 16、React 19、TypeScript 5、Tailwind CSS 4、GSAP 与 ScrollTrigger、Lucide。精确版本固定在 package-lock.json。字体 Inter 和 IBM Plex Mono 来自 Fontsource 的本地字体包，遵循各自附带的 OFL 许可。
- 通过 lib/terrain.ts 和 lib/particles.ts 生成图形。更新图形函数后运行 npm run art，重新生成首页和移动端首帧、作品封面，再执行构建。只修改文字时无需重新生成图片。
- 作品标识与绘制函数一一对应。扩展项目时在 lib/particles.ts 注册新的取样方法，同步更新 scripts/art.mjs 的图形列表与 content/projects.ts。实验控制器位于 components/sections/Experiments.tsx。
- 绘制优先使用 Worker 和 OffscreenCanvas，缺少支持时降级到普通 Canvas。切换到后台或离开可视区就停止计算。系统开启减少动态效果时默认暂停。Tab 可以到达所有操作，Escape 关闭移动菜单。
- Agent 示例是可重现的规则状态机，不依赖模型、密钥或外部 API。联系方式只在配置后显示，不含虚构的教育与职业记录。

## 浏览器回归测试

在 Linux CI 环境中，完成生产构建后可运行以下命令。

```sh
npm --prefix tests/browser ci
npm --prefix tests/browser test
```

浏览器测试依赖与网页依赖分离。默认使用打包的 Linux 版 headless Chromium，其他环境可通过 CHROME_PATH 提供本地 Chrome 可执行文件的绝对路径。测试把 laplace.test 的请求映射到 out 中的静态文件，无需启动站点服务器。运行后会在 tests/browser/results 生成各尺寸截图。该测试不涉及托管平台的登录、缓存和权限。
