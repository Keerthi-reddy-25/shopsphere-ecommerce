import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'Error fetching product');
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    addToCart({
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      qty: 1
    });
    navigate('/cart');
  };

  return (
    <div className="container animate-fade-in">
      <button onClick={() => navigate(-1)} className="btn" style={{ marginBottom: '1rem', backgroundColor: '#e5e7eb' }}>Go Back</button>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: 'var(--danger-color)' }}>{error}</p>
      ) : (
        <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
             <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: 'var(--radius-lg)' }} />
          </div>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{product.name}</h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '1rem' }}>${product.price}</p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{product.description}</p>
            
            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                <span>Price:</span>
                <strong>${product.price}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <span>Status:</span>
                <strong>{product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}</strong>
              </div>
              <button 
                onClick={addToCartHandler}
                disabled={product.countInStock === 0}
                className="btn btn-primary" 
                style={{ width: '100%' }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
