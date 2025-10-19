import React, { useState } from 'react';
import { FaPoll, FaComments, FaShareAlt, FaHeart, FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';
import './FanZone.css';

const FanZone = () => {
  const [selectedPoll, setSelectedPoll] = useState(null);
  const [pollVotes, setPollVotes] = useState({});
  const [likes, setLikes] = useState({});

  const polls = [
    {
      id: 1,
      question: 'Who will be RCB\'s top scorer this season?',
      options: [
        { id: 'a', text: 'Virat Kohli', votes: 45 },
        { id: 'b', text: 'Faf du Plessis', votes: 25 },
        { id: 'c', text: 'Glenn Maxwell', votes: 20 },
        { id: 'd', text: 'Rajat Patidar', votes: 10 }
      ]
    },
    {
      id: 2,
      question: 'What\'s RCB\'s biggest strength?',
      options: [
        { id: 'a', text: 'Batting Lineup', votes: 50 },
        { id: 'b', text: 'Bowling Attack', votes: 15 },
        { id: 'c', text: 'Team Spirit', votes: 25 },
        { id: 'd', text: 'Fan Support', votes: 10 }
      ]
    }
  ];

  const fanPosts = [
    {
      id: 1,
      author: 'RCB_Fanatic_99',
      content: 'This is our year! The squad is looking stronger than ever. Ee Sala Cup Namde! 🏆🔴',
      likes: 234,
      time: '2 hours ago'
    },
    {
      id: 2,
      author: 'KohliFan_18',
      content: 'Can\'t wait to see Virat back in action at Chinnaswamy! The king is ready to rule! 👑',
      likes: 189,
      time: '5 hours ago'
    },
    {
      id: 3,
      author: 'MaxiPower_32',
      content: 'Maxwell + Hasaranga = Match-winning combination! This duo is going to be unstoppable! ⚡',
      likes: 156,
      time: '8 hours ago'
    },
    {
      id: 4,
      author: 'BangaloreRoar',
      content: 'Already booked my tickets for the opening match! Chinnaswamy will be on fire! 🔥',
      likes: 203,
      time: '1 day ago'
    }
  ];

  const handleVote = (pollId, optionId) => {
    setPollVotes({ ...pollVotes, [pollId]: optionId });
    setSelectedPoll(pollId);
  };

  const handleLike = (postId) => {
    setLikes({ ...likes, [postId]: !likes[postId] });
  };

  const getTotalVotes = (poll) => {
    return poll.options.reduce((sum, option) => sum + option.votes, 0);
  };

  const getPercentage = (votes, total) => {
    return total > 0 ? ((votes / total) * 100).toFixed(1) : 0;
  };

  return (
    <div className="fanzone-page">
      <div className="fanzone-header">
        <h1 className="page-title">Fan Zone</h1>
        <p className="page-subtitle">Where the 12th Man makes all the difference! 🔴❤️</p>
      </div>

      <div className="container">
        {/* Social Media Section */}
        <div className="social-section">
          <h2 className="section-title">Connect With RCB</h2>
          <div className="social-cards">
            <a href="https://twitter.com/rcbtweets" target="_blank" rel="noopener noreferrer" className="social-card twitter">
              <FaTwitter className="social-icon" />
              <div className="social-info">
                <h3>Twitter</h3>
                <p>Follow @RCBTweets</p>
              </div>
            </a>
            <a href="https://facebook.com/royalchallengers" target="_blank" rel="noopener noreferrer" className="social-card facebook">
              <FaFacebook className="social-icon" />
              <div className="social-info">
                <h3>Facebook</h3>
                <p>Like our page</p>
              </div>
            </a>
            <a href="https://instagram.com/royalchallengersbangalore" target="_blank" rel="noopener noreferrer" className="social-card instagram">
              <FaInstagram className="social-icon" />
              <div className="social-info">
                <h3>Instagram</h3>
                <p>Follow @RCB</p>
              </div>
            </a>
          </div>
        </div>

        {/* Polls Section */}
        <div className="polls-section">
          <h2 className="section-title">
            <FaPoll /> Fan Polls
          </h2>
          <div className="polls-grid">
            {polls.map(poll => {
              const totalVotes = getTotalVotes(poll);
              const userVoted = pollVotes[poll.id];
              
              return (
                <div key={poll.id} className="poll-card">
                  <h3 className="poll-question">{poll.question}</h3>
                  <div className="poll-options">
                    {poll.options.map(option => {
                      const percentage = getPercentage(option.votes, totalVotes);
                      const isSelected = userVoted === option.id;
                      
                      return (
                        <div key={option.id} className="poll-option">
                          <button
                            className={`option-btn ${isSelected ? 'selected' : ''} ${userVoted ? 'voted' : ''}`}
                            onClick={() => !userVoted && handleVote(poll.id, option.id)}
                            disabled={userVoted}
                          >
                            <span className="option-text">{option.text}</span>
                            {userVoted && (
                              <span className="option-percentage">{percentage}%</span>
                            )}
                          </button>
                          {userVoted && (
                            <div className="vote-bar">
                              <div 
                                className="vote-fill" 
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <p className="poll-votes">{totalVotes} total votes</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fan Forum Section */}
        <div className="forum-section">
          <h2 className="section-title">
            <FaComments /> Fan Forum
          </h2>
          <div className="forum-posts">
            {fanPosts.map(post => {
              const isLiked = likes[post.id];
              const currentLikes = post.likes + (isLiked ? 1 : 0);
              
              return (
                <div key={post.id} className="post-card">
                  <div className="post-header">
                    <div className="post-avatar">👤</div>
                    <div className="post-author-info">
                      <h4 className="post-author">{post.author}</h4>
                      <span className="post-time">{post.time}</span>
                    </div>
                  </div>
                  <p className="post-content">{post.content}</p>
                  <div className="post-actions">
                    <button 
                      className={`action-btn like-btn ${isLiked ? 'liked' : ''}`}
                      onClick={() => handleLike(post.id)}
                    >
                      <FaHeart /> {currentLikes}
                    </button>
                    <button className="action-btn">
                      <FaComments /> Reply
                    </button>
                    <button className="action-btn">
                      <FaShareAlt /> Share
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="new-post-section">
            <h3>Share Your Thoughts</h3>
            <textarea 
              className="post-textarea" 
              placeholder="What's on your mind, RCB fan?"
              rows="4"
            ></textarea>
            <button className="post-btn">Post to Forum</button>
          </div>
        </div>

        {/* Fan Chant Section */}
        <div className="chant-section">
          <h2 className="section-title">RCB Anthem</h2>
          <div className="chant-card">
            <div className="chant-icon">🎵</div>
            <div className="chant-text">
              <p className="chant-line">Play Bold, Play Proud!</p>
              <p className="chant-line">Red and Gold, Loud and Proud!</p>
              <p className="chant-line emphasis">Ee Sala Cup Namde!</p>
            </div>
          </div>
        </div>

        {/* Merchandise CTA */}
        <div className="merch-section">
          <div className="merch-card">
            <h2>Show Your RCB Pride!</h2>
            <p>Get official RCB merchandise and wear your passion</p>
            <button className="btn-primary">Visit Official Store</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FanZone;
