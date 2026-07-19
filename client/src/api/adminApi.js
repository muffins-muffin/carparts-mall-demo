import api from './client';

export const listAllOrders = (status) => api.get(`/admin/orders${status ? `?status=${status}` : ''}`);
export const updateOrderStatus = (id, status) => api.put(`/admin/orders/${id}/status`, { status });
