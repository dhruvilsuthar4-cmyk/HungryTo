<<<<<<< HEAD

=======
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
import { AUTH_MODE, apiSignOut } from './security/auth.js';
import React, { useState, useRef, useEffect } from 'react';
import { useMotion } from './utils/useMotion.jsx';
import { useSite } from './utils/useSite.jsx';
<<<<<<< HEAD
import './App.css';
=======
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d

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
<<<<<<< HEAD
import {
  CustomerDashboard,
  Payments,
  Help
} from './pages/CustomerPages.jsx';
import { CustomerNav } from './components/CustomerNav.jsx';
import { CustomerArea } from './pages/CustomerArea.jsx';

=======
import { CustomerDashboard, Payments, Help } from './pages/CustomerPages.jsx';
import { CustomerNav } from './components/CustomerNav.jsx';
import { CustomerArea } from './pages/CustomerArea.jsx';

// ===== MAIN FILE: kaunsa page dikhana hai, yahan tay hota hai =====
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
export function App() {
  const [page, setPage] = useState('home');
  const [pick, setPick] = useState(null);
  const [mini, setMini] = useState(false);

<<<<<<< HEAD
  // LOADING ANIMATION
  const [loading, setLoading] = useState(true);
  const [loaderDark, setLoaderDark] = useState(false);

=======
  // ===== BROWSER ME SAVED DATA padhna =====
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
  const readSaved = (key, fallback) => {
    try {
      const value = localStorage.getItem(`hungryto:${key}`);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  };

<<<<<<< HEAD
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

  // SAVE DATA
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
=======
  const [bookings, setBookings] = useState(() => readSaved('bookings', []));

  const [avail, setAvail] = useState(() => readSaved('availability', {}));

  const [toast, setToast] = useState('');
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(() => readSaved('users', []));

  const [notes, setNotes] = useState(() => readSaved('notifications', []));

  const [reviews, setReviews] = useState(() => readSaved('reviews', []));

  const [favorites, setFavorites] = useState(() => readSaved('favorites', []));

  // ===== DATA ko browser me save karna =====
  useEffect(() => {
    localStorage.setItem('hungryto:bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('hungryto:users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('hungryto:availability', JSON.stringify(avail));
  }, [avail]);

  useEffect(() => {
    localStorage.setItem('hungryto:notifications', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('hungryto:reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('hungryto:favorites', JSON.stringify(favorites));
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
  }, [favorites]);

  const timer = useRef(null);

<<<<<<< HEAD
  // NOTIFICATION
  const notify = (message) => {
    setToast(message);

    setNotes((items) => [
      {
        t: message,
        id: `${Date.now()}-${Math.random()}`,
        read: false,
        at: new Date().toLocaleString('en-IN'),
      },
      ...items,
    ].slice(0, 30));
=======
  // ===== NOTIFICATION banana =====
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
      ].slice(0, 30),
    );
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d

    clearTimeout(timer.current);

    timer.current = setTimeout(() => {
      setToast('');
    }, 2600);
  };

  useEffect(() => {
    const expired = () => {
      setUser(null);
      setPage('home');
      notify('Your session has ended. Please log in again.');
    };

<<<<<<< HEAD
    window.addEventListener(
      'hungryto:session-expired',
      expired
    );

    return () => {
      window.removeEventListener(
        'hungryto:session-expired',
        expired
      );
=======
    window.addEventListener('hungryto:session-expired', expired);

    return () => {
      window.removeEventListener('hungryto:session-expired', expired);
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
    };
  }, []);

  useMotion(page);
  useSite();

<<<<<<< HEAD
  // LOADER THEME + TIMER
  useEffect(() => {
    const detectTheme = () => {
      const savedTheme =
        localStorage.getItem('hungryto:theme') ||
        localStorage.getItem('theme');

      const isDark =
        savedTheme === 'dark' ||
        document.documentElement.classList.contains('dark') ||
        document.body.classList.contains('dark');

      setLoaderDark(isDark);
    };

    detectTheme();

    const loadingTimer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(loadingTimer);
  }, []);

  // ROLE
  const getDashboardRole = (loggedInUser) => {
    const role = String(
      loggedInUser?.role ||
      loggedInUser?.account_type ||
      ''
=======
  // Role-based dashboard destination
  // ===== ROLE: admin, restaurant ya user =====
  const getDashboardRole = (loggedInUser) => {
    const role = String(
      loggedInUser?.role || loggedInUser?.account_type || '',
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
    ).toLowerCase();

    if (role === 'admin' || loggedInUser?.is_staff) {
      return 'admin';
    }

<<<<<<< HEAD
    if (
      role === 'restaurant' ||
      role === 'owner' ||
      role === 'partner'
    ) {
=======
    if (role === 'restaurant' || role === 'owner' || role === 'partner') {
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
      return 'restaurant';
    }

    return 'user';
  };

<<<<<<< HEAD
  // LOGOUT
=======
  // ===== LOGOUT =====
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
  const logout = () => {
    if (AUTH_MODE === 'api') {
      apiSignOut();
    }

    setUser(null);
    setPage('home');
<<<<<<< HEAD
    notify('You have been logged out');
  };

  // PAGE NAVIGATION
=======

    notify('You have been logged out');
  };

  // ===== PAGE BADALNA =====
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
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

<<<<<<< HEAD
  // ADD REVIEW
=======
  // ===== REVIEW add karna =====
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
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

<<<<<<< HEAD
  // AFTER SUCCESSFUL LOGIN
  const onAuth = (loggedInUser) => {
    setUser(loggedInUser);

    // IMPORTANT: Open HOME after login
    setPage('home');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

    notify(
      'Welcome, ' +
      (loggedInUser.name?.split(' ')[0] || 'User')
    );
=======
  // ===== LOGIN ke baad =====
  const onAuth = (loggedInUser) => {
    setUser(loggedInUser);

    const role = getDashboardRole(loggedInUser);

    setPage('dash');
    window.scrollTo({ top: 0 });

    notify('Welcome, ' + (loggedInUser.name?.split(' ')[0] || 'User'));
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
  };

  return (
    <>
<<<<<<< HEAD
      {/* HUNGRYTO LOGO LOADER */}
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

=======
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
      <div
        className={
          user?.role === 'customer'
            ? 'shell' + (mini ? ' mini' : '')
            : undefined
        }
      >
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
<<<<<<< HEAD
          <Nav
            page={page}
            go={go}
            user={user}
            logout={logout}
          />
        )}

        {/* PAGES */}
        <main key={page} className="fade">

          {page === 'home' && (
            <Home go={go} reviews={reviews} />
          )}

          {page === 'menu' && (
            <Menu go={go} />
          )}
=======
          <Nav page={page} go={go} user={user} logout={logout} />
        )}

        {/* ===== PAGES ===== */}
        <main key={page} className="fade">
          {page === 'home' && <Home go={go} reviews={reviews} />}

          {page === 'menu' && <Menu go={go} />}
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d

          {page === 'restaurants' && (
            <Restaurants
              go={go}
              reviews={reviews}
              favorites={favorites}
              setFavorites={setFavorites}
            />
          )}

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

<<<<<<< HEAD
          {page === 'dash' &&
            user?.role === 'customer' && (
              <CustomerDashboard
                user={user}
                bookings={bookings}
                go={go}
              />
            )}

          {page === 'payments' && (
            <Payments
              user={user}
              bookings={bookings}
              go={go}
            />
          )}

          {page === 'help' && (
            <Help go={go} />
          )}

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

          {page === 'alerts' && (
            <Alerts
              notes={notes}
              setNotes={setNotes}
            />
          )}
=======
          {page === 'dash' && user?.role === 'customer' && (
            <CustomerDashboard user={user} bookings={bookings} go={go} />
          )}
          {page === 'payments' && (
            <Payments user={user} bookings={bookings} go={go} />
          )}
          {page === 'help' && <Help go={go} />}

          {page === 'dash' && user?.role !== 'customer' && (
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

          {page === 'alerts' && <Alerts notes={notes} setNotes={setNotes} />}
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d

          {page === 'favorites' && (
            <CustomerArea
              mode="favorites"
              user={user}
              favorites={favorites}
              setFavorites={setFavorites}
              go={go}
            />
          )}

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

          {page === 'partner' && (
            <Partner
              go={go}
              notify={notify}
              onAuth={onAuth}
              users={users}
              setUsers={setUsers}
            />
          )}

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
<<<<<<< HEAD

        </main>

        {page !== 'home' && (
          <FooterMin go={go} />
        )}
      </div>

      {/* CHAT + TOAST */}
      <Chat />

      <div className={'toast ' + (toast ? 'show' : '')}>
        {toast}
      </div>
    </>
  );
}
=======
        </main>

        {page !== 'home' && <FooterMin go={go} />}
      </div>

      {/* ===== CHAT button aur chhota popup message ===== */}
      <Chat />

      <div className={'toast ' + (toast ? 'show' : '')}>{toast}</div>
    </>
  );
}
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
