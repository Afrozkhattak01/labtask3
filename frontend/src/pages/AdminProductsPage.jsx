import { useState } from 'react';
import FormError from '../components/FormError';
import ProductForm from '../components/ProductForm';
import ProductImage from '../components/ProductImage';
import { useStore } from '../context/StoreContext';
import { money } from '../lib/format';

export default function AdminProductsPage() {
  const { products, loading, deleteProduct } = useStore();
  const [editing, setEditing] = useState(null); // null, 'new' or a product
  const [error, setError] = useState('');

  function edit(target) {
    setEditing(target);
    window.scrollTo({ top: 0 });
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete ${product.name}? This can't be undone.`)) return;
    setError('');
    try {
      await deleteProduct(product.id);
      if (editing?.id === product.id) setEditing(null);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <div className="products-head">
        <h1 className="title-xl">Products</h1>
        {!editing && (
          <button type="button" className="button" onClick={() => edit('new')}>
            Add product
          </button>
        )}
      </div>
      {editing && (
        <ProductForm
          key={editing.id ?? 'new'}
          product={editing === 'new' ? undefined : editing}
          onDone={() => setEditing(null)}
        />
      )}
      <FormError message={error} />
      {loading && <p className="muted">Loading products…</p>}
      <ul className="cart-list">
        {products.map((product) => (
          <li key={product.id} className="cart-item admin-item">
            <ProductImage product={product} />
            <div>
              <h2 className="title-sm">{product.name}</h2>
              <span className="muted">{product.category}</span>
              <div className="cart-item-controls">
                <button type="button" className="text-link" aria-label={`Edit ${product.name}`} onClick={() => edit(product)}>
                  Edit
                </button>
                <button type="button" className="text-link" aria-label={`Delete ${product.name}`} onClick={() => handleDelete(product)}>
                  Delete
                </button>
              </div>
            </div>
            <span className="price">{money(product.price)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
