import api, { ApiError } from './client';
import { products as mockProducts, categories as mockCategories } from './mockData';

const STATIC_MODE = import.meta.env.VITE_STATIC_MODE === 'true';

const listProductsMock = ({ category, search, page = '1', limit = '12' } = {}) => {
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 12));
  const categoryIds = category
    ? String(category).split(',').map((v) => parseInt(v, 10)).filter((v) => !Number.isNaN(v))
    : [];

  let items = mockProducts.filter((p) => p.isActive);
  if (categoryIds.length) items = items.filter((p) => categoryIds.includes(p.categoryId));
  if (search) items = items.filter((p) => p.name.toLowerCase().includes(String(search).toLowerCase()));

  const total = items.length;
  const start = (pageNum - 1) * limitNum;
  items = items.slice(start, start + limitNum);

  return Promise.resolve({ items, total, page: pageNum, limit: limitNum });
};

const getProductMock = (id) => {
  const product = mockProducts.find((p) => p.id === parseInt(id, 10));
  if (!product) return Promise.reject(new ApiError(404, 'Product not found'));
  return Promise.resolve({ product });
};

export const listProducts = (params = {}) => {
  if (STATIC_MODE) return listProductsMock(params);
  const query = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== '')
  ).toString();
  return api.get(`/products${query ? `?${query}` : ''}`);
};

export const getProduct = (id) => (STATIC_MODE ? getProductMock(id) : api.get(`/products/${id}`));
export const createProduct = (data) => api.post('/products', data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.del(`/products/${id}`);

export const listCategories = () =>
  STATIC_MODE ? Promise.resolve({ categories: mockCategories }) : api.get('/categories');
export const createCategory = (data) => api.post('/categories', data);
