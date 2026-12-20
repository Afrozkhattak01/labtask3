import { createContext, useContext, useEffect, useReducer } from 'react';
import { useStore } from './StoreContext';

const CART_KEY = 'brew-cart';
const MAX_QUANTITY = 99;
const CartContext = createContext(null);

export const useCart = () => useContext(CartContext);

const readCart = () => JSON.parse(localStorage.getItem(CART_KEY) ?? '{}');

// The cart is { [productId]: quantity }; names and prices come from the store.
function cartReducer(cart, action) {
  switch (action.type) {
    case 'add': {
      const quantity = (cart[action.id] ?? 0) + action.quantity;
      return { ...cart, [action.id]: Math.min(quantity, MAX_QUANTITY) };
    }
    case 'setQuantity':
      return { ...cart, [action.id]: action.quantity };
    case 'remove': {
      const rest = { ...cart };
      delete rest[action.id];
      return rest;
    }
    case 'clear':
      return {};
    case 'replace':
      return action.cart;
    default:
      throw new Error(`Unknown cart action: ${action.type}`);
  }
}

export function CartProvider({ children }) {
  const { products } = useStore();
  const [cart, dispatch] = useReducer(cartReducer, undefined, readCart);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  // Keeps the cart the same in every open tab.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === CART_KEY) {
        dispatch({ type: 'replace', cart: readCart() });
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const lines = products
    .filter((product) => cart[product.id])
    .map((product) => ({ product, quantity: cart[product.id] }));

  // Added up in cents to avoid floating point drift.
  const totalCents = lines.reduce(
    (sum, { product, quantity }) =>
      sum + Math.round(product.price * 100) * quantity,
    0,
  );

  const value = {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: totalCents / 100,
    addToCart: (id, quantity = 1) =>
      dispatch({ type: 'add', id, quantity }),
    setQuantity: (id, quantity) =>
      dispatch({ type: 'setQuantity', id, quantity }),
    removeFromCart: (id) => dispatch({ type: 'remove', id }),
    clearCart: () => dispatch({ type: 'clear' }),
  };

  return <CartContext value={value}>{children}</CartContext>;
}
