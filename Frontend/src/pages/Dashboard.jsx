

import React, { useEffect, useState } from 'react';
import { FOOD, RESTS, TABLES } from '../data/restaurants.js';
import { LoginGate } from '../components/LoginGate.jsx';
import { fmt } from '../utils/helpers.js';

// Dashboard tabs for all three HungryTo roles.
const ADMIN_TABS = [
  ['overview', 'Overview'],
  ['restaurants', 'Restaurants'],
  ['customers', 'Customers'],
  ['bookings', 'Bookings'],
  ['payments', 'Payments'],
  ['categories', 'Restaurant categories'],
  ['reports', 'Reports & analytics'],
  ['reviews', 'Feedback & reviews'],
  ['notifications', 'Notifications'],
  ['settings', 'System settings'],
  ['profile', 'Admin profile']
];

const REST_TABS = [
  ['overview', 'Dashboard'],
  ['bookings', 'Bookings'],
  ['orders', 'Orders'],
  ['tables', 'Tables & slots'],
  ['menu', 'Menu'],
  ['customers', 'Customers'],
  ['notifications', 'Notifications'],
  ['profile', 'Restaurant profile'],
  ['support', 'Support & FAQ']
];

const CUSTOMER_TABS = [
  ['overview', 'My Dashboard'],
  ['bookings', 'My Bookings'],
  ['payments', 'My Payments'],
  ['notifications', 'Notifications'],
  ['profile', 'My Profile'],
  ['support', 'Help & Support']
];

const INITIAL_RESTAURANTS = RESTS.map((r, i) => ({
  ...r,
<<<<<<< HEAD
  status: 'Approved',
=======
  status: i < 4 ? 'Approved' : 'Pending',
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  category: r.cat
}));

const INITIAL_CATEGORIES = [...new Set(RESTS.map(r => r.cat))];

const INITIAL_TABLES = TABLES.map(([name, seats, type]) => ({
  name,
  seats,
  type,
<<<<<<< HEAD
  active: true,
  restaurantId: 2001
=======
  active: true
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
}));

const panel = { padding: 24, borderRadius: 18 };

const field = {
  width: '100%',
  padding: '12px 14px',
  border: '1px solid #ddd',
  borderRadius: 10,
  background: '#fff',
  color: '#171717',
  marginTop: 6
};

// Save dashboard data in browser local storage.
function useSavedState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(`hungryto:dashboard:${key}`);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        `hungryto:dashboard:${key}`,
        JSON.stringify(value)
      );
    } catch {
      // Browser storage may be disabled.
    }
  }, [key, value]);

  return [value, setValue];
}

function SectionTitle({ eyebrow, title, children }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'end',
      gap: 16,
      flexWrap: 'wrap',
      marginBottom: 22
    }}>
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h3 style={{ fontSize: 34, margin: '6px 0 0' }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Empty({ children = 'Nothing to show yet.' }) {
  return (
    <p className="muted" style={{ padding: '18px 0' }}>
      {children}
    </p>
  );
}

function Status({ value }) {
  return (
    <span
      className="tag"
      style={{ display: 'inline-block', textTransform: 'capitalize' }}
    >
      {value}
    </span>
  );
}

function Action({
  children,
  onClick,
  secondary = false,
  disabled = false
}) {
  return (
    <button
      type="button"
      className={'btn sm ' + (secondary ? 'btn-g' : 'btn-o')}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Stat({ label, value }) {
  return (
    <div className="glass" style={panel}>
      <div className="eyebrow">{label}</div>
      <div style={{
        fontSize: 30,
        fontWeight: 700,
        marginTop: 8
      }}>
        {value}
      </div>
    </div>
  );
}

export function Dashboard({
  go,
  avail = {},
  setAvail,
  bookings = [],
  setBookings,
  notify,
  reviews = [],
  setReviews,
  user,
  users = [],
  setUsers
}) {
  const isAdmin = user?.role === 'admin';
  const isCustomer = user?.role === 'customer';
  const isRestaurant = user?.role === 'restaurant';

  const [tab, setTab] = useState('overview');

  const [restaurants, setRestaurants] = useSavedState(
    'restaurants',
    INITIAL_RESTAURANTS
  );

  const [categories, setCategories] = useSavedState(
    'categories',
    INITIAL_CATEGORIES
  );

  const [menuItems, setMenuItems] = useSavedState(
    'menu-items',
    FOOD.map(x => ({ ...x, active: true }))
  );

  const [tables, setTables] = useSavedState(
    'tables',
    INITIAL_TABLES
  );

  const [notifications, setNotifications] = useSavedState(
    `dashboard-notifications-${user?.email || 'guest'}`,
    []
  );

  const [profile, setProfile] = useSavedState(
    `profile-${user?.email || 'guest'}`,
    {
      name: user?.name || '',
      phone: user?.phone || '',
      description: 'Welcome to our restaurant.',
      openTime: '10:00',
      closeTime: '23:00'
    }
  );

  const [newCategory, setNewCategory] = useState('');

  const [newDish, setNewDish] = useState({
    name: '',
    price: '',
    category: 'Mains'
  });

  const [newTable, setNewTable] = useState({
    name: '',
    seats: '2',
    type: 'Family'
  });

  const [faq, setFaq] = useSavedState(
<<<<<<< HEAD
    `restaurant-faq-${user?.email || 'guest'}`,
=======
    'restaurant-faq',
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
    [
      {
        q: 'How can a customer cancel a booking?',
        a: 'Customers can cancel eligible bookings from My Bookings.'
      }
    ]
  );

  const [faqDraft, setFaqDraft] = useState({
    q: '',
    a: ''
  });

  // Find the restaurant associated with the logged-in restaurant account.
<<<<<<< HEAD
  const restaurant = isRestaurant
    ? restaurants.find(r => Number(r.id) === Number(user?.restaurantId)) ||
      restaurants.find(r => r.ownerEmail?.toLowerCase() === user?.email?.toLowerCase())
    : null;
=======
  const restaurant =
    restaurants.find(r => r.name === user?.name) || restaurants[0];
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a

  // Each role sees only its own relevant bookings.
  const ownBookings = isAdmin
    ? bookings
    : isCustomer
      ? bookings.filter(
          b => b.owner === user?.email || b.email === user?.email
        )
<<<<<<< HEAD
      : bookings.filter(b => restaurant && Number(b.rid) === Number(restaurant.id));
=======
      : bookings.filter(b => b.rid === restaurant?.id);
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a

  const revenue = ownBookings
    .filter(b => !['Rejected', 'Cancelled'].includes(b.status))
    .reduce((sum, b) => sum + Number(b.paid || 0), 0);

  const pending = ownBookings.filter(
    b => b.status === 'Pending'
  );

  const confirmed = ownBookings.filter(
    b => b.status === 'Confirmed'
  );

  const completed = ownBookings.filter(
    b => b.status === 'Completed'
  );

  const sendNotice = message => {
    setNotifications(items => [
      {
        id: Date.now(),
        message,
        time: new Date().toLocaleString('en-IN')
      },
      ...items
    ]);

    notify?.(message);
  };

  const updateBooking = (id, changes, message) => {
    setBookings(items =>
      items.map(b =>
        b.id === id ? { ...b, ...changes } : b
      )
    );

    sendNotice(message);
  };

  const updateRestaurant = (id, changes, message) => {
    setRestaurants(items =>
      items.map(r =>
        r.id === id ? { ...r, ...changes } : r
      )
    );

    sendNotice(message);
  };

  const printReport = () => window.print();

  if (
    !user ||
    !['admin', 'restaurant', 'customer'].includes(user.role)
  ) {
    return (
      <LoginGate
        go={go}
        title="HungryTo Dashboard"
        text="Please log in to access your dashboard."
      />
    );
  }

<<<<<<< HEAD
  if (isRestaurant && (!restaurant || restaurant.status !== 'Approved')) {
    const status = restaurant?.status || 'Application not found';
    return (
      <section className="sec">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <div className="glass" style={{ ...panel, textAlign: 'center' }}>
            <div className="eyebrow">Restaurant application</div>
            <h2 style={{ fontSize: 36, margin: '10px 0' }}>
              {status === 'Pending' ? 'Your application is under review' : status}
            </h2>
            <p className="muted" style={{ lineHeight: 1.7 }}>
              {status === 'Pending'
                ? 'Your restaurant profile and menu have been submitted. Customers will not see your restaurant until an admin approves it.'
                : status === 'Rejected'
                  ? 'Your restaurant application was not approved. Please contact HungryTo support for the next steps.'
                  : status === 'Suspended'
                    ? 'Your restaurant is currently suspended and is hidden from customers.'
                    : 'We could not find a restaurant application linked to this account. Please contact HungryTo support.'}
            </p>
            {restaurant && (
              <div className="dish" style={{ marginTop: 20, textAlign: 'left' }}>
                <div style={{ flex: 1 }}>
                  <b>{restaurant.name}</b>
                  <p className="muted" style={{ fontSize: 13 }}>
                    {restaurant.category || restaurant.cat} · {restaurant.area}
                  </p>
                </div>
                <Status value={status} />
              </div>
            )}
            <button className="btn btn-g" style={{ marginTop: 20 }} onClick={() => go('home')}>
              Back to HungryTo
            </button>
          </div>
        </div>
      </section>
    );
  }

=======
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  const tabs = isAdmin
    ? ADMIN_TABS
    : isCustomer
      ? CUSTOMER_TABS
      : REST_TABS;

  const title = isAdmin
    ? 'Admin control centre'
    : isCustomer
      ? `Welcome, ${user.name?.split(' ')[0] || 'Customer'}`
      : restaurant?.name || 'Restaurant dashboard';

  const visibleMenu = menuItems.filter(
    item => isAdmin || item.rid === restaurant?.id
  );

<<<<<<< HEAD
  const visibleTables = isAdmin
    ? tables
    : tables.filter(t => Number(t.restaurantId) === Number(restaurant?.id));
=======
  const visibleTables = tables;
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a

  // Common booking list. Customers can view but cannot manage restaurant bookings.
  const bookingRows = (
    <div className="stack">
      {ownBookings.length ? (
        ownBookings.map(b => (
          <div
            className="glass row"
            key={b.id}
            style={{
              padding: 18,
              gap: 14,
              alignItems: 'center'
            }}
          >
            <div style={{ flex: 1, minWidth: 190 }}>
              <b>{b.id} · {b.name}</b>

              <p className="muted" style={{
                fontSize: 13,
                marginTop: 5
              }}>
                {b.date} · {b.slot} · {b.party} guests · Table{' '}
                {b.tables?.join(', ') || 'Not assigned'}
              </p>

              <p className="muted" style={{ fontSize: 13 }}>
                Pre-order:{' '}
                {b.items?.length
                  ? b.items.map(x => `${x.q}× ${x.name}`).join(', ')
                  : 'No food items'}
              </p>

              {b.assignedTable && (
                <p className="muted" style={{ fontSize: 13 }}>
                  Assigned table: {b.assignedTable}
                </p>
              )}
            </div>

            <Status value={b.status} />

            {isAdmin && (
              <div style={{
                display: 'flex',
                gap: 7,
                flexWrap: 'wrap'
              }}>
                {b.status === 'Pending' && (
                  <>
                    <Action
                      onClick={() =>
                        updateBooking(
                          b.id,
                          { status: 'Confirmed' },
                          `Booking ${b.id} approved`
                        )
                      }
                    >
                      Approve
                    </Action>

                    <Action
                      secondary
                      onClick={() =>
                        updateBooking(
                          b.id,
                          {
                            status: 'Rejected',
                            refund: b.paid || 0
                          },
                          `Booking ${b.id} rejected; refund marked for processing`
                        )
                      }
                    >
                      Reject
                    </Action>
                  </>
                )}

                {b.status === 'Confirmed' && (
                  <Action
                    onClick={() =>
                      updateBooking(
                        b.id,
                        { status: 'Completed' },
                        `Booking ${b.id} completed`
                      )
                    }
                  >
                    Complete
                  </Action>
                )}
              </div>
            )}

            {isRestaurant && (
              <div style={{
                display: 'flex',
                gap: 7,
                flexWrap: 'wrap'
              }}>
                {b.status === 'Pending' && (
                  <>
                    <Action
                      onClick={() =>
                        updateBooking(
                          b.id,
                          { status: 'Confirmed' },
                          `Booking ${b.id} accepted`
                        )
                      }
                    >
                      Accept booking
                    </Action>

                    <Action
                      secondary
                      onClick={() =>
                        updateBooking(
                          b.id,
                          {
                            status: 'Rejected',
                            refund: b.paid || 0
                          },
                          `Booking ${b.id} rejected`
                        )
                      }
                    >
                      Reject
                    </Action>
                  </>
                )}

                {b.status === 'Confirmed' && (
                  <>
                    <Action
                      onClick={() =>
                        updateBooking(
                          b.id,
                          { status: 'Completed' },
                          `Booking ${b.id} completed`
                        )
                      }
                    >
                      Complete
                    </Action>

                    <Action
                      secondary
                      onClick={() => {
                        const assigned = window.prompt(
                          'Assign table number',
                          b.tables?.[0] || 'T-01'
                        );

                        if (assigned?.trim()) {
                          updateBooking(
                            b.id,
                            {
                              tableAssigned: true,
                              assignedTable: assigned.trim()
                            },
                            `Table ${assigned.trim()} assigned for ${b.id}`
                          );
                        }
                      }}
                    >
                      Assign table
                    </Action>
                  </>
                )}
              </div>
            )}
          </div>
        ))
      ) : (
        <Empty>
          {isCustomer
            ? 'You have not made any bookings yet.'
            : 'No bookings have been created yet. Customer bookings will appear here.'}
        </Empty>
      )}
    </div>
  );

  return (
    <section className="sec">
      <div className="wrap">

        <div className="eyebrow">
          {isAdmin
            ? 'Admin module'
            : isCustomer
              ? 'Customer module'
              : 'Restaurant module'}
        </div>

        <h2 style={{
          fontSize: 48,
          margin: '8px 0 22px'
        }}>
          {title}
        </h2>

        {/* Role-specific dashboard navigation */}
        <div
          className="chips"
          style={{ marginBottom: 26, gap: 8 }}
        >
          {tabs.map(([key, label]) => (
            <button
              key={key}
              className={'chip ' + (tab === key ? 'on' : '')}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* CUSTOMER DASHBOARD */}
        {isCustomer && tab === 'overview' && (
          <>
            <div className="stats4" style={{ marginBottom: 24 }}>
              <Stat
                label="Total bookings"
                value={ownBookings.length}
              />

              <Stat
                label="Upcoming / confirmed"
                value={confirmed.length}
              />

              <Stat
                label="Pending bookings"
                value={pending.length}
              />

              <Stat
                label="Amount paid"
                value={fmt(revenue)}
              />
            </div>

            <div className="split">
              <div className="glass" style={panel}>
                <SectionTitle
                  eyebrow="Your reservations"
                  title="Recent bookings"
                />

                {bookingRows}

                <div style={{ marginTop: 18 }}>
                  <Action onClick={() => setTab('bookings')}>
                    View all bookings
                  </Action>
                </div>
              </div>

              <aside className="glass" style={panel}>
                <SectionTitle
                  eyebrow="Quick actions"
                  title="Explore HungryTo"
                />

                <div className="stack">
                  <button
                    className="btn btn-o"
                    onClick={() => go('restaurants')}
                  >
                    Explore restaurants →
                  </button>

                  <button
                    className="btn btn-g"
                    onClick={() => go('book')}
                  >
                    Book a table →
                  </button>

                  <button
                    className="btn btn-g"
                    onClick={() => go('bookings')}
                  >
                    My bookings →
                  </button>

                  <button
                    className="btn btn-g"
                    onClick={() => setTab('profile')}
                  >
                    My profile →
                  </button>
                </div>

                <p className="muted" style={{
                  marginTop: 20,
                  fontSize: 13
                }}>
                  Manage your restaurant reservations and pre-orders
                  from one place.
                </p>
              </aside>
            </div>
          </>
        )}

        {isCustomer && tab === 'bookings' && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Your reservations"
              title="My bookings"
            />

            {bookingRows}

            <div style={{ marginTop: 20 }}>
              <Action onClick={() => go('book')}>
                Book another table
              </Action>
            </div>
          </div>
        )}

        {isCustomer && tab === 'payments' && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Payment history"
              title="My payments"
            />

            {ownBookings.length ? (
              ownBookings.map(b => (
                <div className="dish" key={b.id}>
                  <div style={{ flex: 1 }}>
                    <b>{b.id} · {b.name}</b>

                    <p className="muted" style={{ fontSize: 13 }}>
                      Method: {b.method || 'Demo'} · Paid:{' '}
                      {fmt(b.paid || 0)}
                    </p>

                    <p className="muted" style={{ fontSize: 13 }}>
                      Refund: {fmt(b.refund || 0)}
                    </p>
                  </div>

                  <Status
                    value={
                      b.refund
                        ? 'Refund recorded'
                        : b.paid
                          ? 'Payment recorded'
                          : 'Payment pending'
                    }
                  />
                </div>
              ))
            ) : (
              <Empty>No payment records found.</Empty>
            )}

            <p className="muted" style={{
              fontSize: 13,
              marginTop: 16
            }}>
              Payment records shown here are demo records.
              No live payment gateway is connected.
            </p>
          </div>
        )}

        {/* RESTAURANT AND ADMIN OVERVIEW */}
        {tab === 'overview' && !isCustomer && (
          <>
            <div className="stats4" style={{ marginBottom: 24 }}>
              <Stat
                label={isAdmin ? 'Registered accounts' : 'Total bookings'}
                value={isAdmin ? users.length : ownBookings.length}
              />

              <Stat
                label="Pending bookings"
                value={pending.length}
              />

              <Stat
                label={isAdmin ? 'Restaurants' : 'Menu items'}
                value={isAdmin ? restaurants.length : visibleMenu.length}
              />

              <Stat
                label="Recorded payments"
                value={fmt(revenue)}
              />
            </div>

            <div className="split">
              <div className="glass" style={panel}>
                <SectionTitle
                  eyebrow="Booking workflow"
                  title={
                    isAdmin
                      ? 'Recent platform bookings'
                      : 'Today’s bookings'
                  }
                />

                {bookingRows}
              </div>

              <aside className="glass" style={panel}>
                <SectionTitle
                  eyebrow="Quick actions"
                  title="Manage HungryTo"
                />

                <div className="stack">
                  {(isAdmin
                    ? [
                        ['restaurants', 'Review restaurants'],
                        ['customers', 'Manage customers'],
                        ['reports', 'Open reports']
                      ]
                    : [
                        ['menu', 'Update menu'],
                        ['tables', 'Manage tables & slots'],
                        ['notifications', 'View notifications']
                      ]
                  ).map(([key, label]) => (
                    <button
                      className="btn btn-g"
                      key={key}
                      onClick={() => setTab(key)}
                    >
                      {label} →
                    </button>
                  ))}
                </div>

                <p className="muted" style={{
                  marginTop: 20,
                  fontSize: 13
                }}>
                  Dashboard actions follow the role-specific
                  HungryTo use-case and activity diagrams.
                </p>
              </aside>
            </div>
          </>
        )}

        {/* ADMIN: RESTAURANTS */}
        {tab === 'restaurants' && isAdmin && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Manage restaurants"
              title="Restaurant applications & directory"
            />

            {restaurants.map(r => (
              <div
                className="dish"
                key={r.id}
                style={{ flexWrap: 'wrap' }}
              >
                <div style={{ flex: 1, minWidth: 180 }}>
                  <b>{r.name}</b>
                  <p className="muted" style={{ fontSize: 13 }}>
                    {r.category} · {r.area} · ID {r.id}
<<<<<<< HEAD
                    {r.ownerEmail && <><br />Owner: {r.ownerName || 'Restaurant owner'} · {r.ownerEmail}</>}
=======
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
                  </p>
                </div>

                <Status value={r.status} />

                <div style={{
                  display: 'flex',
                  gap: 7,
                  flexWrap: 'wrap'
                }}>
                  {r.status !== 'Approved' && (
                    <Action
                      onClick={() =>
                        updateRestaurant(
                          r.id,
                          { status: 'Approved' },
                          `${r.name} approved`
                        )
                      }
                    >
                      Approve
                    </Action>
                  )}

                  {r.status !== 'Rejected' && (
                    <Action
                      secondary
                      onClick={() =>
                        updateRestaurant(
                          r.id,
                          { status: 'Rejected' },
                          `${r.name} rejected`
                        )
                      }
                    >
                      Reject
                    </Action>
                  )}

                  {r.status !== 'Suspended' && (
                    <Action
                      secondary
                      onClick={() =>
                        updateRestaurant(
                          r.id,
                          { status: 'Suspended' },
                          `${r.name} suspended`
                        )
                      }
                    >
                      Suspend
                    </Action>
                  )}

                  {r.status !== 'Approved' && (
                    <Action
                      onClick={() =>
                        updateRestaurant(
                          r.id,
                          { status: 'Approved' },
                          `${r.name} reactivated`
                        )
                      }
                    >
                      Activate
                    </Action>
                  )}

                  <Action
                    secondary
                    onClick={() => {
                      const name = window.prompt(
                        'Restaurant name',
                        r.name
                      );

                      if (name?.trim()) {
                        updateRestaurant(
                          r.id,
                          { name: name.trim() },
                          'Restaurant details updated'
                        );
                      }
                    }}
                  >
                    Edit
                  </Action>

                  <Action
                    secondary
                    onClick={() => {
                      if (
                        window.confirm(
                          `Delete ${r.name} from this demo directory?`
                        )
                      ) {
                        setRestaurants(items =>
                          items.filter(x => x.id !== r.id)
                        );

                        sendNotice(`${r.name} deleted`);
                      }
                    }}
                  >
                    Delete
                  </Action>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ADMIN: CUSTOMERS */}
        {tab === 'customers' && isAdmin && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Manage customers"
              title="Customer accounts"
            />

            {users.length ? (
              users.map((u, i) => (
                <div className="dish" key={u.email || i}>
                  <div style={{ flex: 1 }}>
                    <b>{u.name}</b>
                    <p className="muted" style={{ fontSize: 13 }}>
                      {u.email} · {u.role}
                    </p>
                  </div>

                  <Status value={u.blocked ? 'Blocked' : 'Active'} />

                  <Action
                    secondary
                    onClick={() =>
                      setUsers(items =>
                        items.map(x =>
                          x.email === u.email
                            ? { ...x, blocked: !x.blocked }
                            : x
                        )
                      )
                    }
                  >
                    {u.blocked ? 'Unblock' : 'Block'}
                  </Action>

                  <Action
                    secondary
                    onClick={() => {
                      if (
                        window.confirm(`Delete account ${u.email}?`)
                      ) {
                        setUsers(items =>
                          items.filter(x => x.email !== u.email)
                        );
                      }
                    }}
                  >
                    Delete
                  </Action>
                </div>
              ))
            ) : (
              <Empty>No customer accounts registered in this session.</Empty>
            )}
          </div>
        )}

        {/* BOOKINGS */}
        {tab === 'bookings' && !isCustomer && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Manage bookings"
              title={
                isAdmin
                  ? 'All platform bookings'
                  : 'Restaurant reservations'
              }
            />
            {bookingRows}
          </div>
        )}

        {/* ADMIN: PAYMENTS */}
        {tab === 'payments' && isAdmin && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Manage payments"
              title="Payment verification & refunds"
            />

            {bookings.length ? (
              bookings.map(b => (
                <div className="dish" key={b.id}>
                  <div style={{ flex: 1 }}>
                    <b>{b.id} · {b.name}</b>

                    <p className="muted" style={{ fontSize: 13 }}>
                      Method: {b.method || 'Demo'} · Amount:{' '}
                      {fmt(b.paid || 0)} · Refund: {fmt(b.refund || 0)}
                    </p>
                  </div>

                  <Status
                    value={
                      b.refund
                        ? 'Refund recorded'
                        : b.status === 'Pending'
                          ? 'Awaiting booking approval'
                          : 'Payment recorded'
                    }
                  />

                  {b.status === 'Rejected' && !b.refund && (
                    <Action
                      onClick={() =>
                        updateBooking(
                          b.id,
                          { refund: b.paid || 0 },
                          `Refund recorded for ${b.id}`
                        )
                      }
                    >
                      Process refund
                    </Action>
                  )}

                  {b.status !== 'Rejected' && (
                    <Action
                      secondary
                      onClick={() =>
                        sendNotice(
                          `Payment for ${b.id} verified in demo mode`
                        )
                      }
                    >
                      Verify payment
                    </Action>
                  )}
                </div>
              ))
            ) : (
              <Empty>No payment transactions yet.</Empty>
            )}

            <p className="muted" style={{
              fontSize: 13,
              marginTop: 16
            }}>
              Payment verification and refund buttons demonstrate
              the workflow only. No bank, UPI or payment gateway
              is connected.
            </p>
          </div>
        )}

        {/* ADMIN: CATEGORIES */}
        {tab === 'categories' && isAdmin && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Restaurant categories"
              title="Manage categories"
            />

            <form
              onSubmit={e => {
                e.preventDefault();

                const value = newCategory.trim();

                if (value && !categories.includes(value)) {
                  setCategories(items => [...items, value]);
                  setNewCategory('');
                  sendNotice(`Category ${value} added`);
                }
              }}
              style={{
                display: 'flex',
                gap: 10,
                flexWrap: 'wrap',
                marginBottom: 18
              }}
            >
              <input
                style={{ ...field, maxWidth: 340, margin: 0 }}
                value={newCategory}
                onChange={e => setNewCategory(e.target.value)}
                maxLength={40}
                placeholder="New restaurant category"
              />

              <button className="btn btn-o" type="submit">
                Add category
              </button>
            </form>

            {categories.map(c => (
              <div className="dish" key={c}>
                <b>{c}</b>

                <Action
                  secondary
                  onClick={() => {
                    if (window.confirm(`Remove category ${c}?`)) {
                      setCategories(items =>
                        items.filter(x => x !== c)
                      );
                    }
                  }}
                >
                  Delete
                </Action>
              </div>
            ))}
          </div>
        )}

        {/* ADMIN: REPORTS */}
        {tab === 'reports' && isAdmin && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Reports & analytics"
              title="Platform summary"
            >
              <Action onClick={printReport}>
                Export / Print PDF
              </Action>
            </SectionTitle>

            <div className="stats4">
              <Stat label="Bookings" value={bookings.length} />

              <Stat
                label="Confirmed"
                value={bookings.filter(
                  b => b.status === 'Confirmed'
                ).length}
              />

              <Stat
                label="Completed"
                value={bookings.filter(
                  b => b.status === 'Completed'
                ).length}
              />

              <Stat
                label="Revenue recorded"
                value={fmt(revenue)}
              />
            </div>

            <h4 style={{
              fontSize: 22,
              margin: '28px 0 12px'
            }}>
              Booking report
            </h4>

            {bookingRows}

            <p className="muted" style={{
              fontSize: 13,
              marginTop: 18
            }}>
              Use your browser’s print dialog and choose
              “Save as PDF” to export this report.
            </p>
          </div>
        )}

        {/* ADMIN: REVIEWS */}
        {tab === 'reviews' && isAdmin && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Feedback & reviews"
              title="Customer reviews"
            />

            {reviews.length ? (
              reviews.map(rv => (
                <div className="dish" key={rv.bid}>
                  <div style={{ flex: 1 }}>
                    <b>{rv.rating}★ · {rv.name}</b>

                    <p className="muted" style={{ fontSize: 13 }}>
                      {rv.comment}
                    </p>
                  </div>

                  <Action
                    secondary
                    onClick={() =>
                      setReviews(items =>
                        items.filter(x => x.bid !== rv.bid)
                      )
                    }
                  >
                    Delete review
                  </Action>
                </div>
              ))
            ) : (
              <Empty>No customer reviews submitted yet.</Empty>
            )}
          </div>
        )}

        {/* NOTIFICATIONS */}
        {tab === 'notifications' && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Notifications"
              title={
                isAdmin
                  ? 'Admin notification centre'
                  : isCustomer
                    ? 'My notifications'
                    : 'Restaurant notifications'
              }
            >
              {!isCustomer && (
                <Action
                  onClick={() =>
                    sendNotice(
                      isAdmin
                        ? 'Admin notification sent to the demo notification centre'
                        : 'Waiting customers have been notified in demo mode'
                    )
                  }
                >
                  Send notification
                </Action>
              )}
            </SectionTitle>

            {notifications.length ? (
              notifications.map(n => (
                <div className="dish" key={n.id}>
                  <span>{n.message}</span>

                  <span className="muted" style={{ fontSize: 12 }}>
                    {n.time}
                  </span>
                </div>
              ))
            ) : (
              <Empty>
                No new notifications. Booking and management
                updates will appear here.
              </Empty>
            )}
          </div>
        )}

        {/* ADMIN: SETTINGS */}
        {tab === 'settings' && isAdmin && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Manage system settings"
              title="System preferences"
            />

            <div className="dish">
              <div>
                <b>Dining time rules</b>
                <p className="muted" style={{ fontSize: 13 }}>
                  Default booking slots are configured in the booking module.
                </p>
              </div>

              <Action
                secondary
                onClick={() =>
                  sendNotice(
                    'Dining time rules opened; edit the slot settings in the project configuration'
                  )
                }
              >
                View rules
              </Action>
            </div>

            <div className="dish">
              <div>
                <b>Commission rate</b>
                <p className="muted" style={{ fontSize: 13 }}>
                  Demo platform commission: 5%
                </p>
              </div>

              <Action
                secondary
                onClick={() => {
                  const v = window.prompt(
                    'Set demo commission percentage',
                    '5'
                  );

                  if (v !== null && /^\d{1,2}$/.test(v)) {
                    sendNotice(
                      `Commission rate set to ${v}% in demo session`
                    );
                  }
                }}
              >
                Edit rate
              </Action>
            </div>

            <div className="dish">
              <div>
                <b>FAQ management</b>
                <p className="muted" style={{ fontSize: 13 }}>
                  Manage help content shown in the dashboard.
                </p>
              </div>

              <Action onClick={() => setTab('support')}>
                Open FAQ
              </Action>
            </div>

            <div className="dish">
              <div>
                <b>Chatbot settings</b>
                <p className="muted" style={{ fontSize: 13 }}>
                  The current chatbot uses local sample responses.
                </p>
              </div>

              <Status value="Demo mode" />
            </div>
          </div>
        )}

        {/* RESTAURANT: MENU */}
        {tab === 'menu' && isRestaurant && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Manage menus"
              title="Restaurant menu"
            />

            <form
              onSubmit={e => {
                e.preventDefault();

                const name = newDish.name.trim();
                const price = Number(newDish.price);

                if (
                  !name ||
                  !Number.isFinite(price) ||
                  price <= 0
                ) {
                  return;
                }

                setMenuItems(items => [
                  ...items,
                  {
                    id: Date.now(),
                    rid: restaurant.id,
                    name,
                    price,
                    cat: newDish.category,
                    veg: true,
                    active: true
                  }
                ]);

                setNewDish({
                  name: '',
                  price: '',
                  category: 'Mains'
                });

                sendNotice(`${name} added to menu`);
              }}
              className="grid3"
              style={{
                alignItems: 'end',
                marginBottom: 20
              }}
            >
              <label>
                Dish name
                <input
                  style={field}
                  value={newDish.name}
                  onChange={e =>
                    setNewDish({
                      ...newDish,
                      name: e.target.value
                    })
                  }
                  maxLength={60}
                  required
                />
              </label>

              <label>
                Price (₹)
                <input
                  style={field}
                  type="number"
                  min="1"
                  max="100000"
                  value={newDish.price}
                  onChange={e =>
                    setNewDish({
                      ...newDish,
                      price: e.target.value
                    })
                  }
                  required
                />
              </label>

              <label>
                Category
                <select
                  style={field}
                  value={newDish.category}
                  onChange={e =>
                    setNewDish({
                      ...newDish,
                      category: e.target.value
                    })
                  }
                >
                  <option>Starters</option>
                  <option>Mains</option>
                  <option>Breads</option>
                  <option>Desserts</option>
                  <option>Drinks</option>
                </select>
              </label>

              <button className="btn btn-o" type="submit">
                Add menu item
              </button>
            </form>

            {visibleMenu.map(item => (
              <div className="dish" key={item.id}>
                <div style={{ flex: 1 }}>
                  <b>{item.name}</b>

                  <p className="muted" style={{ fontSize: 13 }}>
                    {item.cat} · {fmt(item.price)}
                  </p>
                </div>

                <Status
                  value={item.active ? 'Available' : 'Unavailable'}
                />

                <Action
                  secondary
                  onClick={() => {
                    setMenuItems(items =>
                      items.map(x =>
                        x.id === item.id
                          ? { ...x, active: !x.active }
                          : x
                      )
                    );

                    setAvail?.(items => ({
                      ...items,
                      [item.id]: item.active
                    }));

                    sendNotice(`${item.name} availability updated`);
                  }}
                >
                  {item.active
                    ? 'Mark unavailable'
                    : 'Mark available'}
                </Action>

                <Action
                  secondary
                  onClick={() =>
                    setMenuItems(items =>
                      items.filter(x => x.id !== item.id)
                    )
                  }
                >
                  Delete
                </Action>
              </div>
            ))}
          </div>
        )}

        {/* RESTAURANT: PRE-ORDERS */}
        {tab === 'orders' && isRestaurant && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Manage orders"
              title="Pre-orders"
            />

            {ownBookings.filter(b => b.items?.length).length ? (
              ownBookings
                .filter(b => b.items?.length)
                .map(b => (
                  <div className="dish" key={b.id}>
                    <div style={{ flex: 1 }}>
                      <b>{b.id} · {b.name}</b>

                      <p className="muted" style={{ fontSize: 13 }}>
                        {b.items.map(
                          x => `${x.q}× ${x.name}`
                        ).join(', ')}
                      </p>
                    </div>

                    <Status value={b.status} />

                    {b.status === 'Pending' && (
                      <Action
                        onClick={() =>
                          updateBooking(
                            b.id,
                            { status: 'Confirmed' },
                            `Order ${b.id} accepted`
                          )
                        }
                      >
                        Accept order
                      </Action>
                    )}
                  </div>
                ))
            ) : (
              <Empty>No pre-orders received yet.</Empty>
            )}
          </div>
        )}

        {/* RESTAURANT: TABLES */}
        {tab === 'tables' && isRestaurant && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Manage tables & slots"
              title="Table availability"
            />

            <form
              onSubmit={e => {
                e.preventDefault();

                if (!newTable.name.trim()) return;

                setTables(items => [
                  ...items,
                  {
                    ...newTable,
<<<<<<< HEAD
                    id: Date.now(),
                    restaurantId: restaurant.id,
=======
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
                    seats: Number(newTable.seats),
                    active: true
                  }
                ]);

                setNewTable({
                  name: '',
                  seats: '2',
                  type: 'Family'
                });

                sendNotice('New table added');
              }}
              className="grid3"
              style={{
                alignItems: 'end',
                marginBottom: 20
              }}
            >
              <label>
                Table name
                <input
                  style={field}
                  value={newTable.name}
                  onChange={e =>
                    setNewTable({
                      ...newTable,
                      name: e.target.value
                    })
                  }
                  placeholder="T-09"
                  required
                />
              </label>

              <label>
                Seats
                <input
                  style={field}
                  type="number"
                  min="1"
                  max="20"
                  value={newTable.seats}
                  onChange={e =>
                    setNewTable({
                      ...newTable,
                      seats: e.target.value
                    })
                  }
                />
              </label>

              <label>
                Table type
                <select
                  style={field}
                  value={newTable.type}
                  onChange={e =>
                    setNewTable({
                      ...newTable,
                      type: e.target.value
                    })
                  }
                >
                  <option>Family</option>
                  <option>Window</option>
                  <option>Booth</option>
                  <option>Private</option>
                </select>
              </label>

              <button className="btn btn-o" type="submit">
                Add table
              </button>
            </form>

            {visibleTables.map(t => (
<<<<<<< HEAD
              <div className="dish" key={t.id || `${restaurant?.id}-${t.name}`}>
=======
              <div className="dish" key={t.name}>
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
                <div style={{ flex: 1 }}>
                  <b>{t.name}</b>

                  <p className="muted" style={{ fontSize: 13 }}>
                    {t.seats} seats · {t.type}
                  </p>
                </div>

                <Status
                  value={t.active ? 'Available' : 'Unavailable'}
                />

                <Action
                  secondary
                  onClick={() =>
                    setTables(items =>
                      items.map(x =>
<<<<<<< HEAD
                        (t.id ? x.id === t.id : x.name === t.name)
=======
                        x.name === t.name
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
                          ? { ...x, active: !x.active }
                          : x
                      )
                    )
                  }
                >
                  {t.active ? 'Disable' : 'Enable'}
                </Action>

                <Action
                  secondary
                  onClick={() =>
                    setTables(items =>
                      items.filter(x => x.name !== t.name)
                    )
                  }
                >
                  Remove
                </Action>
              </div>
            ))}

            <p className="muted" style={{
              fontSize: 13,
              marginTop: 16
            }}>
              Time-slot rules are shared with the customer
              booking screen. This demo manages table availability only.
            </p>
          </div>
        )}

        {/* RESTAURANT: CUSTOMERS */}
        {tab === 'customers' && isRestaurant && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="View customers"
              title="Customers with bookings"
            />

            {ownBookings.length ? (
              [...new Map(
                ownBookings.map(b => [b.owner, b])
              ).values()].map((b, i) => (
                <div className="dish" key={b.owner || i}>
                  <div>
                    <b>{b.name}</b>

                    <p className="muted" style={{ fontSize: 13 }}>
                      Customer email: {b.owner || b.email || 'Not available'}
                    </p>
                  </div>

                  <Status value="Booking customer" />
                </div>
              ))
            ) : (
              <Empty>
                Customer details will appear after a booking is made.
              </Empty>
            )}
          </div>
        )}

        {/* PROFILE FOR ALL ROLES */}
        {tab === 'profile' && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow={
                isAdmin
                  ? 'Manage admin profile'
                  : isCustomer
                    ? 'Manage customer profile'
                    : 'Manage restaurant profile'
              }
              title="Profile details"
            />

            <form
              onSubmit={e => {
                e.preventDefault();
                sendNotice('Profile details saved in this demo session');
              }}
              style={{
                display: 'grid',
                gap: 14,
                maxWidth: 620
              }}
            >
              <label>
                {isAdmin
                  ? 'Admin name'
                  : isCustomer
                    ? 'Customer name'
                    : 'Restaurant name'}

                <input
                  style={field}
                  value={profile.name}
                  onChange={e =>
                    setProfile({
                      ...profile,
                      name: e.target.value
                    })
                  }
                  maxLength={60}
                />
              </label>

              <label>
                Contact phone
                <input
                  style={field}
                  value={profile.phone}
                  onChange={e =>
                    setProfile({
                      ...profile,
                      phone: e.target.value
                        .replace(/[^0-9+ -]/g, '')
                        .slice(0, 16)
                    })
                  }
                  maxLength={16}
                />
              </label>

              {!isCustomer && !isAdmin && (
                <>
                  <label>
                    Restaurant description
                    <textarea
                      style={{ ...field, minHeight: 100 }}
                      value={profile.description}
                      onChange={e =>
                        setProfile({
                          ...profile,
                          description: e.target.value
                        })
                      }
                      maxLength={300}
                    />
                  </label>

                  <div className="grid2">
                    <label>
                      Opening time
                      <input
                        style={field}
                        type="time"
                        value={profile.openTime || '10:00'}
                        onChange={e =>
                          setProfile({
                            ...profile,
                            openTime: e.target.value
                          })
                        }
                      />
                    </label>

                    <label>
                      Closing time
                      <input
                        style={field}
                        type="time"
                        value={profile.closeTime || '23:00'}
                        onChange={e =>
                          setProfile({
                            ...profile,
                            closeTime: e.target.value
                          })
                        }
                      />
                    </label>
                  </div>
                </>
              )}

              <button className="btn btn-o" type="submit">
                Save profile
              </button>
            </form>

            {!isCustomer && !isAdmin && (
              <div style={{ marginTop: 24 }}>
                <label className="lbl">
                  Upload restaurant photos
                </label>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={e =>
                    sendNotice(
                      `${e.target.files.length} photo(s) selected; persistent upload requires a backend storage service`
                    )
                  }
                />
              </div>
            )}

            <p className="muted" style={{
              fontSize: 13,
              marginTop: 16
            }}>
              Profile edits are held in the current browser session;
              they are not sent to a server.
            </p>
          </div>
        )}

        {/* SUPPORT & FAQ */}
        {tab === 'support' && (isRestaurant || isCustomer) && (
          <div className="glass" style={panel}>
            <SectionTitle
              eyebrow="Help and support"
              title="Frequently asked questions"
            />

            {faq.map((item, i) => (
              <div className="dish" key={i}>
                <div style={{ flex: 1 }}>
                  <b>{item.q}</b>

                  <p className="muted" style={{ fontSize: 13 }}>
                    {item.a}
                  </p>
                </div>

                {isRestaurant && (
                  <Action
                    secondary
                    onClick={() =>
                      setFaq(items =>
                        items.filter((_, n) => n !== i)
                      )
                    }
                  >
                    Delete
                  </Action>
                )}
              </div>
            ))}

            {isRestaurant && (
              <form
                onSubmit={e => {
                  e.preventDefault();

                  if (
                    faqDraft.q.trim() &&
                    faqDraft.a.trim()
                  ) {
                    setFaq(items => [...items, faqDraft]);

                    setFaqDraft({
                      q: '',
                      a: ''
                    });
                  }
                }}
                style={{
                  display: 'grid',
                  gap: 10,
                  maxWidth: 620,
                  marginTop: 20
                }}
              >
                <input
                  style={field}
                  placeholder="FAQ question"
                  value={faqDraft.q}
                  onChange={e =>
                    setFaqDraft({
                      ...faqDraft,
                      q: e.target.value
                    })
                  }
                  maxLength={120}
                />

                <textarea
                  style={field}
                  placeholder="Answer"
                  value={faqDraft.a}
                  onChange={e =>
                    setFaqDraft({
                      ...faqDraft,
                      a: e.target.value
                    })
                  }
                  maxLength={300}
                />

                <button className="btn btn-o" type="submit">
                  Add FAQ
                </button>
              </form>
            )}

            <div style={{ marginTop: 24 }}>
              <Action
                onClick={() =>
                  sendNotice('Support request submitted in demo mode')
                }
              >
                Contact support
              </Action>
            </div>
          </div>
        )}

        <p className="muted" style={{
          fontSize: 12,
          marginTop: 24
        }}>
          Demo implementation: changes are held in app state.
          Authentication, database persistence, real notifications,
          image storage and payment verification require the
          matching backend services.
        </p>

      </div>
    </section>
  );
}
