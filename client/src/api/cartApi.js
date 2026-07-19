import api from './client';

export const getCart = () => api.get('/cart');
export const addCartItem = (productId, quantity = 1) => api.post('/cart/items', { productId, quantity });
export const updateCartItem = (productId, quantity) => api.put(`/cart/items/${productId}`, { quantity });
export const removeCartItem = (productId) => api.del(`/cart/items/${productId}`);
export const clearCart = () => api.del('/cart');
