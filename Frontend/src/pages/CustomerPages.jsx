import React from 'react';
import { RESTS } from '../data/restaurants.js';
import { fmt } from '../utils/helpers.js';
import { LoginGate } from '../components/LoginGate.jsx';

// ===== RESTAURANT LIST =====
export function loadRestaurants() {
  try {
    const s = JSON.parse(
      localStorage.getItem('hungryto:dashboard:restaurants'),
    );
    if (Array.isArray(s)) return s.filter((r) => r.status === 'Approved');
  } catch {
    /* use the built-in catalogue */
  }
  return RESTS;
}
// ===== UPCOMING booking ki pehchan =====
export const isUpcoming = (b) =>
  ['Pending', 'Confirmed'].includes(b.status) &&
  new Date(`${b.date}T${b.slot}`) >= new Date();

// ===== HAR PAGE ka common layout =====
export const Page = ({ title, children }) => (
  <section className="sec cu">
    <div className="wrap">
      <h2>{title}</h2>
      {children}
    </div>
  </section>
);

// ===== 1. MY DASHBOARD =====
export function CustomerDashboard({ user, bookings, go }) {
  const mine = bookings.filter((b) => b.owner === user.email);
  const count = (s) => mine.filter((b) => b.status === s).length;
  const stats = [
    ['Total bookings', mine.length],
    ['Upcoming', mine.filter(isUpcoming).length],
    ['Completed', count('Completed')],
    ['Pending', count('Pending')],
    [
      'Advance recorded (demo)',
      fmt(mine.reduce((n, b) => n + Number(b.paid || 0), 0)),
    ],
    [
      'Refunds recorded (demo)',
      fmt(mine.reduce((n, b) => n + Number(b.refund || 0), 0)),
    ],
  ];
  return (
    <Page title={`Welcome, ${user.name?.split(' ')[0] || 'guest'}`}>
      <p className="muted">
        {user.email}
        {user.phone ? ` · ${user.phone}` : ''}
      </p>
      <div className="cu-grid">
        {stats.map(([l, v]) => (
          <div className="cu-card" key={l}>
            <span className="muted">{l}</span>
            <b>{v}</b>
          </div>
        ))}
      </div>
      <div className="cu-actions">
        {[
          ['book', 'Book a table'],
          ['restaurants', 'Find restaurants'],
          ['bookings', 'My bookings'],
          ['payments', 'My payments'],
          ['favorites', 'Favourites'],
          ['profile', 'Edit profile'],
        ].map(([k, l], i) => (
          <button
            key={k}
            className={'btn ' + (i ? 'btn-g' : 'btn-o')}
            onClick={() => go(k)}
          >
            {l}
          </button>
        ))}
      </div>
      <h3>Recent bookings</h3>
      {mine.length ? (
        mine.slice(0, 3).map((b) => (
          <div className="cu-card cu-row" key={b.id}>
            <span>
              <strong>{b.name}</strong>
              <br />
              <span className="muted">
                {b.date} at {b.slot}, {b.party} guests
              </span>
            </span>
            <span className="cu-tag">{b.status}</span>
          </div>
        ))
      ) : (
        <p className="muted">No bookings yet.</p>
      )}
    </Page>
  );
}

// ===== 2. MY PAYMENTS (demo) =====
export function Payments({ user, bookings, go }) {
  if (!user)
    return (
      <LoginGate
        go={go}
        title="Log in to see your payments"
        text="Payment records for your bookings appear here."
      />
    );
  const mine = bookings.filter((b) => b.owner === user.email);
  return (
    <Page title="My payments">
      <p className="cu-note">
        Online payment is in demo mode. No money has been charged or refunded,
        and no gateway transaction IDs exist.
      </p>
      {!mine.length && <p className="muted">No payment records yet.</p>}
      {mine.map((b) => (
        <div className="cu-card cu-row" key={b.id}>
          <span>
            <strong>{b.name}</strong>
            <br />
            <span className="muted">
              Booking {b.id}, visit on {b.date}
              <br />
              Method selected: {b.method || 'not recorded'}
              <br />
              Payment date: not recorded. Transaction ID: none.
            </span>
          </span>
          <span>
            <b>{fmt(b.paid || 0)}</b>
            <br />
            <span className="cu-tag">
              {b.refund != null
                ? `Demo refund ${fmt(b.refund)}`
                : 'Demo, not charged'}
            </span>
          </span>
        </div>
      ))}
    </Page>
  );
}

// ===== 3. HELP ke sawaal =====
const FAQ = [
  [
    'How do I book a table?',
    'Choose a restaurant, date, time, guests and tables, then confirm. The booking starts as Pending.',
  ],
  ['Can I pre-order food?', 'Yes. Add dishes during the food step of booking.'],
  [
    'How do I cancel?',
    'Open My Bookings and choose Cancel booking on a pending or confirmed reservation.',
  ],
  [
    'What refund applies?',
    'Pending bookings: the recorded advance. Confirmed: 85% if cancelled at least 2 hours ahead, otherwise none. Payments are currently demo only.',
  ],
  [
    'Was I really charged?',
    'No. Payment verification is a demo and no money moves.',
  ],
];

// ===== 4. HELP & SUPPORT page =====
export const Help = ({ go }) => (
  <Page title="Help and support">
    {FAQ.map(([q, a]) => (
      <details className="cu-card" key={q}>
        <summary>{q}</summary>
        <p className="muted">{a}</p>
      </details>
    ))}
    <p className="cu-note">
      Online support requests and a support contact are not set up yet. For
      questions about a visit, contact the restaurant.
    </p>
    <button className="btn btn-o" onClick={() => go('bookings')}>
      Go to my bookings
    </button>
  </Page>
);