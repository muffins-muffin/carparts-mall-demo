import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import * as wishlistApi from '../api/wishlistApi';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      const data = await wishlistApi.getWishlist();
      setItems(data.items);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const productIds = useMemo(() => new Set(items.map((i) => i.productId)), [items]);

  const isWishlisted = useCallback((productId) => productIds.has(productId), [productIds]);

  const toggle = useCallback(
    async (productId) => {
      if (productIds.has(productId)) {
        const data = await wishlistApi.removeWishlistItem(productId);
        setItems(data.items);
      } else {
        const data = await wishlistApi.addWishlistItem(productId);
        setItems(data.items);
      }
    },
    [productIds]
  );

  return (
    <WishlistContext.Provider value={{ items, loading, isWishlisted, toggle, refresh }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
