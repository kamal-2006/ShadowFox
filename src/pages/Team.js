import React from 'react';
import { FaTrophy, FaChartLine, FaHistory, FaAward } from 'react-icons/fa';
import './Team.css';

const Team = () => {
  const teamStats = [
    { label: 'IPL CHAMPIONSHIPS', value: '1 🏆', icon: '👑' },
    { label: 'Total Matches', value: '252', icon: '🏏' },
    { label: 'Matches Won', value: '128', icon: '✅' },
    { label: 'Win Percentage', value: '50.8%', icon: '📊' },
    { label: 'Orange Caps', value: '2', icon: '🧢' },
    { label: 'Purple Caps', value: '1', icon: '💜' }
  ];

  const achievements = [
    {
      year: '2025',
      title: '🏆 IPL CHAMPIONS! 🏆',
      description: 'FINALLY! RCB wins their first IPL title, defeating SRH in the final. Ee Sala Cup Namde became reality!',
      icon: '👑'
    },
    {
      year: '2016',
      title: 'Runners-Up',
      description: 'Historic season with Virat Kohli scoring 973 runs',
      icon: '🥈'
    },
    {
      year: '2011',
      title: 'Runners-Up',
      description: 'Second finals appearance with a star-studded lineup',
      icon: '🥈'
    },
    {
      year: '2009',
      title: 'Runners-Up',
      description: 'RCB reached the finals in their second season, led by Anil Kumble',
      icon: '🥈'
    },
    {
      year: '2016',
      title: 'Virat Kohli - Orange Cap',
      description: 'Record-breaking 973 runs in a single season',
      icon: '🧢'
    },
    {
      year: '2013',
      title: 'Chris Gayle - Orange Cap',
      description: 'Explosive batting display with 708 runs',
      icon: '🧢'
    },
    {
      year: '2022',
      title: 'Josh Hazlewood - Purple Cap',
      description: 'Exceptional bowling performance with 27 wickets',
      icon: '💜'
    }
  ];

  const timeline = [
    {
      year: '2008',
      event: 'RCB Foundation',
      description: 'Royal Challengers Bangalore was founded as one of the original IPL teams'
    },
    {
      year: '2009',
      event: 'First Finals',
      description: 'Reached the finals for the first time under Anil Kumble\'s captaincy'
    },
    {
      year: '2011-2013',
      event: 'The Gayle Storm',
      description: 'Chris Gayle era begins, bringing explosive entertainment'
    },
    {
      year: '2013',
      event: 'Virat Takes Charge',
      description: 'Virat Kohli became captain of RCB'
    },
    {
      year: '2016',
      event: 'Historic Season',
      description: 'Virat Kohli\'s record-breaking 973 runs, reached finals again'
    },
    {
      year: '2021',
      event: 'Faf du Plessis Joins',
      description: 'Former CSK captain joins RCB, bringing leadership experience'
    },
    {
      year: '2022-2024',
      event: 'Building for Glory',
      description: 'Balanced squad with focus on winning the elusive first title'
    },
    {
      year: '2025',
      event: '🏆 CHAMPIONS AT LAST! 🏆',
      description: 'The dream comes true! RCB wins IPL 2025, defeating SRH in a thrilling final. Ee Sala Cup Namde!'
    }
  ];

  const records = [
    {
      record: 'Highest Team Score',
      value: '263/5 vs PWI',
      year: '2013'
    },
    {
      record: 'Most Runs in a Season',
      value: '973 - Virat Kohli',
      year: '2016'
    },
    {
      record: 'Highest Individual Score',
      value: '175* - Chris Gayle',
      year: '2013'
    },
    {
      record: 'Best Bowling Figures',
      value: '5/8 - Harshal Patel',
      year: '2021'
    },
    {
      record: 'Most Sixes in an Innings',
      value: '17 - Chris Gayle',
      year: '2013'
    },
    {
      record: 'Fastest Fifty',
      value: '17 balls - KL Rahul',
      year: '2016'
    }
  ];

  return (
    <div className="team-page">
      <div className="team-header">
        <h1 className="page-title">Team RCB</h1>
        <p className="page-subtitle">Legacy, Pride, and the Pursuit of Glory</p>
      </div>

      <div className="container">
        {/* Team Stats */}
        <section className="stats-overview">
          <h2 className="section-title">
            <FaChartLine /> Team Statistics
          </h2>
          <div className="stats-grid">
            {teamStats.map((stat, index) => (
              <div key={index} className="stat-box fade-in">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="achievements-section">
          <h2 className="section-title">
            <FaAward /> Major Achievements
          </h2>
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-card fade-in">
                <div className="achievement-icon">{achievement.icon}</div>
                <div className="achievement-year">{achievement.year}</div>
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-desc">{achievement.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Records */}
        <section className="records-section">
          <h2 className="section-title">
            <FaTrophy /> Team Records
          </h2>
          <div className="records-grid">
            {records.map((record, index) => (
              <div key={index} className="record-card">
                <h3 className="record-title">{record.record}</h3>
                <p className="record-value">{record.value}</p>
                <span className="record-year">Year: {record.year}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="timeline-section">
          <h2 className="section-title">
            <FaHistory /> RCB Journey Through Years
          </h2>
          <div className="timeline">
            {timeline.map((item, index) => (
              <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <div className="timeline-year">{item.year}</div>
                  <h3 className="timeline-event">{item.event}</h3>
                  <p className="timeline-desc">{item.description}</p>
                </div>
                <div className="timeline-dot"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Team Philosophy */}
        <section className="philosophy-section">
          <div className="philosophy-card">
            <h2>Team Philosophy</h2>
            <div className="philosophy-content">
              <div className="philosophy-item">
                <h3>🎯 Play Bold</h3>
                <p>Aggressive cricket with fearless approach in every match</p>
              </div>
              <div className="philosophy-item">
                <h3>🤝 Team Spirit</h3>
                <p>Unity and camaraderie that defines RCB culture</p>
              </div>
              <div className="philosophy-item">
                <h3>❤️ Fan Connection</h3>
                <p>Deep bond with millions of passionate supporters worldwide</p>
              </div>
              <div className="philosophy-item">
                <h3>🏆 Championship Dream</h3>
                <p>Relentless pursuit of the first IPL title - Ee Sala Cup Namde!</p>
              </div>
            </div>
          </div>
        </section>

        {/* Home Ground */}
        <section className="home-ground-section">
          <h2 className="section-title">Our Fortress</h2>
          <div className="ground-card">
            <div className="ground-icon">🏟️</div>
            <h3>M. Chinnaswamy Stadium</h3>
            <p className="ground-location">Bangalore, Karnataka</p>
            <div className="ground-details">
              <div className="detail">
                <span className="detail-label">Capacity:</span>
                <span className="detail-value">40,000</span>
              </div>
              <div className="detail">
                <span className="detail-label">Established:</span>
                <span className="detail-value">1969</span>
              </div>
              <div className="detail">
                <span className="detail-label">Known For:</span>
                <span className="detail-value">High-scoring matches</span>
              </div>
            </div>
            <p className="ground-desc">
              One of India's most iconic cricket venues, known for its electric atmosphere 
              and batting-friendly conditions that produce thrilling high-scoring encounters.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Team;
