from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime

from app.database import get_db
from app.models import Todo
from app.schemas import (
    TodoCreate, 
    TodoUpdate, 
    TodoResponse, 
    ResponseModel,
    DeleteResponse
)

router = APIRouter(prefix="/api/todos", tags=["todos"])


@router.get("", response_model=ResponseModel)
def get_todos(
    filter: Optional[str] = "all",
    db: Session = Depends(get_db)
):
    """
    获取待办事项列表
    filter: all, active, completed
    """
    try:
        query = db.query(Todo)
        
        if filter == "active":
            query = query.filter(Todo.completed == 0)
        elif filter == "completed":
            query = query.filter(Todo.completed == 1)
        
        todos = query.order_by(Todo.created_at.desc()).all()
        
        todos_data = [
            {
                "id": todo.id,
                "title": todo.title,
                "completed": todo.completed,
                "created_at": todo.created_at,
                "updated_at": todo.updated_at
            }
            for todo in todos
        ]
        
        return ResponseModel(
            code=200,
            message="success",
            data=todos_data
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("", response_model=ResponseModel)
def create_todo(
    todo: TodoCreate,
    db: Session = Depends(get_db)
):
    """创建新的待办事项"""
    try:
        now = datetime.now().isoformat()
        db_todo = Todo(
            title=todo.title,
            completed=0,
            created_at=now,
            updated_at=now
        )
        db.add(db_todo)
        db.commit()
        db.refresh(db_todo)
        
        todo_data = {
            "id": db_todo.id,
            "title": db_todo.title,
            "completed": db_todo.completed,
            "created_at": db_todo.created_at,
            "updated_at": db_todo.updated_at
        }
        
        return ResponseModel(
            code=200,
            message="success",
            data=todo_data
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.put("/{todo_id}", response_model=ResponseModel)
def update_todo(
    todo_id: int,
    todo_update: TodoUpdate,
    db: Session = Depends(get_db)
):
    """更新待办事项"""
    try:
        db_todo = db.query(Todo).filter(Todo.id == todo_id).first()
        if not db_todo:
            raise HTTPException(status_code=404, detail="Todo not found")
        
        if todo_update.title is not None:
            db_todo.title = todo_update.title
        if todo_update.completed is not None:
            db_todo.completed = todo_update.completed
        
        db_todo.updated_at = datetime.now().isoformat()
        db.commit()
        db.refresh(db_todo)
        
        todo_data = {
            "id": db_todo.id,
            "title": db_todo.title,
            "completed": db_todo.completed,
            "created_at": db_todo.created_at,
            "updated_at": db_todo.updated_at
        }
        
        return ResponseModel(
            code=200,
            message="success",
            data=todo_data
        )
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{todo_id}", response_model=ResponseModel)
def delete_todo(
    todo_id: int,
    db: Session = Depends(get_db)
):
    """删除指定的待办事项"""
    try:
        db_todo = db.query(Todo).filter(Todo.id == todo_id).first()
        if not db_todo:
            raise HTTPException(status_code=404, detail="Todo not found")
        
        db.delete(db_todo)
        db.commit()
        
        return ResponseModel(
            code=200,
            message="success",
            data=None
        )
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/completed", response_model=ResponseModel)
def delete_completed_todos(
    db: Session = Depends(get_db)
):
    """删除所有已完成的待办事项"""
    try:
        deleted_count = db.query(Todo).filter(Todo.completed == 1).delete()
        db.commit()
        
        return ResponseModel(
            code=200,
            message="success",
            data={"deleted_count": deleted_count}
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/all", response_model=ResponseModel)
def delete_all_todos(
    db: Session = Depends(get_db)
):
    """删除所有待办事项"""
    try:
        deleted_count = db.query(Todo).delete()
        db.commit()
        
        return ResponseModel(
            code=200,
            message="success",
            data={"deleted_count": deleted_count}
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
