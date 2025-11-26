import React, { useState, useEffect } from 'react';
import apodService from '../services/apodService';
import './ApodComponents.css';

const ApodToday = () => {
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodayApod();
  }, []);

  const fetchTodayApod = async () => {
    try {
      setLoading(true);
      const data = await apodService.getToday();
      setApod(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch today\'s astronomy picture');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading today's astronomy picture... 🚀</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="apod-container">
      <h2>{apod.title}</h2>
      <p className="apod-date">Date: {apod.date}</p>
      
      {apod.media_type === 'image' ? (
        <div className="image-container">
          <img 
            src={apod.url} 
            alt={apod.title}
            className="apod-image"
          />
          {apod.hdurl && (
            <a href={apod.hdurl} target="_blank" rel="noopener noreferrer" className="hd-link">
              View HD Version
            </a>
          )}
        </div>
      ) : (
        <div className="video-container">
          <p>This is a video: <a href={apod.url} target="_blank" rel="noopener noreferrer">Watch Video</a></p>
        </div>
      )}
      
      <div className="apod-explanation">
        <h3>Explanation</h3>
        <p>{apod.explanation}</p>
      </div>
      
      {apod.copyright && (
        <p className="copyright">Copyright: {apod.copyright}</p>
      )}
    </div>
  );
};

export default ApodToday;