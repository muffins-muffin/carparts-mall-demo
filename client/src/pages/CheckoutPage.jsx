import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import * as orderApi from '../api/orderApi';
import { formatPrice } from '../utils/format';
import ErrorMessage from '../components/common/ErrorMessage';

export default function CheckoutPage() {
  const { items, totalAmount, refresh } = useCart();
  const navigate = useNavigate();

  const [shippingName, setShippingName] = useState('');
  const [shippingPhone, setShippingPhone] = useState('');
  const [shippingAddr, setShippingAddr] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!items.length) {
    return (
      <div className="page">
        <h1>주문/결제</h1>
        <p>장바구니가 비어 있습니다.</p>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await orderApi.checkout({ shippingName, shippingPhone, shippingAddr });
      await refresh();
      navigate(`/orders/${data.order.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page checkout-page">
      <h1>주문/결제</h1>
      <div className="checkout-summary">
        <h2>주문 상품</h2>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.product.name} x {item.quantity} = {formatPrice(item.product.price * item.quantity)}
            </li>
          ))}
        </ul>
        <p>총 결제금액: <strong>{formatPrice(totalAmount)}</strong></p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <h2>배송 정보</h2>
        <label>
          받는 분 이름
          <input value={shippingName} onChange={(e) => setShippingName(e.target.value)} required />
        </label>
        <label>
          연락처
          <input value={shippingPhone} onChange={(e) => setShippingPhone(e.target.value)} required placeholder="010-0000-0000" />
        </label>
        <label>
          배송 주소
          <input value={shippingAddr} onChange={(e) => setShippingAddr(e.target.value)} required />
        </label>
        <ErrorMessage message={error} />
        <button type="submit" className="primary" disabled={submitting}>
          {submitting ? '결제 처리 중...' : `${formatPrice(totalAmount)} 결제하기 (모의결제)`}
        </button>
      </form>
    </div>
  );
}
