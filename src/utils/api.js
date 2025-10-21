// API服务层，用于与后端交互

const API_BASE_URL = '/api';

// 通用请求方法
const request = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API请求错误:', error);
    throw error;
  }
};

// 用户相关API
export const userApi = {
  // 获取用户列表
  getUsers: () => request('/users'),
  
  // 更新用户角色
  updateUserRole: (userId, role) => request('/users', {
    method: 'PUT',
    body: JSON.stringify({ userId, role }),
  }),
  
  // 更新用户积分
  updateUserPoints: (userId, points) => request(`/users/points/${userId}`, {
    method: 'PUT',
    body: JSON.stringify({ points }),
  }),
};

// 帖子相关API
export const postApi = {
  // 获取帖子列表
  getPosts: (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    return request(`/posts${queryParams ? `?${queryParams}` : ''}`);
  },
  
  // 获取单个帖子
  getPost: (postId) => request(`/posts/${postId}`),
  
  // 创建帖子
  createPost: (postData) => request('/posts', {
    method: 'POST',
    body: JSON.stringify(postData),
  }),
  
  // 更新帖子
  updatePost: (postId, postData) => request('/posts', {
    method: 'PUT',
    body: JSON.stringify({ postId, ...postData }),
  }),
  
  // 删除帖子
  deletePost: (postId) => request(`/posts?postId=${postId}`, {
    method: 'DELETE',
  }),
  
  // 点赞帖子
  likePost: (postId, userId) => request(`/posts/${postId}/like`, {
    method: 'POST',
    body: JSON.stringify({ userId }),
  }),
  
  // 解锁积分解锁帖子
  unlockPost: (postId, userId) => request(`/posts/${postId}/unlock`, {
    method: 'POST',
    body: JSON.stringify({ userId }),
  }),
};

// 评论相关API
export const commentApi = {
  // 获取帖子评论
  getComments: (postId) => request(`/posts/${postId}/comments`),
  
  // 创建评论
  createComment: (commentData) => request('/comments', {
    method: 'POST',
    body: JSON.stringify(commentData),
  }),
  
  // 删除评论
  deleteComment: (commentId) => request(`/comments/${commentId}`, {
    method: 'DELETE',
  }),
};

// 认证相关API
export const authApi = {
  // 登录
  login: (credentials) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  
  // 注册
  register: (userData) => request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  
  // 登出
  logout: () => request('/auth/logout', {
    method: 'POST',
  }),
  
  // 获取当前用户
  getCurrentUser: () => request('/auth/user'),
};