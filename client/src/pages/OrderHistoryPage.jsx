import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as orderApi from '../api/orderApi';
import { formatPrice } from '../utils/format';
import { STATUS_LABEL } from '../utils/orderStatus';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    orderApi
      .listOrders()
      .then((data) => setOrders(data.orders))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="page">
      <h1>주문 내역</h1>
      <ErrorMessage message={error} />
      {!orders.length ? (
        <p>주문 내역이 없습니다.</p>
      ) : (
        <ul className="order-list">
          {orders.map((order) => (
            <li key={order.id} className="order-list-item">
              <Link to={`/orders/${order.id}`}>
                <span>주문번호 #{order.id}</span>
                <span>{new Date(order.createdAt).toLocaleDateString('ko-KR')}</span>
                <span className={`badge status-${order.status}`}>{STATUS_LABEL[order.status] || order.status}</span>
                <span>{formatPrice(order.totalAmount)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
