import { Link } from 'react-router';
import heroDetail from '../assets/hero-detail.webp';
import hero from '../assets/hero.webp';

export default function Hero() {
  return (
    <section className="wrap hero">
      <div className="hero-image">
        <img src={hero} alt="A glass cup of black coffee casting a long shadow" fetchPriority="high" />
      </div>
      <h1 className="hero-title">
        Good coffee starts with <em>good gear.</em>
      </h1>
      <img className="hero-detail" src={heroDetail} alt="Ground coffee in a paper filter" />
      <div className="hero-copy">
        <p>
          Grinders, kettles, mugs and freshly roasted beans, picked by people who
          care about the first cup of the day.
        </p>
        <div className="hero-actions">
          <Link to="/#products" className="button">Shop the collection</Link>
          <Link to="/reviews" className="text-link">Read reviews</Link>
        </div>
      </div>
    </section>
  );
}
