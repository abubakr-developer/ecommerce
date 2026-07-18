import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartContext = createContext();
const STORAGE_KEY = "foundry_cart_v1";

const loadInitialState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, quantity } = action.payload;
      const existing = state.find((i) => i._id === product._id);
      if (existing) {
        return state.map((i) =>
          i._id === product._id
            ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock) }
            : i
        );
      }
      return [...state, { ...product, quantity: Math.min(quantity, product.stock) }];
    }
    case "REMOVE_ITEM":
      return state.filter((i) => i._id !== action.payload.id);
    case "UPDATE_QUANTITY":
      return state.map((i) =>
        i._id === action.payload.id
          ? { ...i, quantity: Math.max(1, Math.min(action.payload.quantity, i.stock)) }
          : i
      );
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product, quantity = 1) => dispatch({ type: "ADD_ITEM", payload: { product, quantity } });
  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: { id } });
  const updateQuantity = (id, quantity) => dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const { itemCount, subtotal } = useMemo(() => {
    return items.reduce(
      (acc, i) => {
        acc.itemCount += i.quantity;
        acc.subtotal += i.quantity * i.price;
        return acc;
      },
      { itemCount: 0, subtotal: 0 }
    );
  }, [items]);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, itemCount, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
