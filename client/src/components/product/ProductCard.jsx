import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/format';
import ProductImagePlaceholder from './ProductImagePlaceholder';
import WishlistButton from './WishlistButton';

export default function ProductCard({ product, index, style }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card fade-in-up" style={style}>
      <div className="product-card-image">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} />
        ) : (
          <ProductImagePlaceholder categoryName={product.category?.name} />
        )}
        {product.stock === 0 && <span className="badge badge-out card-badge">품절</span>}
      </div>
      <div className="product-card-body">
        <div className="card-eyebrow-row">
          {product.category && <span className="product-card-category">{product.category.name}</span>}
          {typeof index === 'number' && <span className="card-index">{String(index + 1).padStart(2, '0')}</span>}
        </div>
        <h3>{product.name}</h3>
        <div className="product-card-tags">
          <span className="tag-chip">{product.stock > 0 ? `재고 ${product.stock}개` : '품절'}</span>
        </div>
        <div className="product-card-footer">
          <p className="product-card-price">{formatPrice(product.price)}</p>
          <WishlistButton productId={product.id} className="product-card-wishlist" />
        </div>
      </div>
    </Link>
  );
}
