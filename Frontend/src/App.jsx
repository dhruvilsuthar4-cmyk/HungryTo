
import { AUTH_MODE, apiSignOut } from './security/auth.js';
import React, { useState, useRef, useEffect } from 'react';
import { useMotion } from './utils/useMotion.jsx';
import { useSite } from './utils/useSite.jsx';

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
import { CustomerArea } from './pages/CustomerArea.jsx';

export function App() {
  const [page, setPage] = useState('home');
  const [pick, setPick] = useState(null);

  // Read saved data from browser storage.
  const readSaved = (key, fallback) => {
    try {
      const value = localStorage.getItem(`hungryto:${key}`);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  };

  // Main application states.
  const [bookings, setBookings] = useState(
    () => readSaved('bookings', [])
  );

  const [avail, setAvail] = useState(
    () => readSaved('availability', {})
  );

  const [toast, setToast] = useState('');
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  const [notes, setNotes] = useState(
    () => readSaved('notifications', [])
  );

  const [reviews, setReviews] = useState(
    () => readSaved('reviews', [])
  );

  const [favorites, setFavorites] = useState(
    () => readSaved('favorites', [])
  );

  // Save application data automatically.
  useEffect(() => {
    localStorage.setItem(
      'hungryto:bookings',
      JSON.stringify(bookings)
    );
  }, [bookings]);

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

  // Show notification message.
  const notify = (message) => {
    setToast(message);

    setNotes((items) => [
      {
        t: message,
        at: new Date().toLocaleTimeString('en-IN'),
      },
      ...items,
    ].slice(0, 30));

    clearTimeout(timer.current);

    timer.current = setTimeout(() => {
      setToast('');
    }, 2600);
  };

  // Handle expired login session.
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

  // Logout user.
  const logout = () => {
    if (AUTH_MODE === 'api') {
      apiSignOut();
    }

    setUser(null);
    setPage('home');

    notify('You have been logged out');
  };

  // Navigate between pages.
  const go = (p, rid = null) => {
    if (p === page && rid === null) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });

      return;
    }

    // Navigation is instant. The new page fades in via CSS (main.fade).
    setPage(p);

    if (rid !== null) {
      setPick(rid);
    }

    window.scrollTo({ top: 0 });
  };

  // Add customer review.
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

  // Handle successful login or registration.
  const onAuth = (loggedInUser) => {
    setUser(loggedInUser);

    // All three roles open their own dashboard.
    setPage('dash');

    window.scrollTo({ top: 0 });

    notify(
      'Welcome, ' +
      (loggedInUser.name?.split(' ')[0] || 'User')
    );
  };

  return (
    <>
      <Nav
        page={page}
        go={go}
        user={user}
        logout={logout}
      />

      <main key={page} className="fade">

        {/* HOME */}
        {page === 'home' && (
          <Home go={go} />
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

        {/* TABLE BOOKING */}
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

        {/* MY BOOKINGS */}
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

        {/* ADMIN, RESTAURANT AND CUSTOMER DASHBOARD */}
        {page === 'dash' && (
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

        {/* NOTIFICATIONS */}
        {page === 'alerts' && (
          <Alerts notes={notes} />
        )}

        {/* FAVOURITES */}
        {page === 'favorites' && (
          <CustomerArea
            mode="favorites"
            user={user}
            favorites={favorites}
            setFavorites={setFavorites}
            go={go}
          />
        )}

        {/* CUSTOMER PROFILE */}
        {page === 'profile' && (
          <CustomerArea
            mode="profile"
            user={user}
            setUser={setUser}
            favorites={favorites}
            setFavorites={setFavorites}
            go={go}
            notify={notify}
          />
        )}

        {/* RESTAURANT PARTNER */}
        {page === 'partner' && (
          <Partner
            go={go}
            notify={notify}
            onAuth={onAuth}
          />
        )}

        {/* LOGIN AND REGISTER */}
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

      {/* Show the common footer on every page except Home.
          Home already contains its own complete footer. */}
      {page !== 'home' && (
        <FooterMin go={go} />
      )}

      <Chat />

      {/* TOAST MESSAGE */}
      <div className={'toast ' + (toast ? 'show' : '')}>
        {toast}
      </div>
    </>
  );
}
