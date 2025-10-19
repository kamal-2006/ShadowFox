import React, { useState } from 'react';
import { FaClock, FaTag, FaArrowRight } from 'react-icons/fa';
import './News.css';

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const newsArticles = [
    {
      id: 1,
      title: '🏆 RCB ARE IPL 2025 CHAMPIONS! 🏆',
      excerpt: 'HISTORY MADE! Royal Challengers Bangalore defeat Sunrisers Hyderabad in a thrilling final to win their first-ever IPL title! Ee Sala Cup Namde finally came true!',
      category: 'team',
      date: '2025-05-26',
      image: '�',
      featured: true
    },
    {
      id: 2,
      title: 'Virat Kohli: The Journey to Glory',
      excerpt: 'After 17 years, the King finally gets his crown! Virat Kohli\'s emotional post-match speech brings tears to millions.',
      category: 'players',
      date: '2025-05-27',
      image: '😭'
    },
    {
      id: 3,
      title: 'Bangalore Erupts in Celebration',
      excerpt: 'Millions of RCB fans flood the streets of Bangalore celebrating the historic IPL 2025 championship victory!',
      category: 'events',
      date: '2025-05-27',
      image: '�'
    },
    {
      id: 4,
      title: 'Championship Parade Announced',
      excerpt: 'RCB to hold victory parade in Bangalore on June 1st. Fans invited to celebrate with the champions!',
      category: 'events',
      date: '2025-05-28',
      image: '🏆'
    },
    {
      id: 5,
      title: 'Faf du Plessis: Captain Fantastic',
      excerpt: 'The South African\'s leadership and tactical brilliance key to RCB\'s maiden IPL triumph.',
      category: 'players',
      date: '2025-05-26',
      image: '🦅'
    },
    {
      id: 6,
      title: 'Maxwell\'s Prophecy Comes True',
      excerpt: '"This Could Be Our Year" - Glenn Maxwell\'s prediction from January becomes reality as RCB clinch the title.',
      category: 'players',
      date: '2025-05-26',
      image: '💪'
    },
    {
      id: 7,
      title: 'The Final That Had Everything',
      excerpt: 'A comprehensive look at the thrilling IPL 2025 Final where RCB defeated SRH by 4 runs in Mumbai.',
      category: 'team',
      date: '2025-05-26',
      image: '⚡'
    },
    {
      id: 9,
      title: 'Pre-Season Training Paid Off',
      excerpt: 'How RCB\'s intensive pre-season camp in Dubai laid the foundation for championship success.',
      category: 'team',
      date: '2025-05-28',
      image: '✈️'
    }
  ];

  const categories = [
    { value: 'all', label: 'All News' },
    { value: 'squad', label: 'Squad Updates' },
    { value: 'players', label: 'Player News' },
    { value: 'team', label: 'Team News' },
    { value: 'events', label: 'Events' }
  ];

  const filteredNews = selectedCategory === 'all' 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory);

  const featuredNews = newsArticles.find(article => article.featured);

  return (
    <div className="news-page">
      <div className="news-header">
        <h1 className="page-title">Latest News</h1>
        <p className="page-subtitle">Stay updated with all things RCB</p>
      </div>

      <div className="container">
        {/* Featured News */}
        {featuredNews && selectedCategory === 'all' && (
          <div className="featured-news fade-in">
            <div className="featured-badge">Featured</div>
            <div className="featured-content">
              <div className="featured-icon">{featuredNews.image}</div>
              <div className="featured-text">
                <div className="news-meta">
                  <span className="news-category">
                    <FaTag /> {featuredNews.category}
                  </span>
                  <span className="news-date">
                    <FaClock /> {new Date(featuredNews.date).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
                <h2 className="featured-title">{featuredNews.title}</h2>
                <p className="featured-excerpt">{featuredNews.excerpt}</p>
                <button className="read-more-btn">
                  Read Full Story <FaArrowRight />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category.value}
              className={`category-btn ${selectedCategory === category.value ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="news-grid">
          {filteredNews.map((article) => (
            <div key={article.id} className="news-card fade-in">
              <div className="news-card-icon">{article.image}</div>
              
              <div className="news-card-content">
                <div className="news-meta">
                  <span className="news-category">
                    <FaTag /> {article.category}
                  </span>
                  <span className="news-date">
                    <FaClock /> {new Date(article.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>

                <h3 className="news-title">{article.title}</h3>
                <p className="news-excerpt">{article.excerpt}</p>

                <button className="news-read-more">
                  Read More <FaArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="no-news">
            <p>No news articles found in this category</p>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="newsletter-section">
          <div className="newsletter-card">
            <h2>Never Miss an Update</h2>
            <p>Subscribe to our newsletter for the latest RCB news, match updates, and exclusive content</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email address" />
              <button className="subscribe-btn">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
