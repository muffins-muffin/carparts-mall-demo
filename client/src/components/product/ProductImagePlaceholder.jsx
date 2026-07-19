import { getCategoryVisual } from '../../utils/categoryVisuals';

export default function ProductImagePlaceholder({ categoryName }) {
  const { className, icon } = getCategoryVisual(categoryName);
  return (
    <div className={`product-placeholder ${className}`}>
      <span className="product-placeholder-icon">{icon}</span>
    </div>
  );
}
