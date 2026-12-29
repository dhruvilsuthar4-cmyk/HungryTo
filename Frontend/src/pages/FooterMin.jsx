
import React from 'react';

export function FooterMin({ go }) {
  const linkStyle = {
    color: '#bdbdbd',
    textAlign: 'left',
    fontSize: 14,
    background: 'transparent',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    transition: 'color 0.2s'
  };

  const link = (label, key) => (
    <button
      key={label}
      onClick={() => go(key)}
      style={linkStyle}
    >
      {label}
    </button>
  );

  return (
    <footer className="foot">
      <div className="wrap">

        <div className="foot-grid hungryto-footer-grid">

          <div className="footer-brand">
            <img
              src="/hungryto-logo-white.webp"
              alt="HungryTo"
              className="footer-logo"
            />

            <p>
              Book a table, pre-order your favourite dishes,
              and walk in to a ready meal.
            </p>

            <span className="footer-tagline">
              Smart Dining • Less Waiting • More Enjoyment
            </span>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <div>
              {link('Home', 'home')}
              {link('Restaurants', 'restaurants')}
              {link('Menu', 'menu')}
              {link('Book a Table', 'book')}
            </div>
          </div>

          <div className="footer-links">
            <h4>Account</h4>
            <div>
              {link('My Bookings', 'bookings')}
              {link('Dashboard', 'dash')}
              {link('Notifications', 'alerts')}
            </div>
          </div>

          <div className="footer-links">
            <h4>Partner</h4>
            <div>
              {link('Restaurant Partner', 'partner')}
              {link('Log In', 'login')}
            </div>
          </div>

        </div>

        <div className="foot-bottom">
          <span>© 2026 HungryTo. All rights reserved.</span>
          <span>Book • Order • Enjoy</span>
        </div>

      </div>
    </footer>
  );
}
