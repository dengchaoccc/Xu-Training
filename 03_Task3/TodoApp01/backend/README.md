# 待办事项应用 - 后端服务

## 项目简介

基于 FastAPI 开发的待办事项应用后端服务，提供 RESTful API 接口。

## 技术栈

- **框架**: FastAPI 0.104.1
- **数据库**: SQLite
- **ORM**: SQLAlchemy 2.0
- **数据验证**: Pydantic 2.5
- **服务器**: Uvicorn

## 项目结构

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI应用入口
│   ├── database.py          # 数据库连接配置
│   ├── models.py            # 数据库模型
│   ├── schemas.py           # Pydantic数据模型
│   └── routers/
│       ├── __init__.py
│       └── todos.py         # 待办事项路由
├── tests/
│   └── test_api.py         # API测试文件
├── requirements.txt         # Python依赖
└── README.md               # 本文件
```

## 安装和运行

### 1. 安装依赖

```bash
cd backend
pip install -r requirements.txt
```

### 2. 运行服务

```bash
# 使用uvicorn运行
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

服务启动后：
- API地址: http://localhost:8000
- API文档: http://localhost:8000/docs
- 交互式API文档: http://localhost:8000/redoc

### 3. 运行测试

```bash
# 安装测试依赖
pip install pytest

# 运行测试
pytest tests/test_api.py -v
```

## API 接口说明

### 基础信息
- Base URL: `http://localhost:8000/api/todos`
- Content-Type: `application/json`

### 接口列表

#### 1. 获取待办事项列表
- **GET** `/api/todos?filter=all`
- **参数**: 
  - `filter` (可选): `all` | `active` | `completed`
- **响应**: 待办事项列表

#### 2. 创建待办事项
- **POST** `/api/todos`
- **请求体**: `{"title": "待办事项标题"}`
- **响应**: 创建的待办事项对象

#### 3. 更新待办事项
- **PUT** `/api/todos/{todo_id}`
- **请求体**: `{"title": "新标题", "completed": 1}`
- **响应**: 更新后的待办事项对象

#### 4. 删除待办事项
- **DELETE** `/api/todos/{todo_id}`
- **响应**: 删除成功消息

#### 5. 删除所有已完成
- **DELETE** `/api/todos/completed`
- **响应**: 删除数量

#### 6. 删除所有待办事项
- **DELETE** `/api/todos/all`
- **响应**: 删除数量

## 数据库

### 数据库文件
- 数据库文件: `todos.db` (自动创建在backend目录下)

### 表结构
```sql
CREATE TABLE todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);
```

## 响应格式

所有接口遵循统一响应格式：

```json
{
    "code": 200,
    "message": "success",
    "data": {}
}
```

## 错误处理

- 404: 资源未找到
- 500: 服务器内部错误
- 错误响应格式：
```json
{
    "code": 400,
    "message": "错误描述",
    "data": null
}
```

## CORS配置

已配置CORS中间件，允许跨域请求。生产环境建议限制允许的源地址。

## 开发说明

1. 数据库会在首次运行时自动创建
2. 使用SQLite数据库，无需额外配置
3. 支持热重载（--reload参数）
4. API文档自动生成，访问 `/docs` 查看

## 测试

测试文件位于 `tests/test_api.py`，包含以下测试用例：
- 创建待办事项
- 获取待办事项列表
- 更新待办事项
- 删除待办事项
- 筛选功能
- 批量删除功能

运行测试：
```bash
pytest tests/test_api.py -v
```
