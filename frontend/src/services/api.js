import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Auth
export const register = (data) => api.post('/auth/register.php', data);
export const login = (data) => api.post('/auth/login.php', data);
export const logout = () => api.post('/auth/logout.php');
export const getMe = () => api.get('/auth/me.php');

// Admin Auth
export const adminLogin = (data) => api.post('/admin/login.php', data);
export const adminLogout = () => api.post('/admin/logout.php');
export const getAdminMe = () => api.get('/admin/me.php');

// Tables
export const getTables = (date) => api.get(`/tables/list.php${date ? `?date=${date}` : ''}`);
export const createTable = (data) => api.post('/tables/create.php', data);
export const deleteTable = (id) => api.post('/tables/delete.php', { id });

// Reservations
export const createReservation = (data) => api.post('/reservation/create.php', data);
export const getReservations = (status) => api.get(`/reservation/list.php${status ? `?status=${status}` : ''}`);
export const updateReservation = (id, status) => api.post('/reservation/update.php', { id, status });

// Chat
export const sendMessage = (data) => api.post('/chat/send.php', data);
export const sendChatMessage = (message, receiverId) => api.post('/chat/send.php', { message, receiver_id: receiverId || 0 });
export const getMessages = (userId) => api.get(`/chat/messages.php${userId ? `?user_id=${userId}` : ''}`);
export const getChatMessages = (userId) => api.get(`/chat/messages.php${userId ? `?user_id=${userId}` : ''}`);
export const getChatList = () => api.get('/chat/messages.php?list=1');

// Admin
export const getDashboard = () => api.get('/admin/dashboard.php');
export const getUsers = () => api.get('/admin/users.php');

export default api;
