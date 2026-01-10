// 待办事项数据存储
let todos = [];
let currentFilter = 'all';

// DOM 元素
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const filterButtons = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clear-completed');
const clearAllBtn = document.getElementById('clear-all');

// 初始化
function init() {
    loadTodos();
    renderTodos();
    setupEventListeners();
}

// 设置事件监听器
function setupEventListeners() {
    // 表单提交事件
    todoForm.addEventListener('submit', handleAddTodo);
    
    // 筛选按钮事件
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            updateFilterButtons();
            renderTodos();
        });
    });
    
    // 清除已完成
    clearCompletedBtn.addEventListener('click', handleClearCompleted);
    
    // 清除全部
    clearAllBtn.addEventListener('click', handleClearAll);
}

// 更新筛选按钮状态
function updateFilterButtons() {
    filterButtons.forEach(btn => {
        if (btn.dataset.filter === currentFilter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// 添加待办事项
function handleAddTodo(e) {
    e.preventDefault();
    
    const text = todoInput.value.trim();
    if (text === '') {
        return;
    }
    
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    todos.push(newTodo);
    todoInput.value = '';
    
    saveTodos();
    renderTodos();
}

// 标记完成/未完成
function handleToggleComplete(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

// 删除待办事项
function handleDelete(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

// 清除已完成
function handleClearCompleted() {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    renderTodos();
}

// 清除全部
function handleClearAll() {
    if (confirm('确定要清除所有待办事项吗？')) {
        todos = [];
        saveTodos();
        renderTodos();
    }
}

// 获取过滤后的待办事项
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(t => !t.completed);
        case 'completed':
            return todos.filter(t => t.completed);
        default:
            return todos;
    }
}

// 渲染待办事项列表
function renderTodos() {
    const filteredTodos = getFilteredTodos();
    
    todoList.innerHTML = '';
    
    if (filteredTodos.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.className = 'empty-message';
        emptyMessage.textContent = currentFilter === 'all' 
            ? '暂无待办事项，添加一个吧！' 
            : currentFilter === 'active' 
            ? '没有未完成的待办事项' 
            : '没有已完成的待办事项';
        todoList.appendChild(emptyMessage);
        return;
    }
    
    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (todo.completed) {
            li.classList.add('completed');
        }
        
        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = todo.text;
        
        const completeBtn = document.createElement('button');
        completeBtn.className = 'btn btn-complete';
        completeBtn.textContent = todo.completed ? '未完成' : '完成';
        completeBtn.addEventListener('click', () => handleToggleComplete(todo.id));
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-delete';
        deleteBtn.textContent = '删除';
        deleteBtn.addEventListener('click', () => handleDelete(todo.id));
        
        li.appendChild(textSpan);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);
        
        todoList.appendChild(li);
    });
}

// 保存到 LocalStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 从 LocalStorage 加载
function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        try {
            todos = JSON.parse(savedTodos);
        } catch (e) {
            console.error('加载待办事项失败:', e);
            todos = [];
        }
    }
}

// 页面加载完成后再初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    // DOM已经加载完成，直接执行
    init();
}
