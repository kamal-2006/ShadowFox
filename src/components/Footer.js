import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Royal Challengers Bangalore</h3>
          <p>Play Bold. Dream Big. Win Together.</p>
          <p className="tagline">Ee Sala Cup Namde! 🏆</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/team">Team</Link>
          <Link to="/players">Players</Link>
          <Link to="/matches">Matches</Link>
        </div>

        <div className="footer-section">
          <h4>Engage</h4>
          <Link to="/news">Latest News</Link>
          <Link to="/fanzone">Fan Zone</Link>
          <a href="#store">Official Store</a>
          <a href="#tickets">Buy Tickets</a>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Royal Challengers Bangalore. All rights reserved.</p>
        <p className="made-with">
          Made with <FaHeart className="heart-icon" /> by ShadowFox Intern
        </p>
      </div>
    </footer>
  );
};

export default Footer;
