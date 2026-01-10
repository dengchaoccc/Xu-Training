from sqlalchemy import Column, Integer, String
from app.database import Base


class Todo(Base):
    """待办事项模型"""
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    completed = Column(Integer, nullable=False, default=0)  # 0-未完成, 1-已完成
    created_at = Column(String, nullable=False)
    updated_at = Column(String, nullable=False)

    def __repr__(self):
        return f"<Todo(id={self.id}, title='{self.title}', completed={self.completed})>"
