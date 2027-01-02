
import React, { useMemo, useState } from 'react';
import './Restaurant.css';
import { RESTS } from '../data/restaurants.js';
import { RestaurantCard } from '../components/RestaurantCard.jsx';

export function Restaurants({
  go,
  reviews,
  favorites = [],
  setFavorites
}) {
  const [restaurants] = useState(() => {
    try {
      const saved = localStorage.getItem(
        'hungryto:dashboard:restaurants'
      );

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          return parsed.filter(r => r.status === 'Approved');
        }
      }
    } catch {
      // Use default restaurant catalogue.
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
  const [quickFilters, setQuickFilters] = useState([]);

  const cats = [
    'All',
    ...new Set(
      restaurants
        .map(r => r.cat || r.category)
        .filter(Boolean)
    )
  ];

  const quickOptions = [
    { id: 'today', label: 'Available Today', icon: '📅' },
    { id: 'tomorrow', label: 'Available Tomorrow', icon: '🗓️' },
    { id: 'distance', label: 'Within 5 km', icon: '📍' },
    { id: 'rating', label: 'Rating 4+', icon: '⭐' },
    { id: 'veg', label: 'Pure Veg', icon: '🟢' },
    { id: 'open', label: 'Open Now', icon: '🕒' },
    { id: 'late', label: 'Open Till Late', icon: '🌙' }
  ];

  const getPrice = r => Number(r.priceForTwo || 0);
  const getRating = r => Number(r.rating || 0);

  // Read boolean values safely from restaurant data.
  const isTrue = value =>
    value === true ||
    value === 1 ||
    value === '1' ||
    String(value).toLowerCase() === 'true' ||
    String(value).toLowerCase() === 'yes';

  const getDistance = r => {
    const value =
      r.distanceKm ??
      r.distance_km ??
      r.distance;

    if (typeof value === 'number') return value;

    if (typeof value === 'string') {
      const parsed = Number.parseFloat(value);
      return Number.isFinite(parsed) ? parsed : null;
    }

    return null;
  };

  const isAvailable = (r, day) => {
    const directKeys = day === 'today'
      ? ['availableToday', 'available_today', 'todayAvailable']
      : ['availableTomorrow', 'available_tomorrow', 'tomorrowAvailable'];

    if (directKeys.some(key => isTrue(r[key]))) return true;

    return isTrue(r.availability?.[day]);
  };

  const isPureVeg = r =>
    isTrue(r.pureVeg) ||
    isTrue(r.isPureVeg) ||
    isTrue(r.vegOnly);

  const isOpenNow = r =>
    isTrue(r.isOpen) ||
    isTrue(r.openNow) ||
    isTrue(r.currentlyOpen);

  const isOpenLate = r => {
    if (
      isTrue(r.openTillLate) ||
      isTrue(r.open_till_late) ||
      isTrue(r.lateNight)
    ) {
      return true;
    }

    const closingTime =
      r.closingTime ||
      r.closeTime ||
      r.hours?.close;

    if (!closingTime) return false;

    const match = String(closingTime).match(
      /^(\d{1,2}):(\d{2})/
    );

    if (!match) return false;

    const hour = Number(match[1]);

    return hour >= 22 || hour < 3;
  };

  const matchesQuickFilters = r => {
    if (
      quickFilters.includes('today') &&
      !isAvailable(r, 'today')
    ) return false;

    if (
      quickFilters.includes('tomorrow') &&
      !isAvailable(r, 'tomorrow')
    ) return false;

    if (
      quickFilters.includes('distance') &&
      !(getDistance(r) !== null && getDistance(r) <= 5)
    ) return false;

    if (
      quickFilters.includes('rating') &&
      getRating(r) < 4
    ) return false;

    if (
      quickFilters.includes('veg') &&
      !isPureVeg(r)
    ) return false;

    if (
      quickFilters.includes('open') &&
      !isOpenNow(r)
    ) return false;

    if (
      quickFilters.includes('late') &&
      !isOpenLate(r)
    ) return false;

    return true;
  };

  const toggleQuickFilter = id => {
    setQuickFilters(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );

    // Keep the quick filters visible after selection.
  };

  const list = useMemo(() => {
    let result = restaurants.filter(r => {
      const search = q.trim().toLowerCase();

      const searchable = [
        r.name,
        r.cat || r.category,
        r.area,
        r.blurb
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchesSearch = searchable.includes(search);

      const matchesCategory =
        cat === 'All' ||
        (r.cat || r.category) === cat;

      const matchesLocation =
        !location.trim() ||
        String(r.area || '')
          .toLowerCase()
          .includes(location.trim().toLowerCase());

      const price = getPrice(r);

      let matchesPrice = true;

      if (priceRange === 'under500') {
        matchesPrice = price > 0 && price < 500;
      }

      if (priceRange === '500to1000') {
        matchesPrice = price >= 500 && price <= 1000;
      }

      if (priceRange === '1000to2000') {
        matchesPrice = price > 1000 && price <= 2000;
      }

      if (priceRange === 'above2000') {
        matchesPrice = price > 2000;
      }

      const matchesRating =
        !minRating ||
        getRating(r) >= Number(minRating);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLocation &&
        matchesPrice &&
        matchesRating &&
        matchesQuickFilters(r)
      );
    });

    if (sort === 'name') {
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (sort === 'rating') {
      result.sort(
        (a, b) => getRating(b) - getRating(a)
      );
    }

    if (sort === 'low') {
      result.sort(
        (a, b) => getPrice(a) - getPrice(b)
      );
    }

    if (sort === 'high') {
      result.sort(
        (a, b) => getPrice(b) - getPrice(a)
      );
    }

    return result;
  }, [
    restaurants,
    q,
    cat,
    location,
    priceRange,
    minRating,
    sort,
    quickFilters
  ]);

  const activeCount = [
    cat !== 'All',
    location.trim() !== '',
    priceRange !== 'all',
    minRating !== '',
    ...quickFilters.map(() => true)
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
    setQuickFilters([]);
  };

  const resetAll = () => {
    clearFilters();
    setQ('');
    setSort('default');
  };

  return (
    <section className="sec restaurants-page">
      <div className="wrap">

        {/* PAGE HEADING */}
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

        {/* SEARCH BAR */}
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

        {/* QUICK FILTER CATEGORIES - DIRECTLY BELOW SEARCH */}
        <div className="restaurant-quick-section">

          <div className="restaurant-quick-heading">
            <span>Quick Filters</span>

            {quickFilters.length > 0 && (
              <button
                type="button"
                onClick={() => setQuickFilters([])}
              >
                Clear filters ×
              </button>
            )}
          </div>

          <div
            className="restaurant-quick-scroll"
            aria-label="Quick restaurant filters"
          >
            {quickOptions.map(option => {
              const selected = quickFilters.includes(option.id);

              return (
                <button
                  type="button"
                  key={option.id}
                  className={
                    `restaurant-quick-chip ${
                      selected ? 'selected' : ''
                    }`
                  }
                  aria-pressed={selected}
                  onClick={() => toggleQuickFilter(option.id)}
                >
                  <span>{option.icon}</span>
                  {option.label}

                  {selected && (
                    <span className="quick-check">✓</span>
                  )}
                </button>
              );
            })}
          </div>

        </div>

        {/* CUISINE CATEGORIES */}
        <div className="restaurant-cuisine-section">

          <div className="restaurant-cuisine-heading">
            Explore Cuisines
          </div>

          <div className="restaurant-cuisine-scroll">
            {cats.map(cuisine => (
              <button
                type="button"
                key={cuisine}
                className={
                  `restaurant-cuisine-chip ${
                    cat === cuisine ? 'selected' : ''
                  }`
                }
                onClick={() => setCat(cuisine)}
                aria-pressed={cat === cuisine}
              >
                {cuisine}
              </button>
            ))}
          </div>

        </div>

        {/* SORT AND FILTER */}
        <div className="restaurant-controls">

          {/* SORT BUTTON */}
          <div className="restaurant-control-wrap">

            <button
              type="button"
              className={`restaurant-control-btn ${
                sortOpen ? 'active' : ''
              }`}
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

              <small>
                {sortOptions.find(x => x.value === sort)?.label}
              </small>

              <span className="control-chevron">⌄</span>
            </button>

            {sortOpen && (
              <div className="restaurant-popover">

                <div className="restaurant-popover-title">
                  <div>
                    <strong>Sort Restaurants</strong>
                    <p>Choose your preferred order.</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSortOpen(false)}
                  >
                    ×
                  </button>
                </div>

                {sortOptions.map(option => (
                  <label
                    className="restaurant-sort-option"
                    key={option.value}
                  >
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
              className={`restaurant-control-btn ${
                filterOpen ? 'active' : ''
              }`}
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
                {activeCount
                  ? `${activeCount} applied`
                  : 'Price, Location, Category'}
              </small>

              {activeCount > 0 && (
                <span className="restaurant-filter-count">
                  {activeCount}
                </span>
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

                  <button
                    type="button"
                    onClick={() => setFilterOpen(false)}
                  >
                    ×
                  </button>
                </div>

                <div className="restaurant-filter-field">
                  <label htmlFor="restaurant-location">
                    Location / Area
                  </label>

                  <input
                    id="restaurant-location"
                    type="text"
                    placeholder="Example: Sector 21"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                  />
                </div>

                <div className="restaurant-filter-field">
                  <label htmlFor="restaurant-price">
                    Price for Two
                  </label>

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
                  <label htmlFor="restaurant-category">
                    Category / Cuisine
                  </label>

                  <select
                    id="restaurant-category"
                    value={cat}
                    onChange={e => setCat(e.target.value)}
                  >
                    {cats.map(c => (
                      <option value={c} key={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="restaurant-filter-field">
                  <label htmlFor="restaurant-rating">
                    Minimum Rating
                  </label>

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
            Showing <b>{list.length}</b> of {restaurants.length} restaurants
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
                    {favorites.includes(r.id)
                      ? '♥ Saved'
                      : '♡ Add to favourites'}
                  </button>
                )}

              </div>
            ))}

          </div>
        ) : (
          <div className="restaurant-empty">
            <div>🍽️</div>

            <h3>No Restaurants Found</h3>

            <p>
              Try changing your search or filters.
            </p>

            <button
              type="button"
              className="btn btn-o"
              onClick={resetAll}
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* REVIEWS */}
        {reviews && reviews.length > 0 && (
          <div style={{ marginTop: 56 }}>

            <div className="eyebrow">
              Latest Reviews
            </div>

            <h3 style={{ fontSize: 36, margin: '8px 0 20px' }}>
              What Diners Say
            </h3>

            {reviews.slice(0, 6).map(rv => (
              <div key={rv.bid} className="dish">

                <div>
                  <b>
                    {(RESTS.find(x => x.id === rv.rid) || {}).name}
                  </b>

                  <span style={{ color: 'var(--o)' }}>
                    {'★'.repeat(Number(rv.rating) || 0)}
                  </span>

                  <div
                    className="muted"
                    style={{ fontSize: 14, marginTop: 4 }}
                  >
                    {rv.comment}
                  </div>
                </div>

                <span
                  className="muted"
                  style={{ fontSize: 13 }}
                >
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
