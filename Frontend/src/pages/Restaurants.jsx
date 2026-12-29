
import React, { useMemo, useState } from 'react';
import './Restaurant.css';
import { RESTS } from '../data/restaurants.js';
import { RestaurantCard } from '../components/RestaurantCard.jsx';

export function Restaurants({ go, reviews, favorites = [], setFavorites }) {
  const [restaurants] = useState(() => {
    try {
      const saved = localStorage.getItem('hungryto:dashboard:restaurants');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed.filter((r) => r.status === 'Approved');
      }
    } catch {
      // Fall back to the built-in restaurant catalogue.
    }
    return RESTS;
  });
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('default');
  const [cat, setCat] = useState('All');
  const [location, setLocation] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [minRating, setMinRating] = useState('');
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const cats = [
    'All',
    ...new Set(restaurants.map(r => r.cat || r.category).filter(Boolean))
  ];

  const getPrice = r => Number(r.priceForTwo || 0);
  const getRating = r => Number(r.rating || 0);

  const list = useMemo(() => {
    let result = restaurants.filter(r => {
      const search = q.trim().toLowerCase();

      const searchable = [
        r.name, r.cat || r.category, r.area, r.blurb
      ].filter(Boolean).join(' ').toLowerCase();

      const matchesSearch = searchable.includes(search);
      const matchesCategory = cat === 'All' || (r.cat || r.category) === cat;

      const matchesLocation =
        !location.trim() ||
        r.area.toLowerCase().includes(location.trim().toLowerCase());

      const price = getPrice(r);

      let matchesPrice = true;

      if (priceRange === 'under500') matchesPrice = price < 500;
      if (priceRange === '500to1000') matchesPrice = price >= 500 && price <= 1000;
      if (priceRange === '1000to2000') matchesPrice = price > 1000 && price <= 2000;
      if (priceRange === 'above2000') matchesPrice = price > 2000;

      const matchesRating =
        !minRating || getRating(r) >= Number(minRating);

      return matchesSearch &&
        matchesCategory &&
        matchesLocation &&
        matchesPrice &&
        matchesRating;
    });

    if (sort === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === 'rating') {
      result.sort((a, b) => getRating(b) - getRating(a));
    }

    if (sort === 'low') {
      result.sort((a, b) => getPrice(a) - getPrice(b));
    }

    if (sort === 'high') {
      result.sort((a, b) => getPrice(b) - getPrice(a));
    }

    return result;
  }, [restaurants, q, cat, location, priceRange, minRating, sort]);

  const activeCount = [
    cat !== 'All',
    location.trim() !== '',
    priceRange !== 'all',
    minRating !== ''
  ].filter(Boolean).length;

  const sortOptions = [
    { value: 'default', label: 'Recommended' },
    { value: 'name', label: 'Name: A–Z' },
    { value: 'rating', label: 'Rating: High to Low' },
    { value: 'low', label: 'Price: Low to High' },
    { value: 'high', label: 'Price: High to Low' }
  ];

  const clearFilters = () => {
    setCat('All');
    setLocation('');
    setPriceRange('all');
    setMinRating('');
  };

  const resetAll = () => {
    clearFilters();
    setQ('');
    setSort('default');
  };

  return (
    <section className="sec restaurants-page">
      <div className="wrap">

        <div
          className="sketch"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.8),rgba(255,255,255,.8)),url(/aae8bd167e3100116aa24e9729a83360.jpg)"
          }}
        >
          <div className="eyebrow">Restaurants</div>
          <h2 style={{ fontSize: 52, margin: '8px 0 28px' }}>
            Where shall we eat tonight?
          </h2>
        </div>

        {/* SEARCH */}
        <div className="restaurant-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search restaurant, cuisine or area..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          {q && (
            <button
              type="button"
              className="restaurant-search-clear"
              onClick={() => setQ('')}
            >
              ×
            </button>
          )}
        </div>

        {/* SORT AND FILTER */}
        <div className="restaurant-controls">

          {/* SORT BUTTON */}
          <div className="restaurant-control-wrap">
            <button
              type="button"
              className={`restaurant-control-btn ${sortOpen ? 'active' : ''}`}
              onClick={() => {
                setSortOpen(!sortOpen);
                setFilterOpen(false);
              }}
              aria-expanded={sortOpen}
            >
              <svg viewBox="0 0 24 24">
                <path d="M4 7h16M7 12h10m-7 5h4" />
                <path d="M18 4v6m-2-2 2 2 2-2" />
              </svg>
              <span>Sort</span>
              <small>{sortOptions.find(x => x.value === sort)?.label}</small>
              <span className="control-chevron">⌄</span>
            </button>

            {sortOpen && (
              <div className="restaurant-popover">
                <div className="restaurant-popover-title">
                  <div>
                    <strong>Sort Restaurants</strong>
                    <p>Choose your preferred order.</p>
                  </div>
                  <button type="button" onClick={() => setSortOpen(false)}>×</button>
                </div>

                {sortOptions.map(option => (
                  <label className="restaurant-sort-option" key={option.value}>
                    <input
                      type="radio"
                      name="restaurant-sort"
                      value={option.value}
                      checked={sort === option.value}
                      onChange={e => setSort(e.target.value)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}

                <button
                  type="button"
                  className="restaurant-popover-done"
                  onClick={() => setSortOpen(false)}
                >
                  Apply Sorting
                </button>
              </div>
            )}
          </div>

          {/* FILTER BUTTON */}
          <div className="restaurant-control-wrap">
            <button
              type="button"
              className={`restaurant-control-btn ${filterOpen ? 'active' : ''}`}
              onClick={() => {
                setFilterOpen(!filterOpen);
                setSortOpen(false);
              }}
              aria-expanded={filterOpen}
            >
              <svg viewBox="0 0 24 24">
                <path d="M4 6h16M7 12h10m-7 6h4" />
                <circle cx="9" cy="6" r="2" />
                <circle cx="15" cy="12" r="2" />
                <circle cx="12" cy="18" r="2" />
              </svg>
              <span>Filter</span>
              <small>
                {activeCount ? `${activeCount} applied` : 'Price, Location, Category'}
              </small>
              {activeCount > 0 && (
                <span className="restaurant-filter-count">{activeCount}</span>
              )}
              <span className="control-chevron">⌄</span>
            </button>

            {filterOpen && (
              <div className="restaurant-popover">
                <div className="restaurant-popover-title">
                  <div>
                    <strong>Filter Restaurants</strong>
                    <p>Find restaurants that match your choice.</p>
                  </div>
                  <button type="button" onClick={() => setFilterOpen(false)}>×</button>
                </div>

                <div className="restaurant-filter-field">
                  <label htmlFor="restaurant-location">Location / Area</label>
                  <input
                    id="restaurant-location"
                    type="text"
                    placeholder="Example: Sector 21"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                  />
                </div>

                <div className="restaurant-filter-field">
                  <label htmlFor="restaurant-price">Price for Two</label>
                  <select
                    id="restaurant-price"
                    value={priceRange}
                    onChange={e => setPriceRange(e.target.value)}
                  >
                    <option value="all">Any Price</option>
                    <option value="under500">Under ₹500</option>
                    <option value="500to1000">₹500 – ₹1,000</option>
                    <option value="1000to2000">₹1,001 – ₹2,000</option>
                    <option value="above2000">Above ₹2,000</option>
                  </select>
                </div>

                <div className="restaurant-filter-field">
                  <label htmlFor="restaurant-category">Category / Cuisine</label>
                  <select
                    id="restaurant-category"
                    value={cat}
                    onChange={e => setCat(e.target.value)}
                  >
                    {cats.map(c => (
                      <option value={c} key={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="restaurant-filter-field">
                  <label htmlFor="restaurant-rating">Minimum Rating</label>
                  <select
                    id="restaurant-rating"
                    value={minRating}
                    onChange={e => setMinRating(e.target.value)}
                  >
                    <option value="">Any Rating</option>
                    <option value="3">3.0+ Stars</option>
                    <option value="3.5">3.5+ Stars</option>
                    <option value="4">4.0+ Stars</option>
                    <option value="4.5">4.5+ Stars</option>
                  </select>
                </div>

                <div className="restaurant-filter-actions">
                  <button
                    type="button"
                    className="restaurant-clear-btn"
                    onClick={clearFilters}
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    className="restaurant-popover-done"
                    onClick={() => setFilterOpen(false)}
                  >
                    Show {list.length} Restaurants
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RESULTS */}
        <div className="restaurant-results-bar">
          <p className="muted">
            Showing <b>{list.length}</b> of {RESTS.length} restaurants
          </p>

          {(activeCount > 0 || q || sort !== 'default') && (
            <button
              type="button"
              className="restaurant-reset-link"
              onClick={resetAll}
            >
              Reset All ×
            </button>
          )}
        </div>

        {/* RESTAURANT CARDS */}
        {list.length > 0 ? (
          <div className="grid3">
            {list.map(r => (
              <div key={r.id}>
                <RestaurantCard r={r} go={go} />

                {setFavorites && (
                  <button
                    type="button"
                    className="btn btn-g sm"
                    style={{ marginTop: 8 }}
                    onClick={() =>
                      setFavorites(items =>
                        items.includes(r.id)
                          ? items.filter(id => id !== r.id)
                          : [...items, r.id]
                      )
                    }
                  >
                    {favorites.includes(r.id) ? '♥ Saved' : '♡ Add to favourites'}
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="restaurant-empty">
            <div>🍽️</div>
            <h3>No Restaurants Found</h3>
            <p>Try changing your search or filters.</p>
            <button type="button" className="btn btn-o" onClick={resetAll}>
              Clear All Filters
            </button>
          </div>
        )}

        {/* REVIEWS */}
        {reviews && reviews.length > 0 && (
          <div style={{ marginTop: 56 }}>
            <div className="eyebrow">Latest Reviews</div>
            <h3 style={{ fontSize: 36, margin: '8px 0 20px' }}>
              What Diners Say
            </h3>

            {reviews.slice(0, 6).map(rv => (
              <div key={rv.bid} className="dish">
                <div>
                  <b>{(RESTS.find(x => x.id === rv.rid) || {}).name}</b>
                  <span style={{ color: 'var(--o)' }}>
                    {'★'.repeat(Number(rv.rating) || 0)}
                  </span>
                  <div className="muted" style={{ fontSize: 14, marginTop: 4 }}>
                    {rv.comment}
                  </div>
                </div>
                <span className="muted" style={{ fontSize: 13 }}>
                  {rv.name}
                </span>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
