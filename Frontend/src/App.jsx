
import { AUTH_MODE, apiSignOut } from './security/auth.js';
import React, { useState, useRef, useEffect } from 'react';
import { useMotion } from './utils/useMotion.jsx';
import { useSite } from './utils/useSite.jsx';
import './App.css';

import { Nav } from './components/Nav.jsx';
import { Home } from './pages/Home.jsx';
import { Menu } from './pages/Menu.jsx';
import { Restaurants } from './pages/Restaurants.jsx';
import { Booking } from './pages/Booking.jsx';
import { Bookings } from './pages/Bookings.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { Alerts } from './pages/Alerts.jsx';
import { Partner } from './pages/Partner.jsx';
import { Auth } from './pages/Auth.jsx';
import { FooterMin } from './pages/FooterMin.jsx';
import { Chat } from './components/Chat.jsx';
import {
  CustomerDashboard,
  Payments,
  Help
} from './pages/CustomerPages.jsx';
import { CustomerNav } from './components/CustomerNav.jsx';
import { CustomerArea } from './pages/CustomerArea.jsx';

// ===== MAIN APP =====
export function App() {
  const [page, setPage] = useState('home');
  const [pick, setPick] = useState(null);
  const [mini, setMini] = useState(false);

  // ===== LOADING ANIMATION =====
  const [loading, setLoading] = useState(true);
  const [loaderDark, setLoaderDark] = useState(false);

  // ===== READ SAVED DATA =====
  const readSaved = (key, fallback) => {
    try {
      const value = localStorage.getItem(`hungryto:${key}`);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  };

  const [bookings, setBookings] = useState(
    () => readSaved('bookings', [])
  );

  const [avail, setAvail] = useState(
    () => readSaved('availability', {})
  );

  const [toast, setToast] = useState('');
  const [user, setUser] = useState(null);

  const [users, setUsers] = useState(
    () => readSaved('users', [])
  );

  const [notes, setNotes] = useState(
    () => readSaved('notifications', [])
  );

  const [reviews, setReviews] = useState(
    () => readSaved('reviews', [])
  );

  const [favorites, setFavorites] = useState(
    () => readSaved('favorites', [])
  );

  // ===== SAVE DATA =====
  useEffect(() => {
    localStorage.setItem(
      'hungryto:bookings',
      JSON.stringify(bookings)
    );
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(
      'hungryto:users',
      JSON.stringify(users)
    );
  }, [users]);

  useEffect(() => {
    localStorage.setItem(
      'hungryto:availability',
      JSON.stringify(avail)
    );
  }, [avail]);

  useEffect(() => {
    localStorage.setItem(
      'hungryto:notifications',
      JSON.stringify(notes)
    );
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(
      'hungryto:reviews',
      JSON.stringify(reviews)
    );
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(
      'hungryto:favorites',
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const timer = useRef(null);

  // ===== NOTIFICATION =====
  const notify = (message) => {
    setToast(message);

    setNotes((items) =>
      [
        {
          t: message,
          id: `${Date.now()}-${Math.random()}`,
          read: false,
          at: new Date().toLocaleString('en-IN'),
        },
        ...items,
      ].slice(0, 30)
    );

    clearTimeout(timer.current);

    timer.current = setTimeout(() => {
      setToast('');
    }, 2600);
  };

  // ===== SESSION EXPIRED =====
  useEffect(() => {
    const expired = () => {
      setUser(null);
      setPage('home');
      notify('Your session has ended. Please log in again.');
    };

    window.addEventListener(
      'hungryto:session-expired',
      expired
    );

    return () => {
      window.removeEventListener(
        'hungryto:session-expired',
        expired
      );
    };
  }, []);

  useMotion(page);
  useSite();

  // ===== LOADER THEME + TIMER =====
  useEffect(() => {
    const savedTheme =
      localStorage.getItem('hungryto:theme') ||
      localStorage.getItem('theme');

    setLoaderDark(
      savedTheme === 'dark' ||
      document.documentElement.classList.contains('dark') ||
      document.body.classList.contains('dark')
    );

    const loadingTimer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(loadingTimer);
  }, []);

  // ===== LOGOUT =====
  const logout = () => {
    if (AUTH_MODE === 'api') {
      apiSignOut();
    }

    setUser(null);
    setPage('home');

    notify('You have been logged out');
  };

  // ===== PAGE NAVIGATION =====
  const go = (p, rid = null) => {
    if (p === page && rid === null) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      return;
    }

    setPage(p);

    if (rid !== null) {
      setPick(rid);
    }

    window.scrollTo({ top: 0 });
  };

  // ===== ADD REVIEW =====
  const addReview = (review) => {
    setReviews((items) => [
      {
        ...review,
        name: user ? user.name : 'Guest',
      },
      ...items,
    ]);

    notify('Thanks for your review');
  };

  // ===== LOGIN SUCCESS =====
  const onAuth = (loggedInUser) => {
    setUser(loggedInUser);
    setPage('home');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

    notify(
      'Welcome, ' +
      (loggedInUser.name?.split(' ')[0] || 'User')
    );
  };

  return (
    <>
      {/* ===== HUNGRYTO LOGO LOADER ===== */}
      {loading && (
        <div
          className={`hungryto-loader ${
            loaderDark ? 'loader-dark' : 'loader-light'
          }`}
        >
          <div className="loader-content">
            <img
              src={
                loaderDark
                  ? './Logo on black.png'
                  : './Logo on white.png'
              }
              alt="HungryTo"
              className="loader-logo"
            />

            <div className="loader-track">
              <div className="loader-progress" />
            </div>

            <p className="loader-message">
              Preparing something delicious...
            </p>
          </div>
        </div>
      )}

      <div
        className={
          user?.role === 'customer'
            ? 'shell' + (mini ? ' mini' : '')
            : undefined
        }
      >
        {/* ===== NAVIGATION ===== */}
        {user?.role === 'customer' ? (
          <CustomerNav
            page={page}
            go={go}
            user={user}
            logout={logout}
            mini={mini}
            setMini={setMini}
            unread={notes.filter((n) => !n.read).length}
          />
        ) : (
          <Nav
            page={page}
            go={go}
            user={user}
            logout={logout}
          />
        )}

        {/* ===== PAGES ===== */}
        <main key={page} className="fade">

          {/* HOME */}
       {page === 'home' && (
     <Home
       go={go}
       reviews={reviews}
      user={user}
      />
     )}

          {/* MENU */}
          {page === 'menu' && (
            <Menu go={go} />
          )}

          {/* RESTAURANTS */}
          {page === 'restaurants' && (
            <Restaurants
              go={go}
              reviews={reviews}
              favorites={favorites}
              setFavorites={setFavorites}
            />
          )}

          {/* BOOKING */}
          {page === 'book' && (
            <Booking
              user={user}
              pick={pick}
              go={go}
              bookings={bookings}
              setBookings={setBookings}
              avail={avail}
              notify={notify}
            />
          )}

          {/* BOOKINGS */}
          {page === 'bookings' && (
            <Bookings
              user={user}
              bookings={bookings}
              setBookings={setBookings}
              go={go}
              notify={notify}
              reviews={reviews}
              addReview={addReview}
            />
          )}

          {/* CUSTOMER DASHBOARD */}
          {page === 'dash' &&
            user?.role === 'customer' && (
              <CustomerDashboard
                user={user}
                bookings={bookings}
                go={go}
              />
            )}

          {/* PAYMENTS */}
          {page === 'payments' && (
            <Payments
              user={user}
              bookings={bookings}
              go={go}
            />
          )}

          {/* HELP */}
          {page === 'help' && (
            <Help go={go} />
          )}

          {/* ADMIN / RESTAURANT DASHBOARD */}
          {page === 'dash' &&
            user?.role !== 'customer' && (
              <Dashboard
                go={go}
                avail={avail}
                setAvail={setAvail}
                bookings={bookings}
                setBookings={setBookings}
                notify={notify}
                reviews={reviews}
                setReviews={setReviews}
                user={user}
                users={users}
                setUsers={setUsers}
              />
            )}

          {/* ALERTS */}
          {page === 'alerts' && (
            <Alerts
              notes={notes}
              setNotes={setNotes}
            />
          )}

          {/* FAVORITES */}
          {page === 'favorites' && (
            <CustomerArea
              mode="favorites"
              user={user}
              favorites={favorites}
              setFavorites={setFavorites}
              go={go}
            />
          )}

          {/* PROFILE */}
          {page === 'profile' && (
            <CustomerArea
              mode="profile"
              logout={logout}
              user={user}
              setUser={setUser}
              favorites={favorites}
              setFavorites={setFavorites}
              go={go}
              notify={notify}
            />
          )}

          {/* PARTNER */}
          {page === 'partner' && (
            <Partner
              go={go}
              notify={notify}
              onAuth={onAuth}
              users={users}
              setUsers={setUsers}
            />
          )}

          {/* LOGIN / REGISTER */}
          {(page === 'login' || page === 'register') && (
            <Auth
              key={page}
              start={page}
              go={go}
              users={users}
              setUsers={setUsers}
              onAuth={onAuth}
            />
          )}

        </main>

        {/* FOOTER */}
        {page !== 'home' && (
          <FooterMin go={go} />
        )}
      </div>

      {/* CHAT */}
      <Chat />

      {/* TOAST */}
      <div className={'toast ' + (toast ? 'show' : '')}>
        {toast}
      </div>
    </>
  );
}
