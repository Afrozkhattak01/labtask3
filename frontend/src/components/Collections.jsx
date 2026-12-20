import { useState } from 'react';
import { Link } from 'react-router';
import ProductImage from './ProductImage';
import Reveal from './Reveal';

export default function Collections({ products }) {
  const categories = [...new Set(products.map((p) => p.category))];
  const [active, setActive] = useState(categories[0]);

  return (
    <section id="collections" className="wrap section collections-grid">
      <Reveal>
        <h2 className="title-lg">Shop by collection</h2>
        <ul className="collections-list">
          {categories.map((category) => {
            const count = products.filter((p) => p.category === category).length;
            return (
              <li key={category}>
                <Link
                  to={`/?category=${encodeURIComponent(category)}#products`}
                  onMouseEnter={() => setActive(category)}
                  onFocus={() => setActive(category)}
                >
                  {category}
                  <small>{count} {count === 1 ? 'product' : 'products'}</small>
                </Link>
              </li>
            );
          })}
        </ul>
      </Reveal>
      <div className="collections-preview">
        {categories.map((category) => (
          <ProductImage
            key={category}
            product={products.find((p) => p.category === category)}
            className={category === active ? 'is-active' : ''}
          />
        ))}
      </div>
    </section>
  );
}
