import { productImages } from '../lib/productImages';

/** Decorative: the product's name is always written next to it. */
export default function ProductImage({ product, className = '' }) {
  const photo = productImages[product.name];

  if (photo) {
    return (
      <img className={`product-image ${className}`} src={photo} alt="" loading="lazy" />
    );
  }
  return (
    <div
      className={`product-image ${className}`}
      style={{ background: product.color ?? '#D6B889' }}
      aria-hidden="true"
    >
      {product.emoji ?? '☕'}
    </div>
  );
}
