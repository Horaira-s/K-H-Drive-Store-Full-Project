
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('kh_cart') || '[]');
    } catch (error) {
      console.error('Failed to load cart:', error);
      return [];
    }
  });

  // Save cart items in local storage
  useEffect(() => {
    localStorage.setItem('kh_cart', JSON.stringify(items));
  }, [items]);

  // Add product to cart
  const add = (product) => {
    setItems((oldItems) => {
      const found = oldItems.find(
        (item) => item._id === product._id
      );

      if (found) {
        return oldItems.map((item) =>
          item._id === product._id
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, 20)
              }
            : item
        );
      }

      return [...oldItems, { ...product, quantity: 1 }];
    });
  };

  // Remove product
  const remove = (id) => {
    setItems((oldItems) =>
      oldItems.filter((item) => item._id !== id)
    );
  };

  // Update quantity
  const setQty = (id, quantity) => {
    setItems((oldItems) =>
      oldItems.map((item) =>
        item._id === id
          ? {
              ...item,
              quantity: Math.max(
                1,
                Math.min(20, Number(quantity) || 1)
              )
            }
          : item
      )
    );
  };

  // Clear cart
  const clear = () => {
    setItems([]);
  };

  // Calculate total
  const total = useMemo(() => {
    return items.reduce(
      (sum, product) =>
        sum +
        (product.discountPrice ?? product.price) *
          product.quantity,
      0
    );
  }, [items]);

  const count = items.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        add,
        remove,
        setQty,
        clear,
        total,
        count
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
