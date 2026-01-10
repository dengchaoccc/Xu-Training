# Todo App Backend (Java Spring Boot)

这是一个基于 Java Spring Boot 3.0 的待办事项管理 RESTful API。

## 技术栈

- Java 17+
- Spring Boot 3.0
- Spring Data JPA
- MySQL 5.7+
- Lombok
- Swagger (springdoc-openapi)

## 快速开始

### 环境要求

- Java 17+
- MySQL 5.7+
- Maven 3.6+

### 数据库设置

1. 创建 MySQL 数据库：
```sql
CREATE DATABASE todoapp;
```

2. 运行建表脚本：
```bash
mysql -u root -p todoapp < db/todoapp.sql
```

### 运行应用

1. 克隆项目并进入目录：
```bash
cd todoapp-java/backend
```

2. 编译项目：
```bash
mvn clean compile
```

3. 运行应用：
```bash
mvn spring-boot:run
```

应用将在 `http://localhost:8000` 启动。

## API 文档

启动应用后，可以通过以下方式查看 API 文档：

- Swagger UI: http://localhost:8000/swagger-ui.html
- API Docs: http://localhost:8000/api-docs

## API 接口

### 基础信息
- 基础URL: `http://localhost:8000`
- API前缀: `/api/v1`
- 数据格式: JSON

### 主要接口

- `GET /api/v1/todos` - 获取所有待办事项
- `POST /api/v1/todos` - 创建待办事项
- `PUT /api/v1/todos/{id}` - 更新待办事项
- `DELETE /api/v1/todos/{id}` - 删除待办事项
- `PATCH /api/v1/todos/{id}/toggle` - 切换完成状态
- `DELETE /api/v1/todos/completed` - 删除已完成项
- `DELETE /api/v1/todos/all` - 清空所有待办事项

## 测试

运行单元测试：
```bash
mvn test
```

## 跨域支持

应用已配置 CORS，允许所有来源访问 `/api/**` 路径。

## 数据库配置

在 `src/main/resources/application.properties` 中配置数据库连接信息。