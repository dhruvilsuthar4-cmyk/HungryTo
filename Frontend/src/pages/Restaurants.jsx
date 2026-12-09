
import React, { useMemo, useState } from 'react';
import { RESTS } from '../data/restaurants.js';
import { RestaurantCard } from '../components/RestaurantCard.jsx';

export function Restaurants({ go, reviews, favorites = [], setFavorites }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('default');
  const [minRating, setMinRating] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);

  const cats = ['All', ...new Set(RESTS.map(r => r.cat).filter(Boolean))];

  // Read optional price and rating fields safely.
  const getRating = r => {
    const value = Number(r.rating ?? r.avgRating ?? r.averageRating);
    return Number.isFinite(value) && value > 0 ? value : null;
  };

  const getPrice = r => {
    const raw = r.priceForTwo ?? r.costForTwo ?? r.avgPrice ?? r.price;
    if (raw === undefined || raw === null || raw === '') return null;

    const value = Number(String(raw).replace(/[^\d.]/g, ''));
    return Number.isFinite(value) && value > 0 ? value : null;
  };

  const hasRatings = RESTS.some(r => getRating(r) !== null);
  const hasPrices = RESTS.some(r => getPrice(r) !== null);

  const list = useMemo(() => {
    const search = q.trim().toLowerCase();

    let result = RESTS.filter(r => {
      const searchable = [
        r.name,
        r.cat,
        r.cuisine,
        r.location,
        r.area,
        r.address,
        r.city
      ].filter(Boolean).join(' ').toLowerCase();

      const matchesSearch = searchable.includes(search);
      const matchesCategory = cat === 'All' || r.cat === cat;

      const rating = getRating(r);
      const matchesRating =
        minRating === '' ||
        (rating !== null && rating >= Number(minRating));

      return matchesSearch && matchesCategory && matchesRating;
    });

    if (sort === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'rating') {
      result.sort((a, b) => (getRating(b) ?? 0) - (getRating(a) ?? 0));
    } else if (sort === 'low') {
      result.sort((a, b) => (getPrice(a) ?? Infinity) - (getPrice(b) ?? Infinity));
    } else if (sort === 'high') {
      result.sort((a, b) => (getPrice(b) ?? -Infinity) - (getPrice(a) ?? -Infinity));
    }

    return result;
  }, [q, cat, sort, minRating]);

  const activeCount = [
    cat !== 'All',
    minRating !== ''
  ].filter(Boolean).length;

  const clearFilters = () => {
    setQ('');
    setCat('All');
    setSort('default');
    setMinRating('');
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

          <h2 style={{ fontSize: 52, margin: "8px 0 28px" }}>
            Where are we Eating?
          </h2>
        </div>

        {/* Search and Sort */}
        <div className="restaurant-toolbar">

          <div className="restaurant-search">
            <span>⌕</span>
            <input
              type="search"
              maxLength={60}
              placeholder="Search restaurants, cuisines or locations..."
              value={q}
              onChange={e => setQ(e.target.value)}
              aria-label="Search restaurants"
            />
          </div>

          <button
            type="button"
            className={`restaurant-filter-toggle ${filterOpen ? 'active' : ''}`}
            onClick={() => setFilterOpen(!filterOpen)}
            aria-expanded={filterOpen}
          >
            <span>☷</span>
            Sort & Filter
            {activeCount > 0 && (
              <span className="restaurant-filter-count">{activeCount}</span>
            )}
          </button>

          <div className="restaurant-sort-desktop">
            <label htmlFor="restaurant-sort">Sort:</label>
            <select
              id="restaurant-sort"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="default">Recommended</option>
              <option value="name">Name: A to Z</option>
              {hasRatings && <option value="rating">Rating: High to Low</option>}
              {hasPrices && <option value="low">Price: Low to High</option>}
              {hasPrices && <option value="high">Price: High to Low</option>}
            </select>
          </div>
        </div>

        {/* Filter Panel */}
        <div className={`restaurant-filter-panel ${filterOpen ? 'open' : ''}`}>

          <div className="restaurant-filter-heading">
            <div>
              <h3>Filter Restaurants</h3>
              <p>Find the perfect place to eat</p>
            </div>

            <button
              type="button"
              className="restaurant-clear-btn"
              onClick={clearFilters}
            >
              Clear all
            </button>
          </div>

          <div className="restaurant-filter-group">
            <label>Restaurant Category</label>

            <div className="chips">
              {cats.map(c => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${cat === c ? 'on' : ''}`}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {hasRatings && (
            <div className="restaurant-filter-group">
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
          )}

          <div className="restaurant-filter-group restaurant-sort-mobile">
            <label htmlFor="restaurant-sort-mobile">Sort By</label>

            <select
              id="restaurant-sort-mobile"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="default">Recommended</option>
              <option value="name">Name: A to Z</option>
              {hasRatings && <option value="rating">Rating: High to Low</option>}
              {hasPrices && <option value="low">Price: Low to High</option>}
              {hasPrices && <option value="high">Price: High to Low</option>}
            </select>
          </div>

          <button
            type="button"
            className="btn btn-o restaurant-apply-btn"
            onClick={() => setFilterOpen(false)}
          >
            Show {list.length} Restaurants
          </button>
        </div>

        {/* Results */}
        <div className="restaurant-results-bar">
          <p className="muted">
            Showing <b>{list.length}</b> of {RESTS.length} restaurants
          </p>

          {(activeCount > 0 || q || sort !== 'default') && (
            <button
              type="button"
              className="restaurant-reset-link"
              onClick={clearFilters}
            >
              Reset filters ×
            </button>
          )}
        </div>

        {/* Restaurant Cards */}
        <div className="grid3">
          {list.map(r => (
            <div key={r.id}>
              <RestaurantCard r={r} go={go} />

              {setFavorites && (
                <button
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
                    ? "♥ Saved"
                    : "♡ Add to favourites"}
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Latest Reviews */}
        {reviews && reviews.length > 0 && (
          <div style={{ marginTop: 56 }}>
            <div className="eyebrow">Latest reviews</div>

            <h3 style={{ fontSize: 36, margin: "8px 0 20px" }}>
              What diners say
            </h3>

            {reviews.slice(0, 6).map(rv => (
              <div key={rv.bid} className="dish">
                <div>
                  <b>
                    {(RESTS.find(x => x.id === rv.rid) || {}).name}
                  </b>

                  <span style={{ color: "var(--o)" }}>
                    {"★".repeat(rv.rating)}
                  </span>

                  <div
                    className="muted"
                    style={{ fontSize: 14, marginTop: 4 }}
                  >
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

        {!list.length && (
          <div className="restaurant-empty">
            <div>🍽️</div>
            <h3>No restaurants found</h3>
            <p>Try another restaurant name or change your filters.</p>

            <button
              type="button"
              className="btn btn-o"
              onClick={clearFilters}
            >
              Clear All Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
