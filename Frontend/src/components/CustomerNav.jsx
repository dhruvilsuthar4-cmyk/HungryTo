<<<<<<< HEAD
import React, { useEffect, useRef, useState } from 'react';
import './CustomerNav.css';

const LOGO = '/Logo on black.png';
=======

import React, { useEffect, useRef, useState } from 'react';
import './CustomerNav.css';

const LOGO = '/hungryto-logo-black.webp';
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d

const PATHS = {
  home: 'M3 11l9-8 9 8M5 10v11h14V10',
  restaurants: 'M7 3v18M4 3v5a3 3 0 006 0V3M18 21V3c-3 2-4 5-4 9h4',
  menu: 'M5 4h14v16H5zM8 8h8M8 12h8M8 16h5',
  book: 'M12 5v14M5 12h14',
  dash: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  bookings: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',
  payments: 'M3 6h18v12H3zM3 10h18',
  favorites: 'M12 20S4 15 4 9a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11z',
  alerts: 'M6 17V10a6 6 0 0112 0v7l2 2H4zM10 22h4',
  profile: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  help: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 17h.01',
  bars: 'M4 7h16M4 12h16M4 17h16',
  out: 'M10 4H4v16h6M15 8l4 4-4 4M19 12H9'
};

const Icon = ({ n }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={PATHS[n]} />
  </svg>
);

const SIDE = [
  ['home', 'Home'],
  ['restaurants', 'Restaurants'],
  ['menu', 'Menu'],
  ['book', 'Book a table'],
  ['dash', 'My Dashboard'],
  ['bookings', 'My Bookings'],
  ['favorites', 'My Favourites'],
  ['payments', 'My Payments'],
  ['alerts', 'Notifications'],
  ['profile', 'My Profile'],
  ['help', 'Help & Support']
];

const ACCOUNT = SIDE.filter(([key]) =>
  ['dash', 'bookings', 'favorites'].includes(key)
);

export function CustomerNav({
  page,
  go,
  user,
  logout,
  unread = 0,
  mini = false,
  setMini
}) {
  const [drawer, setDrawer] = useState(false);
  const [drop, setDrop] = useState(false);
<<<<<<< HEAD
  const [logoError, setLogoError] = useState(false);

=======
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
  const account = useRef(null);

  useEffect(() => {
    const handleKey = event => {
      if (event.key === 'Escape') {
        setDrop(false);
        setDrawer(false);
      }
    };

    const handleOutside = event => {
      if (!account.current?.contains(event.target)) {
        setDrop(false);
      }
    };

    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handleOutside);

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handleOutside);
    };
  }, []);

  const open = key => {
    setDrawer(false);
    setDrop(false);
    go(key);
  };

  const toggle = () => {
    if (window.matchMedia('(max-width:1024px)').matches) {
      setDrawer(value => !value);
    } else {
      setMini?.(value => !value);
    }
  };

  const renderItem = ([key, label], index) => (
    <button
      key={key}
      type="button"
      style={{ '--i': index }}
      className={page === key ? 'on' : ''}
      aria-current={page === key ? 'page' : undefined}
      title={label}
      onClick={() => open(key)}
    >
      <Icon n={key} />
      <span>{label}</span>
    </button>
  );

  return (
    <>
<<<<<<< HEAD
      {/* LEFT SIDEBAR */}
=======
      {/* LEFT SIDEBAR - NO LOGO */}
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
      <aside className={`cn-side ${drawer ? 'open' : ''}`}>
        <nav aria-label="Main navigation">
          {SIDE.map(renderItem)}
        </nav>
      </aside>

      {/* MOBILE OVERLAY */}
      {drawer && (
        <div
          className="cn-scrim"
          onClick={() => setDrawer(false)}
          aria-hidden="true"
        />
      )}

      {/* TOP HEADER */}
      <header className="cn-top">

<<<<<<< HEAD
        {/* MENU BUTTON */}
=======
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
        <button
          type="button"
          className="cn-icon cn-menu-toggle"
          onClick={toggle}
          aria-label="Toggle menu"
          aria-expanded={drawer}
        >
          <Icon n="bars" />
        </button>

<<<<<<< HEAD
        {/* HUNGRYTO LOGO */}
=======
        {/* NEW BLACK LOGO */}
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
        <button
          type="button"
          className="cn-top-logo"
          onClick={() => open('home')}
          aria-label="HungryTo home"
        >
<<<<<<< HEAD
          {!logoError ? (
            <img
              src={LOGO}
              alt="HungryTo"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span
              style={{
                fontSize: 23,
                fontWeight: 800,
                color: '#111',
                letterSpacing: '-1px'
              }}
            >
              HungryTo
            </span>
          )}
=======
          <img src={LOGO} alt="HungryTo" />
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
        </button>

        <div className="cn-top-spacer" />

        {/* NOTIFICATIONS */}
        <button
          type="button"
          className="cn-icon cn-bell"
          onClick={() => open('alerts')}
          aria-label={`Notifications, ${unread} unread`}
        >
          <Icon n="alerts" />
<<<<<<< HEAD

=======
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
          {unread > 0 && (
            <em>{unread > 9 ? '9+' : unread}</em>
          )}
        </button>

        {/* CUSTOMER PROFILE */}
        <div className="cn-account" ref={account}>
          <button
            type="button"
            className="cn-user"
            onClick={() => setDrop(value => !value)}
            aria-expanded={drop}
          >
            <i>
              {(user?.name || 'U')[0].toUpperCase()}
            </i>
<<<<<<< HEAD

=======
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
            <span>
              {user?.name?.split(' ')[0] || 'Account'}
            </span>
          </button>

          {drop && (
            <div className="cn-drop">
              {ACCOUNT.map(renderItem)}
            </div>
          )}
        </div>

        {/* LOGOUT */}
        <button
          type="button"
          className="cn-icon"
          onClick={logout}
          aria-label="Log out"
          title="Log out"
        >
          <Icon n="out" />
        </button>

      </header>
    </>
  );
}
<<<<<<< HEAD
=======
    
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
