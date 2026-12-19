import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product } from '../data/catalog';

export interface CartItem {
  key: string;
  product: Product;
  sizeLabel: 'Classic' | 'Grand' | 'Royal';
  unitPrice: number;
  quantity: number;
  ribbonColor: string;
  giftNote?: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: Omit<CartItem, 'key'>) => void;
  removeItem: (key: string) => void;
  updateQty: (key: string, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  freeDeliveryThreshold: number;
}

const STORAGE_KEY = 'rosella_dubai_cart_v1';
const FREE_DELIVERY_AED = 850;

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items]);

  const addItem = (incoming: Omit<CartItem, 'key'>) => {
    const key = `${incoming.product.id}-${incoming.sizeLabel}-${incoming.ribbonColor}-${incoming.giftNote || ''}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + incoming.quantity } : i
        );
      }
      return [...prev, { ...incoming, key }];
    });
    setIsOpen(true);
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const updateQty = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        toggleCart: () => setIsOpen((v) => !v),
        addItem,
        removeItem,
        updateQty,
        clearCart,
        totalItems,
        subtotal,
        freeDeliveryThreshold: FREE_DELIVERY_AED,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
};
