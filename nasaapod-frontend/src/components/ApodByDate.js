import React, { useState } from 'react';
import apodService from '../services/apodService';
import './ApodComponents.css';

const ApodByDate = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchApodByDate = async (date) => {
    try {
      setLoading(true);
      const data = await apodService.getByDate(date);
      setApod(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch astronomy picture for the selected date');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedDate) {
      fetchApodByDate(selectedDate);
    }
  };

  return (
    <div className="apod-by-date">
      <h2>Select a Date</h2>
      <form onSubmit={handleSubmit} className="date-form">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          max={new Date().toISOString().split('T')[0]}
          className="date-input"
        />
        <button type="submit" disabled={!selectedDate || loading} className="submit-btn">
          {loading ? 'Loading...' : 'Get Picture'}
        </button>
      </form>

      {loading && <div className="loading">Loading astronomy picture... 🚀</div>}
      {error && <div className="error">{error}</div>}

      {apod && !loading && (
        <div className="apod-container">
          <h3>{apod.title}</h3>
          <p className="apod-date">Date: {apod.date}</p>
          
          {apod.media_type === 'image' ? (
            <div className="image-container">
              <img src={apod.url} alt={apod.title} className="apod-image" />
            </div>
          ) : (
            <div className="video-container">
              <p>Video: <a href={apod.url} target="_blank" rel="noopener noreferrer">Watch</a></p>
            </div>
          )}
          
          <div className="apod-explanation">
            <p>{apod.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApodByDate;