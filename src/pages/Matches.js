import React, { useState } from 'react';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaTrophy } from 'react-icons/fa';
import './Matches.css';

const Matches = () => {
  const [activeTab, setActiveTab] = useState('recent');

  const upcomingMatches = [
    {
      date: '2026-03-22',
      time: '19:30 IST',
      opponent: 'Mumbai Indians',
      opponentLogo: '🔵',
      venue: 'M. Chinnaswamy Stadium, Bangalore',
      matchType: 'League Match - IPL 2026'
    },
    {
      date: '2026-03-26',
      time: '15:30 IST',
      opponent: 'Chennai Super Kings',
      opponentLogo: '🟡',
      venue: 'MA Chidambaram Stadium, Chennai',
      matchType: 'League Match - IPL 2026'
    },
    {
      date: '2026-03-30',
      time: '19:30 IST',
      opponent: 'Kolkata Knight Riders',
      opponentLogo: '🟣',
      venue: 'Eden Gardens, Kolkata',
      matchType: 'League Match - IPL 2026'
    },
    {
      date: '2026-04-03',
      time: '19:30 IST',
      opponent: 'Delhi Capitals',
      opponentLogo: '🔴',
      venue: 'M. Chinnaswamy Stadium, Bangalore',
      matchType: 'League Match - IPL 2026'
    }
  ];

  const recentMatches = [
    {
      date: '2025-05-26',
      opponent: 'Sunrisers Hyderabad',
      opponentLogo: '🧡',
      rcbScore: '192/5',
      oppScore: '188/8',
      result: 'Won',
      venue: 'Wankhede Stadium, Mumbai',
      margin: 'by 4 runs',
      matchType: '🏆 IPL 2025 FINAL - CHAMPIONS! 🏆'
    },
    {
      date: '2025-05-24',
      opponent: 'Mumbai Indians',
      opponentLogo: '🔵',
      rcbScore: '201/6',
      oppScore: '198/9',
      result: 'Won',
      venue: 'Eden Gardens, Kolkata',
      margin: 'by 3 runs',
      matchType: 'Qualifier 2'
    },
    {
      date: '2025-05-21',
      opponent: 'Rajasthan Royals',
      opponentLogo: '💙',
      rcbScore: '178/7',
      oppScore: '182/4',
      result: 'Lost',
      venue: 'MA Chidambaram Stadium, Chennai',
      margin: 'by 6 wickets',
      matchType: 'Qualifier 1'
    },
    {
      date: '2025-05-15',
      opponent: 'Gujarat Titans',
      opponentLogo: '⚫',
      rcbScore: '225/4',
      oppScore: '198/8',
      result: 'Won',
      venue: 'M. Chinnaswamy Stadium, Bangalore',
      margin: 'by 27 runs',
      matchType: 'League Match'
    },
    {
      date: '2025-05-10',
      opponent: 'Chennai Super Kings',
      opponentLogo: '🟡',
      rcbScore: '195/6',
      oppScore: '191/9',
      result: 'Won',
      venue: 'M. Chinnaswamy Stadium, Bangalore',
      margin: 'by 4 runs',
      matchType: 'League Match'
    },
    {
      date: '2025-05-05',
      opponent: 'Kolkata Knight Riders',
      opponentLogo: '🟣',
      rcbScore: '182/5',
      oppScore: '178/7',
      result: 'Won',
      venue: 'Eden Gardens, Kolkata',
      margin: 'by 4 runs',
      matchType: 'League Match'
    }
  ];

  return (
    <div className="matches-page">
      <div className="matches-header">
        <h1 className="page-title">Match Schedule</h1>
        <p className="page-subtitle">Follow RCB's journey in the IPL season</p>
      </div>

      <div className="container">
        {/* Tab Navigation */}
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            <FaCalendarAlt /> Upcoming Matches
          </button>
          <button
            className={`tab-btn ${activeTab === 'recent' ? 'active' : ''}`}
            onClick={() => setActiveTab('recent')}
          >
            <FaTrophy /> Recent Results
          </button>
        </div>

        {/* Upcoming Matches */}
        {activeTab === 'upcoming' && (
          <div className="matches-section fade-in">
            <div className="matches-list">
              {upcomingMatches.map((match, index) => (
                <div key={index} className="match-card upcoming">
                  <div className="match-card-header">
                    <span className="match-type">{match.matchType}</span>
                    <span className="match-status upcoming-badge">Upcoming</span>
                  </div>

                  <div className="match-teams">
                    <div className="team rcb">
                      <div className="team-logo">🔴</div>
                      <div className="team-name">RCB</div>
                    </div>

                    <div className="vs-section">
                      <span className="vs-text">VS</span>
                    </div>

                    <div className="team opponent">
                      <div className="team-logo">{match.opponentLogo}</div>
                      <div className="team-name">{match.opponent}</div>
                    </div>
                  </div>

                  <div className="match-details">
                    <div className="detail-item">
                      <FaCalendarAlt className="detail-icon" />
                      <span>{new Date(match.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                    <div className="detail-item">
                      <FaClock className="detail-icon" />
                      <span>{match.time}</span>
                    </div>
                    <div className="detail-item">
                      <FaMapMarkerAlt className="detail-icon" />
                      <span>{match.venue}</span>
                    </div>
                  </div>

                  <button className="match-btn">Set Reminder</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Matches */}
        {activeTab === 'recent' && (
          <div className="matches-section fade-in">
            <div className="matches-list">
              {recentMatches.map((match, index) => (
                <div key={index} className={`match-card recent ${match.result.toLowerCase()}`}>
                  <div className="match-card-header">
                    <span className="match-date">
                      {new Date(match.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </span>
                    <span className={`match-status ${match.result.toLowerCase()}`}>
                      {match.result === 'Won' ? '✓ Won' : '✗ Lost'}
                    </span>
                  </div>

                  <div className="match-teams">
                    <div className="team rcb">
                      <div className="team-logo">🔴</div>
                      <div className="team-name">RCB</div>
                      <div className="team-score">{match.rcbScore}</div>
                    </div>

                    <div className="vs-section">
                      <span className="vs-text">VS</span>
                    </div>

                    <div className="team opponent">
                      <div className="team-logo">{match.opponentLogo}</div>
                      <div className="team-name">{match.opponent}</div>
                      <div className="team-score">{match.oppScore}</div>
                    </div>
                  </div>

                  <div className="match-result">
                    {match.matchType && (
                      <p className="match-type-badge">{match.matchType}</p>
                    )}
                    <p className="result-text">
                      {match.result === 'Won' ? 'RCB Won' : 'RCB Lost'} {match.margin}
                    </p>
                    <p className="venue-text">
                      <FaMapMarkerAlt /> {match.venue}
                    </p>
                  </div>

                  <button className="match-btn">View Scorecard</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Championship Banner */}
        <div className="live-match-banner championship-banner">
          <div className="pulse-dot"></div>
          <span>🏆 IPL 2025 CHAMPIONS! Next season starts March 2026 🏆</span>
        </div>
      </div>
    </div>
  );
};

export default Matches;
