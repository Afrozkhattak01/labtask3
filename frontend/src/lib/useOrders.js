import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

/** Loads orders with one of the api functions that take a token. */
export function useOrders(getOrders) {
  const { withToken } = useAuth();
  const [orders, setOrders] = useState(null); // null while loading
  const [error, setError] = useState('');

  useEffect(() => {
    let current = true;
    withToken(getOrders)
      .then((loaded) => current && setOrders(loaded))
      .catch((e) => current && setError(e.message));
    return () => {
      current = false;
    };
  }, [getOrders]);

  return { orders, error };
}
