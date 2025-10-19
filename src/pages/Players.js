import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import './Players.css';

const Players = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const players = [
    {
      name: 'Virat Kohli',
      role: 'Batsman',
      category: 'batsman',
      jersey: '18',
      matches: '223',
      runs: '7263',
      average: '37.25',
      strikeRate: '130.02',
      image: '👑',
      country: '🇮🇳'
    },
    {
      name: 'Faf du Plessis',
      role: 'Batsman',
      category: 'batsman',
      jersey: '7',
      matches: '98',
      runs: '2935',
      average: '32.61',
      strikeRate: '127.87',
      image: '🦅',
      country: '🇿🇦'
    },
    {
      name: 'Glenn Maxwell',
      role: 'All-Rounder',
      category: 'allrounder',
      jersey: '32',
      matches: '123',
      runs: '2263',
      wickets: '23',
      average: '23.38',
      strikeRate: '154.67',
      image: '⚡',
      country: '🇦🇺'
    },
    {
      name: 'Mohammed Siraj',
      role: 'Bowler',
      category: 'bowler',
      jersey: '13',
      matches: '93',
      wickets: '93',
      economy: '8.76',
      average: '30.86',
      strikeRate: '21.15',
      image: '🎯',
      country: '🇮🇳'
    },
    {
      name: 'Dinesh Karthik',
      role: 'Wicket-Keeper',
      category: 'wicketkeeper',
      jersey: '1',
      matches: '345',
      runs: '4842',
      average: '25.48',
      strikeRate: '135.36',
      image: '🧤',
      country: '🇮🇳'
    },
    {
      name: 'Wanindu Hasaranga',
      role: 'All-Rounder',
      category: 'allrounder',
      jersey: '4',
      matches: '28',
      wickets: '43',
      economy: '7.28',
      runs: '412',
      strikeRate: '168.85',
      image: '🌟',
      country: '🇱🇰'
    },
    {
      name: 'Josh Hazlewood',
      role: 'Bowler',
      category: 'bowler',
      jersey: '8',
      matches: '12',
      wickets: '12',
      economy: '7.76',
      average: '27.00',
      strikeRate: '20.83',
      image: '🔥',
      country: '🇦🇺'
    },
    {
      name: 'Rajat Patidar',
      role: 'Batsman',
      category: 'batsman',
      jersey: '21',
      matches: '23',
      runs: '624',
      average: '28.36',
      strikeRate: '152.55',
      image: '💪',
      country: '🇮🇳'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Players' },
    { value: 'batsman', label: 'Batsmen' },
    { value: 'bowler', label: 'Bowlers' },
    { value: 'allrounder', label: 'All-Rounders' },
    { value: 'wicketkeeper', label: 'Wicket-Keepers' }
  ];

  const filteredPlayers = players.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || player.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="players-page">
      <div className="players-header">
        <h1 className="page-title">RCB Squad</h1>
        <p className="page-subtitle">Meet the warriors who play bold for Royal Challengers Bangalore</p>
      </div>

      <div className="container">
        {/* Search and Filter */}
        <div className="search-filter-section">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search players..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-buttons">
            {categories.map(category => (
              <button
                key={category.value}
                className={`filter-btn ${selectedCategory === category.value ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.value)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Players Grid */}
        <div className="players-grid">
          {filteredPlayers.map((player, index) => (
            <div key={index} className="player-card fade-in">
              <div className="player-card-header">
                <div className="player-jersey">{player.jersey}</div>
                <div className="player-country">{player.country}</div>
              </div>
              
              <div className="player-avatar">
                <div className="avatar-icon">{player.image}</div>
              </div>

              <div className="player-info">
                <h3 className="player-name">{player.name}</h3>
                <p className="player-role">{player.role}</p>
              </div>

              <div className="player-stats">
                <div className="stat-item">
                  <span className="stat-label">Matches</span>
                  <span className="stat-value">{player.matches}</span>
                </div>
                {player.runs && (
                  <div className="stat-item">
                    <span className="stat-label">Runs</span>
                    <span className="stat-value">{player.runs}</span>
                  </div>
                )}
                {player.wickets && (
                  <div className="stat-item">
                    <span className="stat-label">Wickets</span>
                    <span className="stat-value">{player.wickets}</span>
                  </div>
                )}
                <div className="stat-item">
                  <span className="stat-label">
                    {player.economy ? 'Economy' : 'Strike Rate'}
                  </span>
                  <span className="stat-value">
                    {player.economy || player.strikeRate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPlayers.length === 0 && (
          <div className="no-results">
            <p>No players found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Players;
