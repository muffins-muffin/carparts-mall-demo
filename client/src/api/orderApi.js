import api from './client';

export const checkout = (data) => api.post('/orders/checkout', data);
export const listOrders = () => api.get('/orders');
export const getOrder = (id) => api.get(`/orders/${id}`);
