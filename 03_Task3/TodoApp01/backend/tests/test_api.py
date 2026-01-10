"""
API测试文件
使用pytest运行: pytest tests/test_api.py
"""
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.main import app
from app.database import Base
from app.models import Todo

# 创建测试数据库
TEST_DATABASE_URL = "sqlite:///./test_todos.db"
test_engine = create_engine(TEST_DATABASE_URL, connect_args={"check_same_thread": False})
TestSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)


@pytest.fixture(scope="function")
def db_session():
    """创建测试数据库会话"""
    Base.metadata.create_all(bind=test_engine)
    db = TestSessionLocal()
    try:
        yield db
    finally:
        db.close()
        Base.metadata.drop_all(bind=test_engine)


@pytest.fixture(scope="function")
def client(db_session):
    """创建测试客户端"""
    def override_get_db():
        try:
            yield db_session
        finally:
            pass
    
    from app.database import get_db
    app.dependency_overrides[get_db] = override_get_db
    
    with TestClient(app) as test_client:
        yield test_client
    
    app.dependency_overrides.clear()


def test_create_todo(client):
    """测试创建待办事项"""
    response = client.post(
        "/api/todos",
        json={"title": "测试待办事项"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["code"] == 200
    assert data["data"]["title"] == "测试待办事项"
    assert data["data"]["completed"] == 0


def test_get_todos(client):
    """测试获取待办事项列表"""
    # 先创建一个待办事项
    client.post("/api/todos", json={"title": "测试1"})
    
    response = client.get("/api/todos")
    assert response.status_code == 200
    data = response.json()
    assert data["code"] == 200
    assert len(data["data"]) >= 1


def test_update_todo(client):
    """测试更新待办事项"""
    # 创建待办事项
    create_response = client.post("/api/todos", json={"title": "原始标题"})
    todo_id = create_response.json()["data"]["id"]
    
    # 更新为已完成
    response = client.put(
        f"/api/todos/{todo_id}",
        json={"completed": 1}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["data"]["completed"] == 1


def test_delete_todo(client):
    """测试删除待办事项"""
    # 创建待办事项
    create_response = client.post("/api/todos", json={"title": "待删除"})
    todo_id = create_response.json()["data"]["id"]
    
    # 删除
    response = client.delete(f"/api/todos/{todo_id}")
    assert response.status_code == 200
    
    # 验证已删除
    get_response = client.get("/api/todos")
    todos = get_response.json()["data"]
    assert not any(todo["id"] == todo_id for todo in todos)


def test_filter_todos(client):
    """测试筛选功能"""
    # 创建多个待办事项
    client.post("/api/todos", json={"title": "未完成1"})
    client.post("/api/todos", json={"title": "未完成2"})
    create_response = client.post("/api/todos", json={"title": "已完成1"})
    todo_id = create_response.json()["data"]["id"]
    client.put(f"/api/todos/{todo_id}", json={"completed": 1})
    
    # 测试筛选未完成
    response = client.get("/api/todos?filter=active")
    assert response.status_code == 200
    data = response.json()
    assert all(todo["completed"] == 0 for todo in data["data"])
    
    # 测试筛选已完成
    response = client.get("/api/todos?filter=completed")
    assert response.status_code == 200
    data = response.json()
    assert all(todo["completed"] == 1 for todo in data["data"])


def test_delete_completed(client):
    """测试删除已完成"""
    # 创建并完成一些待办事项
    for i in range(3):
        create_response = client.post("/api/todos", json={"title": f"已完成{i}"})
        todo_id = create_response.json()["data"]["id"]
        client.put(f"/api/todos/{todo_id}", json={"completed": 1})
    
    # 删除已完成
    response = client.delete("/api/todos/completed")
    assert response.status_code == 200
    assert response.json()["data"]["deleted_count"] == 3


def test_delete_all(client):
    """测试删除全部"""
    # 创建多个待办事项
    for i in range(5):
        client.post("/api/todos", json={"title": f"待办{i}"})
    
    # 删除全部
    response = client.delete("/api/todos/all")
    assert response.status_code == 200
    assert response.json()["data"]["deleted_count"] == 5
    
    # 验证列表为空
    get_response = client.get("/api/todos")
    assert len(get_response.json()["data"]) == 0
