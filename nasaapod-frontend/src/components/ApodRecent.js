import React, { useState, useEffect } from 'react';
import apodService from '../services/apodService';
import './ApodComponents.css';

const ApodRecent = () => {
  const [recentApods, setRecentApods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [count, setCount] = useState(5);

  const fetchRecentApods = async (daysCount) => {
    try {
      setLoading(true);
      const data = await apodService.getRecent(daysCount);
      setRecentApods(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch recent astronomy pictures');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecentApods(count);
  }, [count]);

  const handleCountChange = (newCount) => {
    setCount(newCount);
  };

  if (loading) return <div className="loading">Loading recent astronomy pictures... 🚀</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="recent-apods">
      <h2>Recent Astronomy Pictures</h2>
      
      <div className="count-selector">
        <label>Show last: </label>
        {[3, 5, 7, 10].map(num => (
          <button
            key={num}
            className={count === num ? 'active' : ''}
            onClick={() => handleCountChange(num)}
          >
            {num} days
          </button>
        ))}
      </div>

      <div className="recent-grid">
        {recentApods.map(apod => (
          <div key={apod.date} className="apod-card">
            <h3>{apod.title}</h3>
            <p className="apod-date">{apod.date}</p>
            
            {apod.media_type === 'image' ? (
              <img 
                src={apod.url} 
                alt={apod.title}
                className="apod-thumbnail"
              />
            ) : (
              <div className="video-thumbnail">
                <span>🎥 Video</span>
              </div>
            )}
            
            <p className="apod-explanation-short">
              {apod.explanation.substring(0, 150)}...
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApodRecent;