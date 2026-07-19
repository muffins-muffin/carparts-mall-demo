import ProductCard from './ProductCard';

export default function ProductGrid({ products }) {
  if (!products.length) return <p className="empty-state">상품이 없습니다.</p>;
  return (
    <div className="product-grid">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }} />
      ))}
    </div>
  );
}
