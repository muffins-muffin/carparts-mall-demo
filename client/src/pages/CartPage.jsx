import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import ProductImagePlaceholder from '../components/product/ProductImagePlaceholder';
import Spinner from '../components/common/Spinner';

export default function CartPage() {
  const { items, totalAmount, updateItem, removeItem, loading } = useCart();
  const navigate = useNavigate();

  if (loading) return <Spinner />;

  if (!items.length) {
    return (
      <div className="page">
        <h1>장바구니</h1>
        <p>장바구니가 비어 있습니다. <Link to="/">상품 둘러보기</Link></p>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="section-heading">
        <span className="section-eyebrow">Step 01</span>
        <h1>장바구니</h1>
        <p className="section-subtitle">담은 상품을 확인하고 결제를 진행하세요</p>
      </div>

      <div className="cart-main">
        <div className="cart-list">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-media">
                {item.product.imageUrl ? (
                  <img src={item.product.imageUrl} alt={item.product.name} />
                ) : (
                  <ProductImagePlaceholder categoryName={item.product.category?.name} />
                )}
              </div>
              <div className="cart-item-info">
                {item.product.category && <span className="cart-item-category">{item.product.category.name}</span>}
                <span className="cart-item-title">{item.product.name}</span>
                <span className="cart-item-unit">{formatPrice(item.product.price)} / 개</span>
              </div>
              <div className="cart-item-right">
                <button className="cart-item-remove" onClick={() => removeItem(item.productId)}>삭제</button>
                <div className="qty">
                  <button
                    onClick={() => updateItem(item.productId, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    aria-label="수량 감소"
                  >
                    &minus;
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateItem(item.productId, item.quantity + 1)}
                    disabled={item.quantity >= item.product.stock}
                    aria-label="수량 증가"
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-price">{formatPrice(item.product.price * item.quantity)}</div>
              </div>
            </div>
          ))}
        </div>

        <aside className="summary">
          <h2>주문 요약</h2>
          <div className="summary-row">
            <span className="k">상품 합계</span>
            <span className="v">{formatPrice(totalAmount)}</span>
          </div>
          <div className="summary-row">
            <span className="k">배송비</span>
            <span className="v">무료</span>
          </div>
          <div className="summary-total">
            <span className="k">총 결제금액</span>
            <span className="v">{formatPrice(totalAmount)}</span>
          </div>
          <button className="primary btn-full" onClick={() => navigate('/checkout')}>
            결제 진행 &rarr;
          </button>
          <div className="summary-trust">
            <span>정품 · 정식 유통 상품만 판매합니다</span>
            <span>7일 이내 교환 · 환불 가능</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
