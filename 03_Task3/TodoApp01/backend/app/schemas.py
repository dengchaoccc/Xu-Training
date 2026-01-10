from pydantic import BaseModel
from typing import Optional


class TodoBase(BaseModel):
    """待办事项基础模型"""
    title: str


class TodoCreate(TodoBase):
    """创建待办事项模型"""
    pass


class TodoUpdate(BaseModel):
    """更新待办事项模型"""
    title: Optional[str] = None
    completed: Optional[int] = None


class TodoResponse(BaseModel):
    """待办事项响应模型"""
    id: int
    title: str
    completed: int
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True


class ResponseModel(BaseModel):
    """统一响应模型"""
    code: int
    message: str
    data: Optional[dict | list] = None


class DeleteResponse(BaseModel):
    """删除响应模型"""
    deleted_count: int
