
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

<<<<<<< HEAD
=======
  // Read saved data from browser storage.
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  const readSaved = (key, fallback) => {
    try {
      const value = localStorage.getItem(`hungryto:${key}`);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  };

<<<<<<< HEAD
=======
  // Main application states.
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  const [bookings, setBookings] = useState(
    () => readSaved('bookings', [])
  );

  const [avail, setAvail] = useState(
    () => readSaved('availability', {})
  );

  const [toast, setToast] = useState('');
  const [user, setUser] = useState(null);
<<<<<<< HEAD
  const [users, setUsers] = useState(() => readSaved('users', []));
=======
  const [users, setUsers] = useState([]);
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a

  const [notes, setNotes] = useState(
    () => readSaved('notifications', [])
  );

  const [reviews, setReviews] = useState(
    () => readSaved('reviews', [])
  );

  const [favorites, setFavorites] = useState(
    () => readSaved('favorites', [])
  );

<<<<<<< HEAD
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
=======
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
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  }, [favorites]);

  const timer = useRef(null);

<<<<<<< HEAD
=======
  // Show notification message.
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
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

<<<<<<< HEAD
=======
  // Handle expired login session.
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  useEffect(() => {
    const expired = () => {
      setUser(null);
      setPage('home');
<<<<<<< HEAD
      notify('Your session has ended. Please log in again.');
    };

    window.addEventListener('hungryto:session-expired', expired);

    return () => {
      window.removeEventListener('hungryto:session-expired', expired);
=======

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
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
    };
  }, []);

  useMotion(page);
  useSite();

<<<<<<< HEAD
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

=======
  // Logout user.
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  const logout = () => {
    if (AUTH_MODE === 'api') {
      apiSignOut();
    }

    setUser(null);
    setPage('home');

    notify('You have been logged out');
  };

<<<<<<< HEAD
=======
  // Navigate between pages.
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  const go = (p, rid = null) => {
    if (p === page && rid === null) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
<<<<<<< HEAD
      return;
    }

=======

      return;
    }

    // Navigation is instant. The new page fades in via CSS (main.fade).
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
    setPage(p);

    if (rid !== null) {
      setPick(rid);
    }

    window.scrollTo({ top: 0 });
  };

<<<<<<< HEAD
=======
  // Add customer review.
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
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
  const onAuth = (loggedInUser) => {
    setUser(loggedInUser);

    const role = getDashboardRole(loggedInUser);

    setPage('dash');
=======
  // Handle successful login or registration.
  const onAuth = (loggedInUser) => {
    setUser(loggedInUser);

    // All three roles open their own dashboard.
    setPage('dash');

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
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

<<<<<<< HEAD
=======
        {/* HOME */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
        {page === 'home' && (
          <Home go={go} />
        )}

<<<<<<< HEAD
=======
        {/* MENU */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
        {page === 'menu' && (
          <Menu go={go} />
        )}

<<<<<<< HEAD
=======
        {/* RESTAURANTS */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
        {page === 'restaurants' && (
          <Restaurants
            go={go}
            reviews={reviews}
            favorites={favorites}
            setFavorites={setFavorites}
          />
        )}

<<<<<<< HEAD
=======
        {/* TABLE BOOKING */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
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

<<<<<<< HEAD
=======
        {/* MY BOOKINGS */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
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
=======
        {/* ADMIN, RESTAURANT AND CUSTOMER DASHBOARD */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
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

<<<<<<< HEAD
=======
        {/* NOTIFICATIONS */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
        {page === 'alerts' && (
          <Alerts notes={notes} />
        )}

<<<<<<< HEAD
=======
        {/* FAVOURITES */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
        {page === 'favorites' && (
          <CustomerArea
            mode="favorites"
            user={user}
            favorites={favorites}
            setFavorites={setFavorites}
            go={go}
          />
        )}

<<<<<<< HEAD
=======
        {/* CUSTOMER PROFILE */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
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

<<<<<<< HEAD
=======
        {/* RESTAURANT PARTNER */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
        {page === 'partner' && (
          <Partner
            go={go}
            notify={notify}
            onAuth={onAuth}
<<<<<<< HEAD
            users={users}
            setUsers={setUsers}
          />
        )}

=======
          />
        )}

        {/* LOGIN AND REGISTER */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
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

<<<<<<< HEAD
=======
      {/* Show the common footer on every page except Home.
          Home already contains its own complete footer. */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
      {page !== 'home' && (
        <FooterMin go={go} />
      )}

      <Chat />

<<<<<<< HEAD
=======
      {/* TOAST MESSAGE */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
      <div className={'toast ' + (toast ? 'show' : '')}>
        {toast}
      </div>
    </>
  );
}
