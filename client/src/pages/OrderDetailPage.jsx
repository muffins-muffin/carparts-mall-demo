import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import * as orderApi from '../api/orderApi';
import { formatPrice } from '../utils/format';
import { STATUS_LABEL } from '../utils/orderStatus';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    orderApi
      .getOrder(id)
      .then((data) => setOrder(data.order))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!order) return null;

  return (
    <div className="page">
      <p><Link to="/orders">&larr; 주문 내역으로</Link></p>
      <h1>주문번호 #{order.id}</h1>
      <p className={`badge status-${order.status}`}>{STATUS_LABEL[order.status] || order.status}</p>
      <p>주문일시: {new Date(order.createdAt).toLocaleString('ko-KR')}</p>

      <h2>배송 정보</h2>
      <p>받는 분: {order.shippingName}</p>
      <p>연락처: {order.shippingPhone}</p>
      <p>주소: {order.shippingAddr}</p>

      <h2>주문 상품</h2>
      <ul>
        {order.items.map((item) => (
          <li key={item.id}>
            {item.product.name} x {item.quantity} = {formatPrice(item.price * item.quantity)}
          </li>
        ))}
      </ul>
      <p>총 결제금액: <strong>{formatPrice(order.totalAmount)}</strong></p>

      {order.payment && (
        <>
          <h2>결제 정보</h2>
          <p>결제수단: {order.payment.provider} (모의결제)</p>
          <p>결제상태: {order.payment.status}</p>
          {order.payment.transactionId && <p>거래번호: {order.payment.transactionId}</p>}
        </>
      )}
    </div>
  );
}
