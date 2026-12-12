import './Header.css';
import { Link } from 'react-router-dom';
import phone from '../../assets/phone.svg';

function Header() {
  return (
    <header className="header">
      <nav className="header__navbar" aria-label="Main navigation">
        <ul className="navbar__links">
          <li><Link className="navbar__HL" to="/">Home</Link></li>
          <li><Link className="navbar__HL" to="/about">About</Link></li>
          <li><Link className="navbar__HL" to="/gallery">Gallery</Link></li>
        </ul>
      </nav>
      <a className="header__call-btn" href="tel:4095291390">
        <img src={phone} alt="" className="header__call-logo" /> Call Now
      </a>
    </header>
  );
}

export default Header;
