import api from './client';

export const getWishlist = () => api.get('/wishlist');
export const addWishlistItem = (productId) => api.post('/wishlist/items', { productId });
export const removeWishlistItem = (productId) => api.del(`/wishlist/items/${productId}`);
