import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';

export default function WishlistButton({ productId, className = '' }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { isWishlisted, toggle } = useWishlist();
  const active = Boolean(user) && isWishlisted(productId);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    toggle(productId);
  };

  return (
    <button
      type="button"
      className={`wishlist-btn ${active ? 'active' : ''} ${className}`}
      onClick={handleClick}
      aria-label={active ? '찜 해제' : '찜하기'}
      aria-pressed={active}
    >
      <svg viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
        <path d="M12 21c-4.5-3.5-9-7-9-11.5C3 6 5.5 4 8 4c1.7 0 3.2 1 4 2.5C12.8 5 14.3 4 16 4c2.5 0 5 2 5 5.5C21 14 16.5 17.5 12 21z" />
      </svg>
    </button>
  );
}
