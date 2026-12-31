import React, { useState } from 'react';
import { Tools, Details, BarChart } from '../components/AdminTools.jsx';
import { fmt } from '../utils/helpers.js';
import { Graph } from '../components/ReportGraphs.jsx';

const panel = { padding: 24, borderRadius: 18 };
const num = v => Number(v || 0);
const text = (a, b) => String(a || '').localeCompare(String(b || ''));
const when = b => `${b.date || ''} ${b.slot || ''}`;

const payStatus = b =>
  b.refund ? 'Refund recorded'
    : b.status === 'Pending' ? 'Awaiting booking approval'
      : 'Payment recorded';

const Card = ({ eyebrow, title, extra, children }) => (
  <div className="glass" style={panel}>
    <div className="eyebrow">{eyebrow}</div>
    <h3 style={{ margin: '6px 0' }}>{title}</h3>
    {extra}
    {children}
  </div>
);

const Btn = ({ children, onClick, main }) => (
  <button type="button" className={'btn sm ' + (main ? 'btn-o' : 'btn-g')} onClick={onClick}>
    {children}
  </button>
);

const Row = ({ title, info, tag, children }) => (
  <div className="dish">
    <div style={{ flex: 1, minWidth: 190 }}>
      <b>{title}</b>
      <p className="muted" style={{ fontSize: 13 }}>{info}</p>
    </div>
    {tag && <span className="tag">{tag}</span>}
    {children && <div className="adm-actions">{children}</div>}
  </div>
);

export function AdminSections({
  tab, setTab, bookings, users, setUsers, restaurants, setRestaurants,
  categories, setCategories, menuItems, reviews, setReviews,
  notifications, sendNotice, updateBooking, updateRestaurant
}) {
  const [view, setView] = useState(null);
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const [writing, setWriting] = useState(false);

  const restName = b =>
    restaurants.find(r => Number(r.id) === Number(b.rid))?.name || b.name || 'Unknown';

  const live = b => !['Rejected', 'Cancelled'].includes(b.status);
  const revenue = list => list.filter(live).reduce((s, b) => s + num(b.paid), 0);

  const bookingSearch = b =>
    `${b.id} ${b.name} ${restName(b)} ${b.owner} ${b.email} ${b.date} ${b.slot}`;

  const bookingSorts = [
    ['Newest first', (a, b) => text(when(b), when(a))],
    ['Oldest first', (a, b) => text(when(a), when(b))],
    ['Guests: high to low', (a, b) => num(b.party) - num(a.party)],
    ['Amount: high to low', (a, b) => num(b.paid) - num(a.paid)]
  ];

  const bookingFilters = [
    { label: 'Status', get: b => b.status },
    { label: 'Restaurant', get: restName }
  ];

  const info = b =>
    `${b.date} · ${b.slot} · ${b.party} guests · Table ${b.assignedTable || b.tables?.join(', ') || 'Not assigned'}`;

  const food = b =>
    b.items?.length ? b.items.map(x => `${x.q}× ${x.name}`).join(', ') : 'No food items';

  const amountRange = { label: 'Amount (₹)', get: b => num(b.paid) };

  let content = null;

  if (tab === 'overview') {
    content = (
      <>
        <div className="stats4" style={{ marginBottom: 24 }}>
          {[
            ['Registered accounts', users.length],
            ['Pending bookings', bookings.filter(b => b.status === 'Pending').length],
            ['Restaurants', restaurants.length],
            ['Recorded payments', fmt(revenue(bookings))]
          ].map(([label, value]) => (
            <div className="glass" style={panel} key={label}>
              <div className="eyebrow">{label}</div>
              <div style={{ fontSize: 30, fontWeight: 700, marginTop: 8 }}>{value}</div>
            </div>
          ))}
        </div>

        <Card eyebrow="Booking information" title="Recent platform bookings">
          <Tools
            key="overview"
            noun="bookings"
            items={bookings}
            search={bookingSearch}
            sorts={bookingSorts}
            filters={[
              { label: 'Restaurant', get: restName },
              { label: 'Pre-order', get: b => (b.items?.length ? 'With food' : 'Without food') }
            ]}
            range={amountRange}
          >
            {list => list.map(b => (
              <Row
                key={b.id}
                title={`${b.id} · ${b.name}`}
                info={`${info(b)} · ${food(b)} · Paid ${fmt(num(b.paid))}`}
              />
            ))}
          </Tools>
        </Card>

        <div className="adm-actions" style={{ marginTop: 18 }}>
          <Btn onClick={() => setTab('restaurants')}>Review restaurants →</Btn>
          <Btn onClick={() => setTab('customers')}>Manage customers →</Btn>
          <Btn onClick={() => setTab('reports')}>Open reports →</Btn>
        </div>
      </>
    );
  }

  if (tab === 'restaurants') {
    content = (
      <Card eyebrow="Manage restaurants" title="Restaurant applications & directory">
        <Tools
          key="restaurants"
          noun="restaurants"
          items={restaurants}
          search={r => `${r.id} ${r.name} ${r.category} ${r.area} ${r.ownerName} ${r.ownerEmail}`}
          sorts={[
            ['Recommended'],
            ['Name: A to Z', (a, b) => text(a.name, b.name)],
            ['Rating: high to low', (a, b) => num(b.rating) - num(a.rating)],
            ['Price for two: low to high', (a, b) => num(a.priceForTwo) - num(b.priceForTwo)]
          ]}
          filters={[
            { label: 'Status', get: r => r.status },
            { label: 'Category', get: r => r.category || r.cat },
            { label: 'Area', get: r => r.area }
          ]}
          range={{ label: 'Price for two (₹)', get: r => num(r.priceForTwo) }}
        >
          {list => list.map(r => {
            const set = (status, word) =>
              updateRestaurant(r.id, { status }, `${r.name} ${word}`);
            return (
              <Row
                key={r.id}
                title={r.name}
                info={`${r.category} · ${r.area} · ID ${r.id}`}
                tag={r.status}
              >
                <Btn main onClick={() => setView({ type: 'restaurant', data: r })}>View</Btn>
                {r.status !== 'Approved' && <Btn onClick={() => set('Approved', 'approved')}>Approve</Btn>}
                {r.status !== 'Rejected' && <Btn onClick={() => set('Rejected', 'rejected')}>Reject</Btn>}
                {r.status !== 'Suspended' && <Btn onClick={() => set('Suspended', 'suspended')}>Suspend</Btn>}
                {r.status !== 'Approved' && <Btn onClick={() => set('Approved', 'reactivated')}>Activate</Btn>}
                <Btn onClick={() => {
                  const name = window.prompt('Restaurant name', r.name);
                  if (name?.trim()) {
                    updateRestaurant(r.id, { name: name.trim() }, 'Restaurant details updated');
                  }
                }}>Edit</Btn>
                <Btn onClick={() => {
                  if (window.confirm(`Delete ${r.name} from this demo directory?`)) {
                    setRestaurants(all => all.filter(x => x.id !== r.id));
                    sendNotice(`${r.name} deleted`);
                  }
                }}>Delete</Btn>
              </Row>
            );
          })}
        </Tools>
      </Card>
    );
  }

  if (tab === 'customers') {
    content = (
      <Card eyebrow="Manage customers" title="Customer accounts">
        <Tools
          key="customers"
          noun="customers"
          items={users}
          search={u => `${u.name} ${u.email} ${u.phone} ${u.role}`}
          sorts={[
            ['Default'],
            ['Name: A to Z', (a, b) => text(a.name, b.name)],
            ['Name: Z to A', (a, b) => text(b.name, a.name)]
          ]}
          filters={[
            { label: 'Status', get: u => (u.blocked ? 'Blocked' : 'Active') },
            { label: 'Role', get: u => u.role }
          ]}
        >
          {list => list.map(u => (
            <Row
              key={u.email}
              title={u.name}
              info={`${u.email} · ${u.role}`}
              tag={u.blocked ? 'Blocked' : 'Active'}
            >
              <Btn main onClick={() => setView({ type: 'customer', data: u })}>View</Btn>
              <Btn onClick={() => setUsers(all =>
                all.map(x => (x.email === u.email ? { ...x, blocked: !x.blocked } : x))
              )}>{u.blocked ? 'Unblock' : 'Block'}</Btn>
              <Btn onClick={() => {
                if (window.confirm(`Delete account ${u.email}?`)) {
                  setUsers(all => all.filter(x => x.email !== u.email));
                }
              }}>Delete</Btn>
            </Row>
          ))}
        </Tools>
      </Card>
    );
  }

  if (tab === 'bookings') {
    content = (
      <Card eyebrow="Manage bookings" title="All platform bookings">
        <Tools
          key="bookings"
          noun="bookings"
          items={bookings}
          search={bookingSearch}
          sorts={bookingSorts}
          filters={bookingFilters}
          range={amountRange}
        >
          {list => list.map(b => (
            <Row key={b.id} title={`${b.id} · ${b.name}`} info={`${info(b)} · ${food(b)}`} tag={b.status}>
              {b.status === 'Pending' && (
                <>
                  <Btn main onClick={() =>
                    updateBooking(b.id, { status: 'Confirmed' }, `Booking ${b.id} approved`)
                  }>Approve</Btn>
                  <Btn onClick={() =>
                    updateBooking(
                      b.id,
                      { status: 'Rejected', refund: b.paid || 0 },
                      `Booking ${b.id} rejected; refund marked for processing`
                    )
                  }>Reject</Btn>
                </>
              )}
              {b.status === 'Confirmed' && (
                <Btn main onClick={() =>
                  updateBooking(b.id, { status: 'Completed' }, `Booking ${b.id} completed`)
                }>Complete</Btn>
              )}
            </Row>
          ))}
        </Tools>
      </Card>
    );
  }

  if (tab === 'payments') {
    content = (
      <Card eyebrow="Manage payments" title="Payment verification & refunds">
        <Tools
          key="payments"
          noun="payments"
          items={bookings}
          search={bookingSearch}
          sorts={bookingSorts}
          filters={[
            { label: 'Payment status', get: payStatus },
            { label: 'Method', get: b => b.method || 'Demo' },
            { label: 'Restaurant', get: restName }
          ]}
          range={amountRange}
        >
          {list => list.map(b => (
            <Row
              key={b.id}
              title={`${b.id} · ${b.name}`}
              info={`Method: ${b.method || 'Demo'} · Amount: ${fmt(num(b.paid))} · Refund: ${fmt(num(b.refund))}`}
              tag={payStatus(b)}
            >
              {b.status === 'Rejected' && !b.refund && (
                <Btn main onClick={() =>
                  updateBooking(b.id, { refund: b.paid || 0 }, `Refund recorded for ${b.id}`)
                }>Process refund</Btn>
              )}
              {b.status !== 'Rejected' && (
                <Btn onClick={() => sendNotice(`Payment for ${b.id} verified in demo mode`)}>
                  Verify payment
                </Btn>
              )}
            </Row>
          ))}
        </Tools>
      </Card>
    );
  }

  if (tab === 'categories') {
    const used = c => restaurants.filter(r => (r.category || r.cat) === c).length;
    content = (
      <Card eyebrow="Restaurant categories" title="Manage categories">
        <form
          className="adm-form"
          onSubmit={e => {
            e.preventDefault();
            const value = category.trim();
            if (value && !categories.includes(value)) {
              setCategories(all => [...all, value]);
              setCategory('');
              sendNotice(`Category ${value} added`);
            }
          }}
        >
          <input
            className="adm-input"
            value={category}
            maxLength={40}
            placeholder="New restaurant category"
            onChange={e => setCategory(e.target.value)}
          />
          <button className="btn btn-o sm" type="submit">Add category</button>
        </form>

        <Tools
          key="categories"
          noun="categories"
          items={categories}
          search={c => c}
          sorts={[
            ['Default'],
            ['Name: A to Z', (a, b) => text(a, b)],
            ['Most restaurants', (a, b) => used(b) - used(a)]
          ]}
          filters={[{ label: 'Usage', get: c => (used(c) ? 'In use' : 'Empty') }]}
          range={{ label: 'Number of restaurants', get: used }}
        >
          {list => list.map(c => (
            <Row key={c} title={c} info={`${used(c)} restaurants`}>
              <Btn onClick={() => {
                if (window.confirm(`Remove category ${c}?`)) {
                  setCategories(all => all.filter(x => x !== c));
                }
              }}>Delete</Btn>
            </Row>
          ))}
        </Tools>
      </Card>
    );
  }

    if (tab === 'reports') {
    const group = (list, key, value) =>
      Object.entries(
        list.reduce((out, x) => {
          out[key(x)] = (out[key(x)] || 0) + value(x);
          return out;
        }, {})
      );
    const top = data => data.sort((a, b) => b[1] - a[1]).slice(0, 8);

    content = (
      <Card
        eyebrow="Reports & analytics"
        title="Platform summary"
        extra={<Btn main onClick={() => window.print()}>Export / Print PDF</Btn>}
      >
        <Tools
          key="reports"
          noun="reports"
          always
          items={bookings}
          search={bookingSearch}
          sorts={bookingSorts}
          filters={bookingFilters}
          range={amountRange}
        >
          {list => (
            <>
              <p><b>{list.length}</b> bookings · Revenue <b>{fmt(revenue(list))}</b></p>

              <Graph
                title="Bookings by status"
                data={['Pending', 'Confirmed', 'Completed', 'Rejected', 'Cancelled']
                  .map(s => [s, list.filter(b => b.status === s).length])}
              />
              <Graph
                title="Bookings by date"
                type="line"
                data={group(list, b => String(b.date), () => 1)
                  .sort((a, b) => text(a[0], b[0]))
                  .slice(-8)}
              />
              <Graph
                title="Bookings by restaurant (top 8)"
                data={top(group(list, restName, () => 1))}
              />
              <Graph
                title="Revenue by restaurant (top 8)"
                data={top(group(list.filter(live), restName, b => num(b.paid)))}
                format={fmt}
              />

              <h4>Booking report</h4>
              {list.length ? list.map(b => (
                <Row
                  key={b.id}
                  title={`${b.id} · ${b.name}`}
                  info={`${info(b)} · ${fmt(num(b.paid))}`}
                  tag={b.status}
                />
              )) : <p className="muted adm-empty">No booking data yet.</p>}
            </>
          )}
        </Tools>
      </Card>
    );
  }

  if (tab === 'reviews') {
    content = (
      <Card eyebrow="Feedback & reviews" title="Customer reviews">
        <Tools
          key="reviews"
          noun="reviews"
          items={reviews}
          search={r => `${r.name} ${r.comment}`}
          sorts={[
            ['Latest'],
            ['Rating: high to low', (a, b) => num(b.rating) - num(a.rating)],
            ['Rating: low to high', (a, b) => num(a.rating) - num(b.rating)],
            ['Name: A to Z', (a, b) => text(a.name, b.name)]
          ]}
          filters={[{ label: 'Rating', get: r => `${r.rating}★` }]}
        >
          {list => list.map(r => (
            <Row key={r.bid} title={`${r.rating}★ · ${r.name}`} info={r.comment}>
              <Btn onClick={() => setReviews(all => all.filter(x => x.bid !== r.bid))}>
                Delete review
              </Btn>
            </Row>
          ))}
        </Tools>
      </Card>
    );
  }

  if (tab === 'notifications') {
    const type = n =>
      /payment|refund/i.test(n.message) ? 'Payment'
        : /book|order/i.test(n.message) ? 'Booking'
          : /restaurant|categor/i.test(n.message) ? 'Restaurant'
            : 'General';

    content = (
      <Card
        eyebrow="Notifications"
        title="Admin notification centre"
        extra={<Btn main onClick={() => setWriting(!writing)}>Send notification</Btn>}
      >
        {writing && (
          <form
            className="adm-form"
            style={{ marginTop: 14 }}
            onSubmit={e => {
              e.preventDefault();
              if (!message.trim()) return;
              sendNotice(message.trim());
              setMessage('');
              setWriting(false);
            }}
          >
            <textarea
              className="adm-input"
              rows={3}
              maxLength={200}
              value={message}
              placeholder="Apna notification yahan type karein..."
              onChange={e => setMessage(e.target.value)}
              required
            />
            <button className="btn btn-o sm" type="submit">Send</button>
          </form>
        )}

        <Tools
          key="notifications"
          noun="notifications"
          items={notifications}
          search={n => `${n.message} ${n.time}`}
          sorts={[
            ['Newest first', (a, b) => b.id - a.id],
            ['Oldest first', (a, b) => a.id - b.id]
          ]}
          filters={[{ label: 'Type', get: type }]}
        >
          {list => list.map(n => (
            <Row key={n.id} title={n.message} info={n.time} tag={type(n)} />
          ))}
        </Tools>
      </Card>
    );
  }

  let popup = null;

  if (view) {
    const x = view.data;
    const isRest = view.type === 'restaurant';
    const own = bookings.filter(b =>
      isRest ? Number(b.rid) === Number(x.id) : b.owner === x.email || b.email === x.email
    );
    const rows = Object.entries(x)
      .filter(([k, v]) => !/pass|hash|salt|token|secret/i.test(k) && typeof v !== 'object' && v !== '')
      .map(([k, v]) => [k.charAt(0).toUpperCase() + k.slice(1), v]);

    popup = (
      <Details
        title={x.name || x.email}
        rows={[...rows, ['Total bookings', own.length], ['Total paid', fmt(revenue(own))]]}
        onClose={() => setView(null)}
      >
        <h4 style={{ margin: '18px 0 8px' }}>{isRest ? 'Menu' : 'Booking history'}</h4>
        {isRest
          ? menuItems
              .filter(m => Number(m.rid) === Number(x.id))
              .map(m => <Row key={m.id} title={m.name} info={`${m.cat} · ${fmt(m.price)}`} />)
          : own.map(b => (
              <Row key={b.id} title={`${b.id} · ${restName(b)}`} info={info(b)} tag={b.status} />
            ))}
      </Details>
    );
  }

  return (
    <>
      {content}
      {popup}
    </>
  );
}