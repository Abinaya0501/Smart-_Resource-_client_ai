import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Landing.css';

function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <h1>🌱 Smart Resource Redistribution</h1>
        <h2>Share More. Waste Less. Change Lives.</h2>
        <p>A platform for food redistribution, item sharing, and volunteering</p>
        <Link to="/login" className="btn-primary btn-large">Get Started</Link>
      </header>

      <section className="features">
        <h2>How It Works</h2>
        <div className="features-grid">
          <div className="feature">
            <div className="feature-icon">🍱</div>
            <h3>Share Food</h3>
            <p>Share surplus food with those in need</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🪑</div>
            <h3>Exchange Items</h3>
            <p>Give or receive clothes, furniture, and more</p>
          </div>
          <div className="feature">
            <div className="feature-icon">📚</div>
            <h3>Learn & Teach</h3>
            <p>Share knowledge and skills with community</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🤝</div>
            <h3>Volunteer</h3>
            <p>Join volunteer opportunities in your area</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🏢</div>
            <h3>Support NGOs</h3>
            <p>Help NGOs achieve their mission</p>
          </div>
          <div className="feature">
            <div className="feature-icon">💚</div>
            <h3>Impact</h3>
            <p>10% of every transaction supports NGOs</p>
          </div>
        </div>
      </section>

      <section className="impact">
        <h2>Creating Real Impact</h2>
        <p>Every transaction on SRR Platform contributes to verified NGOs</p>
        <div className="impact-stats">
          <div className="stat">
            <h3>10%</h3>
            <p>NGO Fund</p>
          </div>
          <div className="stat">
            <h3>0</h3>
            <p>Waste</p>
          </div>
          <div className="stat">
            <h3>∞</h3>
            <p>Community</p>
          </div>
        </div>
      </section>

      <Link to="/login" className="btn-primary btn-large">Start Contributing Today</Link>
    </div>
  );
}

export default Landing;
