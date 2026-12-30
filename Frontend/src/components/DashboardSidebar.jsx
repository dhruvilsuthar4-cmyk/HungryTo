import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import '../dashboards/Dashboard.css';

const GROUPS = [
  ['', ['overview']],
  ['Manage', ['restaurants', 'customers', 'bookings', 'payments', 'categories']],
  ['Insights', ['reports', 'reviews']],
  ['Account', ['notifications', 'settings', 'profile']]
];

const ICONS = {
  overview: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  restaurants: 'M7 3v18M4 3v5a3 3 0 006 0V3M18 21V3c-3 2-4 5-4 9h4',
  customers: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M16 4a4 4 0 010 7M18 14a7 7 0 014 7',
  bookings: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',
  payments: 'M3 6h18v12H3zM3 10h18M7 15h4',
  categories: 'M3 12V3h9l9 9-9 9zM8 8h.01',
  reports: 'M4 20h16M7 17v-6M12 17V5M17 17v-9',
  reviews: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z',
  notifications: 'M6 17V10a6 6 0 0112 0v7l2 2H4zM10 22h4',
  settings: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',
  profile: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0'
};

export function DashboardSidebar({ tabs, tab, onSelect, name = 'Admin', pending = 0 }) {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(0);
  const labels = Object.fromEntries(tabs);

  useEffect(() => {
    const toggle = () => setOpen(value => !value);
    const onKey = e => e.key === 'Escape' && setOpen(false);
    window.addEventListener('toggle-admin-sidebar', toggle);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('toggle-admin-sidebar', toggle);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Sidebar ko navbar ke neeche rakhta hai aur content ko side me khiskata hai
  useEffect(() => {
    const place = () => {
      const header = document.querySelector('header.nav');
      setTop(header ? Math.max(0, header.getBoundingClientRect().bottom) : 0);
    };
    document.body.classList.toggle('side-open', open);
    place();
    window.addEventListener('scroll', place);
    window.addEventListener('resize', place);
    return () => {
      document.body.classList.remove('side-open');
      window.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
    };
  }, [open]);

  const select = key => {
    onSelect(key);
    // Sirf mobile par band hoga, taaki content dikh sake
    if (window.innerWidth <= 860) setOpen(false);
  };

  return createPortal(
    <aside className={'dash-side' + (open ? ' open' : '')} style={{ top }}>
      <div className="dash-user">
        <span className="dash-avatar" aria-hidden="true">
          {name.charAt(0).toUpperCase()}
        </span>
        <div>
          <b>{name}</b>
          <small>Administrator</small>
        </div>
        <button
          type="button"
          className="dash-close"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>
      </div>

      <nav aria-label="Admin menu">
        {GROUPS.map(([heading, keys]) => (
          <div key={heading || 'top'}>
            {heading && <p className="dash-heading">{heading}</p>}
            {keys.map(key => (
              <button
                type="button"
                key={key}
                className={'dash-link' + (tab === key ? ' on' : '')}
                aria-current={tab === key ? 'page' : undefined}
                onClick={() => select(key)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={ICONS[key]} />
                </svg>
                <span>{labels[key]}</span>
                {key === 'bookings' && pending > 0 && (
                  <em className="dash-badge">{pending}</em>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>
    </aside>,
    document.body
  );
}