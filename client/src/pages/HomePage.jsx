import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import * as productApi from '../api/productApi';
import Banner from '../components/home/Banner';
import ProductGrid from '../components/product/ProductGrid';
import ProductGridSkeleton from '../components/common/ProductGridSkeleton';
import ErrorMessage from '../components/common/ErrorMessage';

const TICKER_ITEMS = ['MICHELIN', 'CONTINENTAL', 'HANKOOK', 'KUMHO TIRE', 'BOSCH', 'MOBIS', 'BLACKVUE', 'THINKWARE'];

const PRICE_BUCKETS = [
  { key: 'b1', label: '~3만원', test: (price) => price < 30000 },
  { key: 'b2', label: '3만~10만원', test: (price) => price >= 30000 && price < 100000 },
  { key: 'b3', label: '10만~30만원', test: (price) => price >= 100000 && price < 300000 },
  { key: 'b4', label: '30만원 이상', test: (price) => price >= 300000 },
];

export default function HomePage() {
  const [searchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(() => new Set());
  const [selectedPriceBuckets, setSelectedPriceBuckets] = useState(() => new Set());
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category');
    setSelectedCategories(new Set(cat ? [cat] : []));
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  useEffect(() => {
    productApi.listCategories().then((data) => setCategories(data.categories)).catch(() => {});
    productApi.listProducts({ limit: 100 }).then((data) => setAllProducts(data.items)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError('');
    productApi
      .listProducts({ category: Array.from(selectedCategories).join(','), search })
      .then((data) => setProducts(data.items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [selectedCategories, search]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const p of allProducts) {
      if (p.categoryId) counts[p.categoryId] = (counts[p.categoryId] || 0) + 1;
    }
    return counts;
  }, [allProducts]);

  const priceBucketCounts = useMemo(() => {
    const counts = {};
    for (const bucket of PRICE_BUCKETS) {
      counts[bucket.key] = allProducts.filter((p) => bucket.test(p.price)).length;
    }
    return counts;
  }, [allProducts]);

  const displayedProducts = useMemo(() => {
    if (!selectedPriceBuckets.size) return products;
    const activeBuckets = PRICE_BUCKETS.filter((b) => selectedPriceBuckets.has(b.key));
    return products.filter((p) => activeBuckets.some((b) => b.test(p.price)));
  }, [products, selectedPriceBuckets]);

  const toggleCategory = (id) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const togglePriceBucket = (key) => {
    setSelectedPriceBuckets((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const resetFilters = () => {
    setSelectedCategories(new Set());
    setSelectedPriceBuckets(new Set());
    setSearch('');
  };

  const hasActiveFilters = selectedCategories.size > 0 || selectedPriceBuckets.size > 0 || search !== '';

  return (
    <div className="page">
      <Banner />

      <div className="ticker">
        <div className="ticker-track">
          {[0, 1].map((rep) => (
            <span key={rep}>
              {TICKER_ITEMS.map((item, i) => (
                <span key={i}>
                  {item} <span className="ticker-dot">&middot;</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="catalog-search-wrap">
        <svg className="catalog-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          type="text"
          className="catalog-search"
          placeholder="차량용품 검색..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="catalog">
        <aside className="catalog-filters">
          <div className="filter-header">
            <span>상세 필터</span>
            {hasActiveFilters && (
              <button type="button" className="filter-reset" onClick={resetFilters}>
                초기화
              </button>
            )}
          </div>

          <div className="filter-group">
            <div className="filter-title">카테고리</div>
            <div className="filter-list">
              <label className={`filter-item ${selectedCategories.size === 0 ? 'checked' : ''}`}>
                <input
                  type="checkbox"
                  checked={selectedCategories.size === 0}
                  onChange={() => setSelectedCategories(new Set())}
                />
                <span className="box" />
                <span className="label">전체</span>
                <span className="cnt">{allProducts.length}</span>
              </label>
              {categories.map((c) => (
                <label key={c.id} className={`filter-item ${selectedCategories.has(String(c.id)) ? 'checked' : ''}`}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.has(String(c.id))}
                    onChange={() => toggleCategory(String(c.id))}
                  />
                  <span className="box" />
                  <span className="label">{c.name}</span>
                  <span className="cnt">{categoryCounts[c.id] || 0}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <div className="filter-title">가격대</div>
            <div className="filter-list">
              {PRICE_BUCKETS.map((b) => (
                <label key={b.key} className={`filter-item ${selectedPriceBuckets.has(b.key) ? 'checked' : ''}`}>
                  <input
                    type="checkbox"
                    checked={selectedPriceBuckets.has(b.key)}
                    onChange={() => togglePriceBucket(b.key)}
                  />
                  <span className="box" />
                  <span className="label">{b.label}</span>
                  <span className="cnt">{priceBucketCounts[b.key] || 0}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        <div className="catalog-main">
          <ErrorMessage message={error} />
          {loading ? <ProductGridSkeleton /> : <ProductGrid products={displayedProducts} />}
        </div>
      </div>
    </div>
  );
}
