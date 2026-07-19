import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as productApi from '../../api/productApi';
import ErrorMessage from '../../components/common/ErrorMessage';

const emptyForm = { name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: '' };

export default function AdminProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    productApi.listCategories().then((data) => setCategories(data.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    productApi.getProduct(id).then((data) => {
      const p = data.product;
      setForm({
        name: p.name,
        description: p.description,
        price: String(p.price),
        stock: String(p.stock),
        imageUrl: p.imageUrl || '',
        categoryId: p.categoryId ? String(p.categoryId) : '',
      });
    });
  }, [id, isEdit]);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const payload = {
      name: form.name,
      description: form.description,
      price: parseInt(form.price, 10),
      stock: parseInt(form.stock, 10) || 0,
      imageUrl: form.imageUrl || null,
      categoryId: form.categoryId ? parseInt(form.categoryId, 10) : null,
    };
    try {
      if (isEdit) {
        await productApi.updateProduct(id, payload);
      } else {
        await productApi.createProduct(payload);
      }
      navigate('/admin/products');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <h1>{isEdit ? '상품 수정' : '새 상품 등록'}</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          이름
          <input value={form.name} onChange={handleChange('name')} required />
        </label>
        <label>
          설명
          <textarea value={form.description} onChange={handleChange('description')} required />
        </label>
        <label>
          가격 (원)
          <input type="number" min="0" value={form.price} onChange={handleChange('price')} required />
        </label>
        <label>
          재고
          <input type="number" min="0" value={form.stock} onChange={handleChange('stock')} required />
        </label>
        <label>
          이미지 URL (선택)
          <input value={form.imageUrl} onChange={handleChange('imageUrl')} />
        </label>
        <label>
          카테고리
          <select value={form.categoryId} onChange={handleChange('categoryId')}>
            <option value="">선택 안 함</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>
        <ErrorMessage message={error} />
        <button type="submit" className="primary" disabled={submitting}>
          {submitting ? '저장 중...' : '저장'}
        </button>
      </form>
    </div>
  );
}
