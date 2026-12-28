
import React, { useState } from 'react';

export function Nav({ page, go, user, logout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const publicItems = [
    ['home', 'Home'],
    ['restaurants', 'Restaurants'],
    ['menu', 'Menu']
  ];

  let items = [];

  if (!user) {
<<<<<<< HEAD
    items = [...publicItems, ['book', 'Book a Table']];
=======
    items = [
      ...publicItems,
      ['book', 'Book a Table']
    ];
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  } else if (user.role === 'customer') {
    items = [
      ...publicItems,
      ['dash', 'My Dashboard'],
      ['book', 'Book a Table'],
      ['bookings', 'My Bookings'],
      ['favorites', 'Favourites'],
      ['alerts', 'Notifications'],
      ['profile', 'Profile']
    ];
  } else if (user.role === 'restaurant') {
<<<<<<< HEAD
    items = [['dash', 'Restaurant Dashboard'], ['alerts', 'Notifications']];
  } else if (user.role === 'admin') {
    items = [['dash', 'Admin Dashboard'], ['alerts', 'Notifications']];
=======
    items = [
      ['dash', 'Restaurant Dashboard'],
      ['alerts', 'Notifications']
    ];
  } else if (user.role === 'admin') {
    items = [
      ['dash', 'Admin Dashboard'],
      ['alerts', 'Notifications']
    ];
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  }

  const firstName = user?.name?.split(' ')[0] || 'User';

  const navigate = (key) => {
    go(key);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
  };

<<<<<<< HEAD
  const logoStyle = {
    display: 'block',
    width: '170px',
    height: '65px',
    objectFit: 'contain',
    background: 'transparent',
    border: 'none',
    borderRadius: 0,
    boxShadow: 'none',
    padding: 0
  };

=======
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  return (
    <header className="nav glass-dark">
      <div className="nav-in">

<<<<<<< HEAD
=======
        {/* Logo */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
        <button
          className="logo"
          onClick={() => navigate('home')}
          aria-label="HungryTo Home"
<<<<<<< HEAD
          style={{
            background: 'transparent',
            border: 'none',
            borderRadius: 0,
            padding: 0,
            boxShadow: 'none',
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer'
          }}
        >
          <img
            src="/hungryto-logo-white.webp"
            alt="HungryTo"
            style={logoStyle}
          />
        </button>

=======
        >
          <img
            className="logo-img"
            src="/hungryto-logo.png"
            alt="HungryTo logo"
          />
        </button>

        {/* Desktop Navigation */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
        <nav className="nav-links">
          {items.map(([key, label]) => (
            <button
              key={key}
              className={'nl ' + (page === key ? 'on' : '')}
              onClick={() => go(key)}
            >
              {label}
            </button>
          ))}
        </nav>

<<<<<<< HEAD
        <div className="nav-actions">
=======
        {/* Desktop Actions */}
        <div className="nav-actions">

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
          {!user && (
            <button
              className="btn btn-o sm nav-partner"
              onClick={() => go('partner')}
            >
              Partner with us
            </button>
          )}

          <div className="auth-group">
            {user ? (
              <>
<<<<<<< HEAD
                <span className="auth-hi">Hi, {firstName}</span>
                <span className="auth-sep" />
                <button className="auth-btn" onClick={logout}>
=======
                <span className="auth-hi">
                  Hi, {firstName}
                </span>

                <span className="auth-sep" />

                <button
                  className="auth-btn"
                  onClick={logout}
                >
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
                  Log out
                </button>
              </>
            ) : (
              <>
<<<<<<< HEAD
                <button className="auth-btn" onClick={() => go('login')}>
                  Log in
                </button>
                <span className="auth-sep" />
                <button className="auth-btn" onClick={() => go('register')}>
=======
                <button
                  className="auth-btn"
                  onClick={() => go('login')}
                >
                  Log in
                </button>

                <span className="auth-sep" />

                <button
                  className="auth-btn"
                  onClick={() => go('register')}
                >
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>

<<<<<<< HEAD
=======
        {/* Mobile Hamburger */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
        <button
          className={`nav-mobile-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

<<<<<<< HEAD
=======
      {/* Mobile Navigation Panel */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
      <div
        id="mobile-navigation"
        className={`nav-mobile-panel ${menuOpen ? 'is-open' : ''}`}
      >
        <nav className="nav-mobile-links">
          {items.map(([key, label]) => (
            <button
              key={key}
              className={`nav-mobile-link ${page === key ? 'on' : ''}`}
              onClick={() => navigate(key)}
            >
              {label}
              <span>›</span>
            </button>
          ))}
        </nav>

        <div className="nav-mobile-actions">
          {!user ? (
            <>
              <button
                className="btn btn-o nav-mobile-partner"
                onClick={() => navigate('partner')}
              >
                Partner with us
              </button>

              <div className="nav-mobile-auth">
                <button
                  className="nav-mobile-auth-btn"
                  onClick={() => navigate('login')}
                >
                  Log in
                </button>
<<<<<<< HEAD
=======

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
                <button
                  className="nav-mobile-auth-btn signup"
                  onClick={() => navigate('register')}
                >
                  Sign up
                </button>
              </div>
            </>
          ) : (
            <div className="nav-mobile-user">
              <span>Hi, {firstName}</span>
<<<<<<< HEAD
=======

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
              <button
                className="nav-mobile-auth-btn logout"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
