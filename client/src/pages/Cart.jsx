import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart } = useCart();
  const { cartItems } = cart;

  return (
    <div className="container animate-fade-in">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <div style={{ marginTop: '2rem' }}>
          Your cart is empty. <Link to="/products" style={{ color: 'var(--primary-color)' }}>Go back to shopping</Link>
        </div>
      ) : (
        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cartItems.map((item) => (
            <div key={item.product} className="card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                <div>
                  <h3><Link to={`/product/${item.product}`}>{item.name}</Link></h3>
                  <p style={{ color: 'var(--text-secondary)' }}>${item.price} x {item.qty}</p>
                </div>
              </div>
              <button onClick={() => removeFromCart(item.product)} className="btn" style={{ backgroundColor: 'var(--danger-color)', color: 'white' }}>Remove</button>
            </div>
          ))}
          <div style={{ alignSelf: 'flex-end', marginTop: '1rem' }}>
            <h3>Total: ${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</h3>
            <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
