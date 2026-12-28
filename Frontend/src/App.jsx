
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
  const [users, setUsers] = useState(() => readSaved('users', []));

  const [notes, setNotes] = useState(
    () => readSaved('notifications', [])
  );

  const [reviews, setReviews] = useState(
    () => readSaved('reviews', [])
  );

  const [favorites, setFavorites] = useState(
    () => readSaved('favorites', [])
  );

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
  }, [favorites]);

  const timer = useRef(null);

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

  useEffect(() => {
    const expired = () => {
      setUser(null);
      setPage('home');
      notify('Your session has ended. Please log in again.');
    };

    window.addEventListener('hungryto:session-expired', expired);

    return () => {
      window.removeEventListener('hungryto:session-expired', expired);
    };
  }, []);

  useMotion(page);
  useSite();

  // Role-based dashboard destination
  const getDashboardRole = (loggedInUser) => {
    const role = String(
      loggedInUser?.role ||
      loggedInUser?.account_type ||
      ''
    ).toLowerCase();

    if (role === 'admin' || loggedInUser?.is_staff) {
      return 'admin';
    }

    if (
      role === 'restaurant' ||
      role === 'owner' ||
      role === 'partner'
    ) {
      return 'restaurant';
    }

    return 'user';
  };

  const logout = () => {
    if (AUTH_MODE === 'api') {
      apiSignOut();
    }

    setUser(null);
    setPage('home');

    notify('You have been logged out');
  };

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

  const onAuth = (loggedInUser) => {
    setUser(loggedInUser);

    const role = getDashboardRole(loggedInUser);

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

        {page === 'home' && (
          <Home go={go} />
        )}

        {page === 'menu' && (
          <Menu go={go} />
        )}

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

        {page === 'alerts' && (
          <Alerts notes={notes} />
        )}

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

      </main>

      {page !== 'home' && (
        <FooterMin go={go} />
      )}

      <Chat />

      <div className={'toast ' + (toast ? 'show' : '')}>
        {toast}
      </div>
    </>
  );
}
