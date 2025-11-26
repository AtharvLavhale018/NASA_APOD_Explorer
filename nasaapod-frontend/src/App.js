import React, { useState } from 'react';
import './App.css';
import ApodToday from './components/ApodToday';
import ApodByDate from './components/ApodByDate';
import ApodRecent from './components/ApodRecent';

function App() {
  const [activeTab, setActiveTab] = useState('today');

  return (
    <div className="App">
      <header className="app-header">
        <h1>🌌 NASA APOD Explorer</h1>
        <nav className="nav-tabs">
          <button 
            className={activeTab === 'today' ? 'active' : ''}
            onClick={() => setActiveTab('today')}
          >
            Today's Picture
          </button>
          <button 
            className={activeTab === 'date' ? 'active' : ''}
            onClick={() => setActiveTab('date')}
          >
            By Date
          </button>
          <button 
            className={activeTab === 'recent' ? 'active' : ''}
            onClick={() => setActiveTab('recent')}
          >
            Recent Pictures
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'today' && <ApodToday />}
        {activeTab === 'date' && <ApodByDate />}
        {activeTab === 'recent' && <ApodRecent />}
      </main>
    </div>
  );
}

export default App;