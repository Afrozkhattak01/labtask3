import { createContext, useContext, useEffect, useState } from 'react';
import * as api from '../lib/api';
import { useAuth } from './AuthContext';

const StoreContext = createContext(null);

export const useStore = () => useContext(StoreContext);

export function StoreProvider({ children }) {
  const { withToken } = useAuth();
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.getProducts(), api.getReviews()])
      .then(([loadedProducts, loadedReviews]) => {
        setProducts(loadedProducts);
        setReviews(loadedReviews);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function addReview(review) {
    const saved = await api.createReview(review);
    const product = products.find((p) => p.id === saved.productId) ?? null;
    setReviews((current) => [{ ...saved, product }, ...current]);
  }

  // Adds a product when there is no id. Only an admin is allowed to.
  async function saveProduct(id, details) {
    const saved = await withToken((token) =>
      id
        ? api.updateProduct(id, details, token)
        : api.createProduct(details, token),
    );
    setProducts((current) =>
      id
        ? current.map((product) => (product.id === id ? saved : product))
        : [...current, saved],
    );
  }

  async function deleteProduct(id) {
    await withToken((token) => api.deleteProduct(id, token));
    setProducts((current) => current.filter((product) => product.id !== id));
    // The database keeps the reviews, but no longer links them to a product.
    setReviews((current) =>
      current.map((review) =>
        review.productId === id
          ? { ...review, productId: null, product: null }
          : review,
      ),
    );
  }

  const value = {
    products,
    reviews,
    loading,
    error,
    addReview,
    saveProduct,
    deleteProduct,
  };

  return <StoreContext value={value}>{children}</StoreContext>;
}
