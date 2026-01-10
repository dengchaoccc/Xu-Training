# 待办事项应用 - 前端服务

## 项目简介

基于 React 开发的待办事项应用前端界面，通过 RESTful API 与后端服务交互。

## 技术栈

- **框架**: React 18.2
- **构建工具**: Vite 5.0
- **HTTP客户端**: Axios 1.6
- **开发语言**: JavaScript (ES6+)

## 项目结构

```
frontend/
├── public/                # 静态资源目录
├── src/
│   ├── App.jsx           # 主应用组件
│   ├── App.css           # 应用样式
│   ├── main.jsx          # 应用入口文件
│   ├── index.css         # 全局样式
│   └── services/
│       └── api.js        # API服务封装
├── index.html            # HTML模板
├── vite.config.js        # Vite配置
├── package.json          # 项目依赖
└── README.md             # 本文件
```

## 安装和运行

### 1. 安装依赖

```bash
cd frontend
npm install
```

或使用 yarn：

```bash
cd frontend
yarn install
```

### 2. 开发模式运行

```bash
npm run dev
```

或使用 yarn：

```bash
yarn dev
```

应用将在 `http://localhost:5173` 启动

### 3. 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录

### 4. 预览生产构建

```bash
npm run preview
```

## 功能特性

### 核心功能
- ✅ **添加待办事项** - 通过表单输入快速添加新任务
- ✅ **标记完成/未完成** - 点击按钮切换任务完成状态
- ✅ **删除任务** - 支持单独删除某个待办事项
- ✅ **实时数据同步** - 通过API与后端实时同步数据

### 筛选功能
- 📌 **全部** - 显示所有待办事项
- 📌 **未完成** - 仅显示未完成的任务
- 📌 **已完成** - 仅显示已完成的任务

### 批量操作
- 🗑️ **清除已完成** - 一键删除所有已完成的任务
- 🗑️ **清除全部** - 一键清空所有待办事项（带确认提示）

## 界面设计

- **现代化设计** - 采用渐变背景和卡片式布局
- **响应式布局** - 主体内容最大宽度 800px，居中显示
- **交互反馈** - 按钮和列表项支持悬停效果和点击动画
- **视觉层次** - 清晰的色彩区分（完成/未完成状态）
- **加载状态** - 数据加载时显示加载提示

## API 集成

### 配置

API基础URL配置在 `src/services/api.js` 中：

```javascript
const API_BASE_URL = 'http://localhost:8000/api/todos';
```

### Vite代理配置

开发环境下，通过Vite代理转发API请求到后端服务：

```javascript
// vite.config.js
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8000',
      changeOrigin: true
    }
  }
}
```

### API方法

所有API调用封装在 `src/services/api.js` 中：

- `getTodos(filter)` - 获取待办事项列表
- `createTodo(title)` - 创建待办事项
- `updateTodo(id, data)` - 更新待办事项
- `deleteTodo(id)` - 删除待办事项
- `deleteCompletedTodos()` - 删除所有已完成
- `deleteAllTodos()` - 删除所有待办事项

## 组件说明

### App 组件

主应用组件，包含以下功能：
- 待办事项表单输入
- 筛选按钮组
- 待办事项列表渲染
- 批量操作按钮

### 样式说明

- `App.css` - 应用组件样式
- `index.css` - 全局样式和布局
- 使用CSS3过渡动画提升用户体验
- 响应式设计，适配不同屏幕尺寸

## 开发说明

### 环境要求

- Node.js 16+ 
- npm 或 yarn

### 开发流程

1. 确保后端服务已启动（http://localhost:8000）
2. 启动前端开发服务器：`npm run dev`
3. 访问 http://localhost:5173 使用应用

### 注意事项

- 前端需要后端服务正常运行才能完整使用
- API请求失败会在控制台输出错误信息
- 清除全部功能需要用户确认操作

## 错误处理

- API请求错误会在浏览器控制台显示
- 网络错误会有友好的提示信息
- 数据加载失败会显示错误状态

## 未来扩展

可考虑添加的功能：
- 任务编辑功能
- 任务优先级设置
- 任务分类/标签
- 任务搜索功能
- 任务排序功能
- 拖拽排序
- 数据导入/导出

---

**开发时间**: 2024-01-09  
**开发语言**: JavaScript, React, CSS  
**项目类型**: 前端应用
