import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import * as productApi from '../api/productApi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/format';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';
import ProductImagePlaceholder from '../components/product/ProductImagePlaceholder';
import WishlistButton from '../components/product/WishlistButton';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    setLoading(true);
    productApi
      .getProduct(id)
      .then((data) => setProduct(data.product))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setError('');
    setAdding(true);
    try {
      await addItem(product.id, quantity);
      showToast(`${product.name} ${quantity}개를 장바구니에 담았습니다.`);
    } catch (err) {
      setError(err.message);
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <Spinner />;
  if (error && !product) return <ErrorMessage message={error} />;
  if (!product) return null;

  return (
    <div className="page fade-in-up">
      <div className="breadcrumb">
        <Link to="/">홈</Link>
        {product.category && (
          <>
            <span className="sep">&rsaquo;</span>
            <Link to={`/?category=${product.category.id}`}>{product.category.name}</Link>
          </>
        )}
        <span className="sep">&rsaquo;</span>
        <span className="current">{product.name}</span>
      </div>

      <div className="product-detail">
        <div className="product-detail-image">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} />
          ) : (
            <ProductImagePlaceholder categoryName={product.category?.name} />
          )}
        </div>
        <div className="product-detail-info">
          <div className="pd-info-top">
            {product.category && <p className="category-tag">{product.category.name}</p>}
            <WishlistButton productId={product.id} />
          </div>
          <h1>{product.name}</h1>
          <p className="product-detail-price">{formatPrice(product.price)}</p>
          <p className="product-detail-description">{product.description}</p>

          <div className="pd-highlights">
            <div className="pd-highlight">
              <div className="k">카테고리</div>
              <div className="v">{product.category?.name || '미분류'}</div>
            </div>
            <div className="pd-highlight">
              <div className="k">재고 상태</div>
              <div className="v">{product.stock > 0 ? `${product.stock}개 남음` : '품절'}</div>
            </div>
            <div className="pd-highlight">
              <div className="k">배송</div>
              <div className="v">평균 1~2일 출고</div>
            </div>
            <div className="pd-highlight">
              <div className="k">결제</div>
              <div className="v">모의 결제 지원</div>
            </div>
          </div>

          <ErrorMessage message={error} />

          {product.stock > 0 ? (
            <div className="add-to-cart">
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
              />
              <button className="primary" onClick={handleAddToCart} disabled={adding}>
                {adding ? '담는 중...' : '장바구니 담기'}
              </button>
            </div>
          ) : (
            <p className="badge badge-out">품절</p>
          )}

          <div className="pd-benefits">
            <div className="pd-benefit">
              <span className="ico">&#10003;</span>
              <span>정품 · 정식 유통 상품만 판매합니다</span>
            </div>
            <div className="pd-benefit">
              <span className="ico">&#10003;</span>
              <span>전국 어디서나 빠른 택배 배송</span>
            </div>
            <div className="pd-benefit">
              <span className="ico">&#10003;</span>
              <span>단순 변심 7일 이내 교환 · 환불 가능</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
