import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="container animate-fade-in">
      <section className="hero" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to ShopSphere</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Discover the latest trends in technology, fashion, and more.
        </p>
        <Link to="/products" className="btn btn-primary">
          Shop Now <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
        </Link>
      </section>
    </div>
  );
};

export default Home;
