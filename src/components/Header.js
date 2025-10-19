import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <div className="logo-icon">RCB</div>
          <div className="logo-text">
            <span className="logo-main">Royal Challengers</span>
            <span className="logo-sub">Bangalore</span>
          </div>
        </Link>

        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/')}`} onClick={closeMenu}>
            Home
          </Link>
          <Link to="/team" className={`nav-link ${isActive('/team')}`} onClick={closeMenu}>
            Team
          </Link>
          <Link to="/players" className={`nav-link ${isActive('/players')}`} onClick={closeMenu}>
            Players
          </Link>
          <Link to="/matches" className={`nav-link ${isActive('/matches')}`} onClick={closeMenu}>
            Matches
          </Link>
          <Link to="/news" className={`nav-link ${isActive('/news')}`} onClick={closeMenu}>
            News
          </Link>
          <Link to="/fanzone" className={`nav-link ${isActive('/fanzone')}`} onClick={closeMenu}>
            Fan Zone
          </Link>
        </nav>

        <div className="menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </header>
  );
};

export default Header;
