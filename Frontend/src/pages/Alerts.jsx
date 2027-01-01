import React from 'react';
import { Page } from './CustomerPages.jsx';

// ===== NOTIFICATION ka type pehchanna =====
const kind = (t) =>
  /payment|refund/i.test(t)
    ? 'Payment'
    : /book|cancel/i.test(t)
      ? 'Booking'
      : /restaurant/i.test(t)
        ? 'Restaurant'
        : 'Account';

// ===== NOTIFICATIONS page =====
export function Alerts({ notes, setNotes }) {
  // ===== Read mark karna (null = sab) =====
  const read = (i) =>
    setNotes((all) =>
      all.map((n, j) => (i === null || i === j ? { ...n, read: true } : n)),
    );
  return (
    <Page title="Notifications">
      {/* ===== Upar ke buttons ===== */}
      {notes.length > 0 && (
        <div className="cu-actions">
          <button className="btn btn-g sm" onClick={() => read(null)}>
            Mark all as read
          </button>
          <button className="btn btn-g sm" onClick={() => setNotes([])}>
            Clear all
          </button>
        </div>
      )}
      {/* ===== Har notification ka card ===== */}
      {notes.map((n, i) => (
        <div key={n.id || i} className="cu-card cu-row">
          <span>
            <span className="cu-tag">{kind(n.t)}</span>{' '}
            {n.read ? n.t : <strong>{n.t}</strong>}
            <br />
            <span className="muted">{n.at}</span>
          </span>
          <span>
            {!n.read && (
              <button className="btn btn-g sm" onClick={() => read(i)}>
                Mark as read
              </button>
            )}{' '}
            <button
              className="btn btn-g sm"
              onClick={() => setNotes((all) => all.filter((_, j) => j !== i))}
            >
              Remove
            </button>
          </span>
        </div>
      ))}
      {!notes.length && <p className="muted">No notifications yet.</p>}
    </Page>
  );
}