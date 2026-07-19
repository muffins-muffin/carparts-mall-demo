import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import * as cartApi from '../api/cartApi';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) {
      setCart(null);
      return;
    }
    setLoading(true);
    try {
      const data = await cartApi.getCart();
      setCart(data.cart);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addItem = useCallback(async (productId, quantity = 1) => {
    const data = await cartApi.addCartItem(productId, quantity);
    setCart(data.cart);
  }, []);

  const updateItem = useCallback(async (productId, quantity) => {
    const data = await cartApi.updateCartItem(productId, quantity);
    setCart(data.cart);
  }, []);

  const removeItem = useCallback(async (productId) => {
    const data = await cartApi.removeCartItem(productId);
    setCart(data.cart);
  }, []);

  const clear = useCallback(async () => {
    const data = await cartApi.clearCart();
    setCart(data.cart);
  }, []);

  const items = cart?.items || [];
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalAmount = items.reduce((sum, i) => sum + i.quantity * i.product.price, 0);

  return (
    <CartContext.Provider
      value={{ cart, items, loading, totalItems, totalAmount, addItem, updateItem, removeItem, clear, refresh }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
