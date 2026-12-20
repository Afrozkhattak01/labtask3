import { useStore } from '../context/StoreContext';
import { useSubmit } from '../lib/useSubmit';
import Field from './Field';
import FormError from './FormError';

/** Adds a product, or edits the one it is given. */
export default function ProductForm({ product, onDone }) {
  const { products, saveProduct } = useStore();
  const categories = [...new Set(products.map((p) => p.category))];

  const { handleSubmit, error, busy } = useSubmit(async (fields) => {
    await saveProduct(product?.id, {
      name: fields.name,
      price: Number(fields.price),
      category: fields.category,
      description: fields.description || null,
      emoji: fields.emoji || null,
    });
    onDone();
  });

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2 className="title-sm mb-4">
        {product ? `Edit ${product.name}` : 'Add a product'}
      </h2>
      <div className="row g-4 mb-4">
        <Field className="col-md-8" id="p-name" label="Name" name="name" required maxLength={100} defaultValue={product?.name} />
        <Field className="col-md-4" id="p-price" label="Price ($)" name="price" type="number" min="0.01" max="99999999" step="0.01" required defaultValue={product && Number(product.price)} />
        <Field className="col-md-8" id="p-category" label="Collection" name="category" list="p-categories" required maxLength={50} defaultValue={product?.category} />
        <Field className="col-md-4" id="p-emoji" label="Emoji (shown if there is no photo)" name="emoji" maxLength={16} defaultValue={product?.emoji ?? ''} />
        <Field className="col-12" id="p-description" label="Description" name="description" maxLength={255} defaultValue={product?.description ?? ''} />
      </div>
      <datalist id="p-categories">
        {categories.map((category) => (
          <option key={category} value={category} />
        ))}
      </datalist>
      <FormError message={error} />
      <div className="hero-actions">
        <button type="submit" className="button" disabled={busy}>
          {product ? 'Save changes' : 'Add product'}
        </button>
        <button type="button" className="text-link" onClick={onDone}>Cancel</button>
      </div>
    </form>
  );
}
