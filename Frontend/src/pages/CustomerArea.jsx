import React, { useState } from 'react';
import { loadRestaurants } from './CustomerPages.jsx';
import { RestaurantCard } from '../components/RestaurantCard.jsx';
import { fmt } from '../utils/helpers.js';

// Customer profile and saved restaurants from the customer use-case diagram.
export function CustomerArea({
  mode,
  user,
  setUser,
  favorites = [],
  setFavorites,
  go,
  notify,
  logout,
}) {
  // ===== 1. DATA: form ke values =====
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  // ===== 2. Favourite restaurants ki list =====
  const saved = loadRestaurants().filter((r) => favorites.includes(r.id));
  // ===== 3. LOGIN NAHI hai to ye dikhega =====
  if (!user)
    return (
      <section className="sec">
        <div className="wrap">
          <div className="glass" style={{ padding: 32 }}>
            <h2>Log in required</h2>
            <p className="muted">
              Please log in to view your customer information.
            </p>
            <button className="btn btn-o" onClick={() => go('login')}>
              Log in
            </button>
          </div>
        </div>
      </section>
    );
  // ===== 4. MY FAVOURITES page =====
  if (mode === 'favorites')
    return (
      <section className="sec">
        <div className="wrap">
          <div className="eyebrow">Customer module</div>
          <h2 style={{ fontSize: 48, margin: '8px 0 24px' }}>My favourites</h2>
          {saved.length ? (
            <div className="grid3">
              {saved.map((r) => (
                <div key={r.id}>
                  <RestaurantCard r={r} go={go} />
                  <p className="muted">
                    {r.priceForTwo
                      ? `${fmt(r.priceForTwo)} for two`
                      : 'Price for two not listed'}
                  </p>
                  <button
                    className="btn btn-g sm"
                    onClick={() =>
                      setFavorites((items) => items.filter((id) => id !== r.id))
                    }
                  >
                    Remove from favourites
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass" style={{ padding: 30 }}>
              <p className="muted">
                You have not saved any restaurants yet. Browse restaurants and
                add them to favourites.
              </p>
              <button className="btn btn-o" onClick={() => go('restaurants')}>
                Browse restaurants
              </button>
            </div>
          )}
        </div>
      </section>
    );
  // ===== 5. MY PROFILE page =====
  return (
    <section className="sec">
      <div className="wrap">
        <div className="eyebrow">Customer module</div>
        <h2 style={{ fontSize: 48, margin: '8px 0 24px' }}>
          Manage my profile
        </h2>
        <div className="glass" style={{ padding: 28, maxWidth: 620 }}>
          {/* Profile form: naam, email, mobile */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setUser((current) => ({ ...current, name: name.trim(), phone }));
              notify('Profile updated in this browser session');
            }}
            style={{ display: 'grid', gap: 16 }}
          >
            <label className="lbl">
              Full name
              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value.slice(0, 50))}
                maxLength={50}
                required
              />
            </label>
            <label className="lbl">
              Email
              <input className="input" value={user.email} readOnly />
            </label>
            <label className="lbl">
              Mobile number
              <input
                className="input"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                }
                maxLength={10}
                inputMode="numeric"
              />
            </label>
            <button className="btn btn-o" type="submit">
              Save profile
            </button>
          </form>
          <p className="muted" style={{ fontSize: 13, marginTop: 16 }}>
            Password changes and permanent profile storage require a connected
            backend.
          </p>
          {/* ===== 6. SECURITY aur LOGOUT ===== */}
          <h3>Account security</h3>
          <p className="muted">
            Changing your password is not available yet. Log out when using a
            shared device.
          </p>
          <button type="button" className="btn btn-g" onClick={logout}>
            Log out
          </button>
        </div>
      </div>
    </section>
  );
}