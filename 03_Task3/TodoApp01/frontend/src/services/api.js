import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/todos';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * 获取待办事项列表
 * @param {string} filter - 筛选条件: 'all' | 'active' | 'completed'
 * @returns {Promise}
 */
export const getTodos = async (filter = 'all') => {
  try {
    const response = await api.get('', {
      params: { filter }
    });
    return response.data;
  } catch (error) {
    console.error('获取待办事项失败:', error);
    throw error;
  }
};

/**
 * 创建待办事项
 * @param {string} title - 待办事项标题
 * @returns {Promise}
 */
export const createTodo = async (title) => {
  try {
    const response = await api.post('', { title });
    return response.data;
  } catch (error) {
    console.error('创建待办事项失败:', error);
    throw error;
  }
};

/**
 * 更新待办事项
 * @param {number} id - 待办事项ID
 * @param {object} data - 更新数据 {title?, completed?}
 * @returns {Promise}
 */
export const updateTodo = async (id, data) => {
  try {
    const response = await api.put(`/${id}`, data);
    return response.data;
  } catch (error) {
    console.error('更新待办事项失败:', error);
    throw error;
  }
};

/**
 * 删除待办事项
 * @param {number} id - 待办事项ID
 * @returns {Promise}
 */
export const deleteTodo = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    console.error('删除待办事项失败:', error);
    throw error;
  }
};

/**
 * 删除所有已完成的待办事项
 * @returns {Promise}
 */
export const deleteCompletedTodos = async () => {
  try {
    const response = await api.delete('/completed');
    return response.data;
  } catch (error) {
    console.error('删除已完成待办事项失败:', error);
    throw error;
  }
};

/**
 * 删除所有待办事项
 * @returns {Promise}
 */
export const deleteAllTodos = async () => {
  try {
    const response = await api.delete('/all');
    return response.data;
  } catch (error) {
    console.error('删除所有待办事项失败:', error);
    throw error;
  }
};
