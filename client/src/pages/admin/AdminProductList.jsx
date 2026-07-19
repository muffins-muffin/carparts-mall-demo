import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as productApi from '../../api/productApi';
import { formatPrice } from '../../utils/format';
import Spinner from '../../components/common/Spinner';
import ErrorMessage from '../../components/common/ErrorMessage';

export default function AdminProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    productApi
      .listProducts({ limit: 100 })
      .then((data) => setProducts(data.items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm('이 상품을 삭제(비활성화)하시겠습니까?')) return;
    try {
      await productApi.deleteProduct(id);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>상품 관리</h1>
        <Link to="/admin/products/new" className="primary-link">+ 새 상품</Link>
      </div>
      <ErrorMessage message={error} />
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th><th>이름</th><th>가격</th><th>재고</th><th>카테고리</th><th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{formatPrice(p.price)}</td>
              <td>{p.stock}</td>
              <td>{p.category?.name || '-'}</td>
              <td>
                <Link to={`/admin/products/${p.id}`}>수정</Link>{' '}
                <button onClick={() => handleDelete(p.id)}>삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
