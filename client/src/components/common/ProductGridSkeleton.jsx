export default function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="product-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div className="product-card skeleton-card" key={i}>
          <div className="skeleton-block skeleton-image" />
          <div className="product-card-body">
            <div className="skeleton-block skeleton-line" style={{ width: '40%' }} />
            <div className="skeleton-block skeleton-line" style={{ width: '80%' }} />
            <div className="skeleton-block skeleton-line" style={{ width: '50%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
