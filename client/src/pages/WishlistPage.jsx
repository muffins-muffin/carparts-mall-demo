import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/product/ProductCard';
import Spinner from '../components/common/Spinner';

export default function WishlistPage() {
  const { items, loading } = useWishlist();

  if (loading) return <Spinner />;

  return (
    <div className="page">
      <div className="section-heading">
        <span className="section-eyebrow">Wishlist</span>
        <h1>찜한 상품</h1>
        <p className="section-subtitle">마음에 든 차량용품을 모아보세요</p>
      </div>

      {!items.length ? (
        <p className="empty-state">
          찜한 상품이 없습니다. <Link to="/">상품 둘러보기</Link>
        </p>
      ) : (
        <div className="product-grid">
          {items.map((item, i) => (
            <ProductCard
              key={item.id}
              product={item.product}
              index={i}
              style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
