import { Link } from 'react-router-dom';
import { ShoppingCart, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="navbar glass">
      <div className="container">
        <Link to="/" className="nav-brand">ShopSphere</Link>
        <nav className="nav-links">
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/cart" className="nav-link">
            <ShoppingCart size={20} />
            <span>Cart</span>
          </Link>
          <Link to="/login" className="nav-link">
            <User size={20} />
            <span>Sign In</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
