import { Link } from 'react-router';
import banner from '../assets/banner.webp';
import Reveal from './Reveal';

export default function PromoBanner() {
  return (
    <section className="banner">
      <img src={banner} alt="" loading="lazy" />
      <Reveal className="wrap banner-body">
        <h2 className="title-xl">Roasted every week, shipped free.</h2>
        <div>
          <p className="mb-4">
            Our beans are roasted weekly, and every order ships free with 30 days
            to change your mind.
          </p>
          <Link to="/?category=Coffee#products" className="button button-gold">
            Shop coffee
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
