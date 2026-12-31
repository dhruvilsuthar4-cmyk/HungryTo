import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import './AdminTools.css';

// Search + Sort & Filter toolbar (Menu page wala design)
export function Tools({ items, noun, search, sorts, filters = [], range, children, always }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState(0);
  const [picked, setPicked] = useState({});
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');

  let list = items.filter(item => {
    const q = query.trim().toLowerCase();
    if (q && !String(search(item)).toLowerCase().includes(q)) return false;
    if (filters.some(f => picked[f.label] && String(f.get(item)) !== picked[f.label])) return false;
    if (range && min !== '' && range.get(item) < Number(min)) return false;
    if (range && max !== '' && range.get(item) > Number(max)) return false;
    return true;
  });
  if (sorts[sort]?.[1]) list = [...list].sort(sorts[sort][1]);

  const count = Object.values(picked).filter(Boolean).length + (min !== '') + (max !== '');

  const clear = () => {
    setQuery('');
    setPicked({});
    setMin('');
    setMax('');
    setSort(0);
  };

  const sortSelect = (
    <select value={sort} onChange={e => setSort(Number(e.target.value))} aria-label="Sort">
      {sorts.map(([label], i) => (
        <option key={label} value={i}>{label}</option>
      ))}
    </select>
  );

  return (
    <>
      <div className="menu-page">
        <div className="menu-toolbar">
          <div className="menu-search">
            <span>⌕</span>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={`Search ${noun}...`}
            />
          </div>
          <button
            type="button"
            className={'menu-filter-toggle' + (open ? ' active' : '')}
            onClick={() => setOpen(!open)}
          >
            <span>☷</span> Sort & Filter
            {count > 0 && <span className="menu-filter-count">{count}</span>}
          </button>
          <label className="menu-sort-desktop">Sort: {sortSelect}</label>
        </div>

        <div className={'menu-filter-panel' + (open ? ' open' : '')}>
          <div className="menu-filter-heading">
            <div>
              <h3>Filter {noun}</h3>
              <p>Choose what you want to see</p>
            </div>
            <button type="button" className="menu-clear-btn" onClick={clear}>Clear all</button>
          </div>

          {filters.map(f => {
            const options = [...new Set(items.map(x => String(f.get(x))))].sort();
            return (
              <div className="menu-filter-group" key={f.label}>
                <label>{f.label}</label>
                <div className="chips">
                  {['', ...options].map(value => (
                    <button
                      type="button"
                      key={value || 'all'}
                      className={'chip' + ((picked[f.label] || '') === value ? ' on' : '')}
                      onClick={() => setPicked({ ...picked, [f.label]: value })}
                    >
                      {value || 'All'}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}

          {range && (
            <div className="menu-filter-group">
              <label>{range.label}</label>
              <div className="menu-price-inputs">
                <div>
                  <span>Minimum</span>
                  <input type="number" value={min} placeholder="0" onChange={e => setMin(e.target.value)} />
                </div>
                <div>
                  <span>Maximum</span>
                  <input type="number" value={max} placeholder="Any" onChange={e => setMax(e.target.value)} />
                </div>
              </div>
            </div>
          )}

          <div className="menu-filter-group menu-sort-mobile">
            <label>Sort by</label>
            {sortSelect}
          </div>

          <button type="button" className="btn menu-apply-btn" onClick={() => setOpen(false)}>
            Show {list.length} {noun}
          </button>
        </div>
      </div>

      {list.length || always ? children(list) : <p className="muted adm-empty">No {noun} found.</p>}
    </>
  );
}

// View details popup
export function Details({ title, rows, children, onClose }) {
  return createPortal(
    <div className="adm-overlay" onClick={onClose}>
      <div className="adm-modal" onClick={e => e.stopPropagation()}>
        <div className="adm-modal-head">
          <h3>{title}</h3>
          <button type="button" className="btn btn-g sm" onClick={onClose}>Close</button>
        </div>
        {rows.map(([label, value]) => (
          <div className="adm-detail" key={label}>
            <span className="muted">{label}</span>
            <b>{String(value)}</b>
          </div>
        ))}
        {children}
      </div>
    </div>,
    document.body
  );
}

// Simple bar graph
export function BarChart({ title, data, format = v => v }) {
  const max = Math.max(1, ...data.map(([, v]) => v));
  return (
    <div className="adm-chart">
      <h4>{title}</h4>
      {data.length ? (
        data.map(([label, value]) => (
          <div className="adm-bar-row" key={label}>
            <span>{label}</span>
            <div><i style={{ width: `${(value / max) * 100}%` }} /></div>
            <b>{format(value)}</b>
          </div>
        ))
      ) : (
        <p className="muted">No data yet.</p>
      )}
    </div>
  );
}