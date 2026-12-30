
import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <p className="date-text">YOUR WORKSPACE</p>

          <h1>My Dashboard</h1>

          <p className="dashboard-subtitle">
            Let's make today productive!
          </p>
        </div>

        <div className="date-box">
          <span>📅</span>
          <p>Stay organized</p>
        </div>
      </div>

      <div className="welcome-card">
        <div>
          <h2>Ready to get things done? ✨</h2>
          <p>
            Plan your day, manage your tasks and
            achieve your goals.
          </p>
        </div>
        <div className="welcome-icon">🚀</div>
      </div>

      <h2 className="overview-title">Task Overview</h2>

      <div className="stats-container">

        <div className="stats-card">
          <span>📋</span>
          <h2>0</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stats-card">
          <span>⏳</span>
          <h2>0</h2>
          <p>Pending Tasks</p>
        </div>

        <div className="stats-card">
          <span>✅</span>
          <h2>0</h2>
          <p>Completed Tasks</p>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
