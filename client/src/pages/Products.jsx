import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'Error fetching products');
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="container animate-fade-in">
      <h2>All Products</h2>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: 'var(--danger-color)' }}>{error}</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          {products.map((product) => (
            <div key={product._id} className="card" style={{ padding: '1rem' }}>
              <Link to={`/product/${product._id}`}>
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '200px', objectFit: 'cover', marginBottom: '1rem', borderRadius: 'var(--radius-md)' }} />
              </Link>
              <Link to={`/product/${product._id}`}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{product.name}</h3>
              </Link>
              <p style={{ color: 'var(--text-secondary)' }}>${product.price}</p>
              <Link to={`/product/${product._id}`} className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', textAlign: 'center' }}>View Details</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
