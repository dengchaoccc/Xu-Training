# 项目任务管理平台 — React 原型

这是基于 Vite + React 的轻量前端原型，展示了 PRD 中主要视图的占位实现（项目列表、AI 风险面板、甘特/看板占位）。样式采用深色科技风格并支持响应式。

快速运行：

```bash
cd 01_Task1/prototype-react
npm install
npm run dev
```

建议：本原型使用占位组件以便后续替换为真实的 Gantt/Kanban 组件（如 Frappe Gantt、react-beautiful-dnd 等）。

演示与运行说明
----------------

- 本地开发（实时热重载）：

```bash
cd 01_Task1/prototype-react
npm install
npm run dev
# 打开浏览器访问 http://localhost:5173
```

- 直接静态预览（无需构建）：

打开文件 `01_Task1/prototype-react/demo.html`（双击或使用本地静态服务器）即可查看静态演示页面，页面截图位于仓库根：`demo-preview.png`。

- 构建生产包并预览：

```bash
npm run build
npm run preview
```

- GitHub Pages 自动部署：

已添加 GitHub Actions 工作流 `.github/workflows/deploy-demo.yml`，在你将更改 push 到 `main`/`master` 分支后会自动把 `01_Task1/prototype-react` 文件夹发布到 `gh-pages` 分支。部署成功后可通过 GitHub Pages 提供的 URL 访问（或在仓库 Settings → Pages 查看）。

关键说明
---------
- 看板交互：使用 `@hello-pangea/dnd` 实现拖拽；任务支持单击打开侧边栏、双击打开编辑弹窗。
- 持久化：看板数据通过 `localStorage` 保持（键：`kanban-data-v1`），刷新后状态会保留。
- 快速给客户展示：使用 `demo.html` 或仓库根的 `demo-preview.png` 截图发送给客户。

故障排查
---------
- 若 `npm install` 失败，请确保使用 Node.js >= 18 和 npm 最新版；如需要，可用 `pnpm` 或 `yarn` 替代。
- 若本地渲染器（headless Chrome）报错用于截图/生成 PDF，请确保系统安装了 Google Chrome。

如需，我可以：
- 把 `demo.html` 部署到你指定的静态主机（Netlify / Vercel），或
- 把 demo 的单页 URL 写入到根 README 的“演示”链接中以便快速分享。

