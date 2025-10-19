import React from 'react';
import { Link } from 'react-router-dom';
import { FaTrophy, FaUsers, FaCalendar, FaFire } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const stats = [
    { icon: <FaTrophy />, value: '1', label: 'IPL CHAMPIONSHIPS! 🎉', color: 'gold' },
    { icon: <FaUsers />, value: '25+', label: 'Squad Players', color: 'red' },
    { icon: <FaCalendar />, value: '17', label: 'Seasons Played', color: 'gold' },
    { icon: <FaFire />, value: '287', label: 'Sixes in 2025', color: 'red' },
  ];

  const highlights = [
    {
      title: '🏆 IPL 2025 CHAMPIONS!',
      description: 'Finally! RCB wins their first IPL title - Ee Sala Cup Namde became reality!',
      image: '👑'
    },
    {
      title: 'Passionate Fanbase',
      description: 'Million+ fans supported us through the journey to glory',
      image: '❤️'
    },
    {
      title: 'Chinnaswamy Stadium',
      description: 'Our fortress that witnessed historic victories',
      image: '🏟️'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content fade-in">
          <h1 className="hero-title">
            <span className="hero-subtitle">Welcome to</span>
            Royal Challengers Bangalore
          </h1>
          <p className="hero-tagline">Play Bold. Dream Big. Win Together.</p>
          <p className="hero-slogan">Ee Sala Cup Namde! 🏆</p>
          <div className="hero-buttons">
            <Link to="/players" className="btn-primary">Meet The Squad</Link>
            <Link to="/matches" className="btn-secondary">View Fixtures</Link>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <span>Scroll Down</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <h2 className="section-title">RCB By Numbers</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className={`stat-card ${stat.color}`}>
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="highlights-section">
        <div className="container">
          <h2 className="section-title">What Makes RCB Special</h2>
          <div className="highlights-grid">
            {highlights.map((highlight, index) => (
              <div key={index} className="highlight-card">
                <div className="highlight-icon">{highlight.image}</div>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Update Section */}
      <section className="update-section">
        <div className="container">
          <div className="update-card">
            <h2>🏆 WE ARE THE CHAMPIONS! 🏆</h2>
            <p className="update-text">
              � HISTORY MADE! Royal Challengers Bangalore are the IPL 2025 CHAMPIONS! After 17 years of passion, dedication, and unwavering support - Ee Sala Cup Namde finally came true! Thank you to all our incredible fans! 🔴❤️
            </p>
            <Link to="/matches" className="btn-primary">Relive The Victory</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Join the Champion RCB Family</h2>
          <p>Be part of the IPL 2025 Champions' incredible fanbase</p>
          <div className="cta-buttons">
            <Link to="/fanzone" className="btn-primary">Fan Zone</Link>
            <Link to="/team" className="btn-secondary">Explore Team</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
