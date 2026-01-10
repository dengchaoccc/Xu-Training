import { useState, useEffect } from 'react';
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  deleteCompletedTodos,
  deleteAllTodos
} from './services/api';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  // 加载待办事项
  const loadTodos = async () => {
    try {
      setLoading(true);
      const response = await getTodos(filter);
      if (response.code === 200) {
        setTodos(response.data || []);
      }
    } catch (error) {
      console.error('加载待办事项失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 初始化加载
  useEffect(() => {
    loadTodos();
  }, [filter]);

  // 添加待办事项
  const handleAddTodo = async (e) => {
    e.preventDefault();
    const title = inputValue.trim();
    if (!title) return;

    try {
      const response = await createTodo(title);
      if (response.code === 200) {
        setInputValue('');
        loadTodos();
      }
    } catch (error) {
      console.error('添加待办事项失败:', error);
    }
  };

  // 切换完成状态
  const handleToggleComplete = async (todo) => {
    try {
      const newCompleted = todo.completed === 0 ? 1 : 0;
      const response = await updateTodo(todo.id, { completed: newCompleted });
      if (response.code === 200) {
        loadTodos();
      }
    } catch (error) {
      console.error('更新待办事项失败:', error);
    }
  };

  // 删除待办事项
  const handleDelete = async (id) => {
    try {
      const response = await deleteTodo(id);
      if (response.code === 200) {
        loadTodos();
      }
    } catch (error) {
      console.error('删除待办事项失败:', error);
    }
  };

  // 清除已完成
  const handleClearCompleted = async () => {
    try {
      const response = await deleteCompletedTodos();
      if (response.code === 200) {
        loadTodos();
      }
    } catch (error) {
      console.error('清除已完成失败:', error);
    }
  };

  // 清除全部
  const handleClearAll = async () => {
    if (window.confirm('确定要清除所有待办事项吗？')) {
      try {
        const response = await deleteAllTodos();
        if (response.code === 200) {
          loadTodos();
        }
      } catch (error) {
        console.error('清除全部失败:', error);
      }
    }
  };

  return (
    <div className="container">
      <header>
        <h1>待办事项</h1>
      </header>

      <main>
        <form className="todo-form" onSubmit={handleAddTodo}>
          <input
            type="text"
            className="todo-input"
            placeholder="输入新的待办事项..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-add">
            添加
          </button>
        </form>

        <div className="filter-section">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            全部
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            未完成
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            已完成
          </button>
        </div>

        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <ol className="todo-list">
            {todos.length === 0 ? (
              <li className="empty-message">
                {filter === 'all'
                  ? '暂无待办事项，添加一个吧！'
                  : filter === 'active'
                  ? '没有未完成的待办事项'
                  : '没有已完成的待办事项'}
              </li>
            ) : (
              todos.map((todo) => (
                <li
                  key={todo.id}
                  className={`todo-item ${todo.completed === 1 ? 'completed' : ''}`}
                >
                  <span className="todo-text">{todo.title}</span>
                  <button
                    className="btn btn-complete"
                    onClick={() => handleToggleComplete(todo)}
                  >
                    {todo.completed === 1 ? '未完成' : '完成'}
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(todo.id)}
                  >
                    删除
                  </button>
                </li>
              ))
            )}
          </ol>
        )}

        <div className="actions-section">
          <button className="btn btn-clear" onClick={handleClearCompleted}>
            清除已完成
          </button>
          <button className="btn btn-clear" onClick={handleClearAll}>
            清除全部
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
