import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import * as productApi from '../../api/productApi';

const navLinkClass = ({ isActive }) => (isActive ? 'active' : '');

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [scrolled, setScrolled] = useState(false);
  const [bounce, setBounce] = useState(false);
  const [categories, setCategories] = useState([]);
  const prevTotal = useRef(totalItems);

  useEffect(() => {
    productApi.listCategories().then((data) => setCategories(data.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (totalItems > prevTotal.current) {
      setBounce(true);
      const t = setTimeout(() => setBounce(false), 500);
      return () => clearTimeout(t);
    }
    prevTotal.current = totalItems;
  }, [totalItems]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isHome = location.pathname === '/';
  const activeCategory = searchParams.get('category');

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <Link to="/" className="navbar-brand">카파츠몰</Link>

      <nav className="navbar-links">
        <Link to="/" className={isHome && !activeCategory ? 'active' : ''}>홈</Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/?category=${c.id}`}
            className={isHome && activeCategory === String(c.id) ? 'active' : ''}
          >
            {c.name}
          </Link>
        ))}
        {user && <NavLink to="/orders" className={navLinkClass}>주문내역</NavLink>}
        {user?.role === 'admin' && <NavLink to="/admin" className={navLinkClass}>관리자</NavLink>}
        <NavLink to="/contact" className={navLinkClass}>고객문의</NavLink>
      </nav>

      <div className="navbar-icons">
        {user && (
          <Link to="/wishlist" className="navbar-icon-btn" aria-label="찜한 상품">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 21c-4.5-3.5-9-7-9-11.5C3 6 5.5 4 8 4c1.7 0 3.2 1 4 2.5C12.8 5 14.3 4 16 4c2.5 0 5 2 5 5.5C21 14 16.5 17.5 12 21z" />
            </svg>
            {wishlistItems.length > 0 && <span className="cart-count">{wishlistItems.length}</span>}
          </Link>
        )}
        {user && (
          <Link to="/cart" className={`navbar-icon-btn cart-link ${bounce ? 'bounce' : ''}`} aria-label="장바구니">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 7H6M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
            </svg>
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </Link>
        )}
        {user ? (
          <div className="navbar-user-group">
            <span className="navbar-user">{user.name}님</span>
            <button onClick={handleLogout}>로그아웃</button>
          </div>
        ) : (
          <Link to="/login" className="navbar-auth-btn">로그인 · 가입</Link>
        )}
      </div>
    </header>
  );
}
