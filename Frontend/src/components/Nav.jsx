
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
    items = [...publicItems, ['book', 'Book a Table']];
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
    items = [
      ['dash', 'Restaurant Dashboard'],
      ['alerts', 'Notifications']
    ];
  } else if (user.role === 'admin') {
    items = [
      ['dash', 'Admin Dashboard'],
      ['alerts', 'Notifications']
    ];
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

  const toggleSidebar = () => {
    setMenuOpen(false);

    if (page !== 'dash') go('dash');

    setTimeout(
      () => window.dispatchEvent(new Event('toggle-admin-sidebar')),
      50
    );
  };

  const logoStyle = {
    display: 'block',
    width: 'clamp(115px, 13vw, 170px)',
    height: '58px',
    objectFit: 'contain',
    background: 'transparent',
    border: 'none',
    borderRadius: 0,
    boxShadow: 'none',
    padding: 0
  };

  return (
    <header className="nav glass-dark">
      <div className="nav-in">

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user?.role === 'admin' && (
            <button
              type="button"
              className="side-btn"
              aria-label="Admin menu"
              onClick={toggleSidebar}
            >
              ☰
            </button>
          )}

          <button
            type="button"
            className="logo"
            onClick={() => navigate('home')}
            aria-label="HungryTo Home"
            style={{
              background: 'transparent',
              border: 'none',
              borderRadius: 0,
              padding: 0,
              boxShadow: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0
            }}
          >
            <img
              src="/HungryTo_logo_light_transparent.png"
              alt="HungryTo"
              style={logoStyle}
            />
          </button>
        </div>

        <nav className="nav-links">
          {items.map(([key, label]) => (
            <button
              key={key}
              className={'nl ' + (page === key ? 'on' : '')}
              onClick={() => navigate(key)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          {!user && (
            <button
              className="btn btn-o sm nav-partner"
              onClick={() => navigate('partner')}
            >
              Partner with us
            </button>
          )}

          <div className="auth-group">
            {user ? (
              <>
                <span className="auth-hi">Hi, {firstName}</span>
                <span className="auth-sep" />

                <button
                  className="auth-btn"
                  onClick={handleLogout}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <button
                  className="auth-btn"
                  onClick={() => navigate('login')}
                >
                  Log in
                </button>

                <span className="auth-sep" />

                <button
                  className="auth-btn"
                  onClick={() => navigate('register')}
                >
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>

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
