# 技术架构文档

## 1. 技术要求

### 1.1 技术栈
- **前端框架**：React 18+
- **后端框架**：FastAPI (Python 3.8+)
- **数据库**：SQLite
- **HTTP客户端**：Axios (前端)
- **ORM**：SQLAlchemy (后端)

### 1.2 开发环境要求
- Node.js 16+ (前端)
- Python 3.8+ (后端)
- npm 或 yarn (包管理)

## 2. 数据库设计

### 2.1 表结构设计

#### todos 表
用于存储待办事项信息。

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 主键，自增ID |
| title | TEXT | NOT NULL | 待办事项标题 |
| completed | INTEGER | NOT NULL DEFAULT 0 | 完成状态，0-未完成，1-已完成 |
| created_at | TEXT | NOT NULL | 创建时间，ISO格式字符串 |
| updated_at | TEXT | NOT NULL | 更新时间，ISO格式字符串 |

### 2.2 SQL 建表语句

```sql
-- 创建待办事项表
CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_todos_completed ON todos(completed);
CREATE INDEX IF NOT EXISTS idx_todos_created_at ON todos(created_at);
```

## 3. API 接口设计

### 3.1 基础信息
- **Base URL**: `http://localhost:8000/api`
- **Content-Type**: `application/json`

### 3.2 接口列表

#### 3.2.1 获取所有待办事项
- **接口**: `GET /api/todos`
- **描述**: 获取所有待办事项列表，支持筛选
- **请求参数**:
  - `filter` (query, optional): 筛选条件，可选值：`all`, `active`, `completed`
- **响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "title": "完成项目文档",
      "completed": 0,
      "created_at": "2024-01-09T10:00:00",
      "updated_at": "2024-01-09T10:00:00"
    }
  ]
}
```

#### 3.2.2 创建待办事项
- **接口**: `POST /api/todos`
- **描述**: 创建新的待办事项
- **请求体**:
```json
{
  "title": "新的待办事项"
}
```
- **响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "title": "新的待办事项",
    "completed": 0,
    "created_at": "2024-01-09T10:00:00",
    "updated_at": "2024-01-09T10:00:00"
  }
}
```

#### 3.2.3 更新待办事项
- **接口**: `PUT /api/todos/{todo_id}`
- **描述**: 更新待办事项（主要用于切换完成状态）
- **路径参数**:
  - `todo_id`: 待办事项ID
- **请求体**:
```json
{
  "title": "更新后的标题",
  "completed": 1
}
```
- **响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "title": "更新后的标题",
    "completed": 1,
    "created_at": "2024-01-09T10:00:00",
    "updated_at": "2024-01-09T10:30:00"
  }
}
```

#### 3.2.4 删除待办事项
- **接口**: `DELETE /api/todos/{todo_id}`
- **描述**: 删除指定的待办事项
- **路径参数**:
  - `todo_id`: 待办事项ID
- **响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": null
}
```

#### 3.2.5 批量删除已完成事项
- **接口**: `DELETE /api/todos/completed`
- **描述**: 删除所有已完成的待办事项
- **响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "deleted_count": 5
  }
}
```

#### 3.2.6 删除所有待办事项
- **接口**: `DELETE /api/todos/all`
- **描述**: 删除所有待办事项
- **响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "deleted_count": 10
  }
}
```

### 3.3 统一响应格式
所有接口遵循统一的响应格式：
```json
{
  "code": 200,        // HTTP状态码
  "message": "success", // 响应消息
  "data": {}          // 响应数据
}
```

### 3.4 错误响应格式
```json
{
  "code": 400,
  "message": "错误描述",
  "data": null
}
```

## 4. 项目结构

```
TodoApp01/
├── backend/                 # 后端服务
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI应用入口
│   │   ├── models.py        # 数据库模型
│   │   ├── schemas.py       # Pydantic模型
│   │   ├── database.py      # 数据库连接
│   │   └── routers/
│   │       └── todos.py     # 待办事项路由
│   ├── tests/               # 测试文件
│   ├── requirements.txt     # Python依赖
│   └── README.md           # 后端说明文档
├── frontend/                # 前端应用
│   ├── src/
│   │   ├── components/      # React组件
│   │   ├── services/        # API服务
│   │   ├── App.jsx          # 主应用组件
│   │   └── main.jsx         # 入口文件
│   ├── public/
│   ├── package.json
│   └── README.md           # 前端说明文档
├── req.md                   # 需求文档
└── TECH_ARCHITECTURE.md    # 本技术架构文档
```

## 5. 开发流程

1. **后端开发**：先完成FastAPI后端服务，包括数据库模型、API接口和测试
2. **前端开发**：基于API接口规范开发React前端应用
3. **联调测试**：前后端联调，确保功能正常
4. **错误处理**：记录开发过程中的错误到err.txt

## 6. 部署说明

### 后端部署
- 默认运行在 `http://localhost:8000`
- 支持CORS跨域请求

### 前端部署
- 开发环境：`http://localhost:5173` (Vite默认端口)
- 生产环境：可构建为静态文件部署
