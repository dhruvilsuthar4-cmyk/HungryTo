
import React, { useMemo, useState } from 'react';
import { INDIAN } from '../data/restaurants.js';
import { Tilt } from '../components/Tilt.jsx';
import { Photo } from '../components/Photo.jsx';
import { dishImg } from '../data/images.js';
import { fmt } from '../utils/helpers.js';

export function Menu({ go }) {
  const [cat, setCat] = useState('All');
  const [foodType, setFoodType] = useState('All');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('default');
  const [maxPrice, setMaxPrice] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);

  const cats = [
    'All',
    'Starters',
    'Mains',
    'Breads',
    'Desserts',
    'Drinks'
  ];

  const list = useMemo(() => {
    let result = INDIAN.filter((dish) => {
      const name = String(dish[0] || '').toLowerCase();
      const category = String(dish[1] || '');
      const price = Number(dish[3]) || 0;

      const matchesCategory =
        cat === 'All' || category === cat;

      const matchesType =
        foodType === 'All' ||
        (foodType === 'Veg' && dish[2] === true) ||
        (foodType === 'Non-Veg' && dish[2] === false);

      const matchesSearch =
        name.includes(q.trim().toLowerCase());

      const matchesMin =
        minPrice === '' || price >= Number(minPrice);

      const matchesMax =
        maxPrice === '' || price <= Number(maxPrice);

      return (
        matchesCategory &&
        matchesType &&
        matchesSearch &&
        matchesMin &&
        matchesMax
      );
    });

    if (sort === 'low') {
      result.sort((a, b) => Number(a[3]) - Number(b[3]));
    } else if (sort === 'high') {
      result.sort((a, b) => Number(b[3]) - Number(a[3]));
    } else if (sort === 'name') {
      result.sort((a, b) =>
        String(a[0]).localeCompare(String(b[0]))
      );
    }

    return result;
  }, [cat, foodType, q, sort, minPrice, maxPrice]);

  const activeCount = [
    cat !== 'All',
    foodType !== 'All',
    minPrice !== '',
    maxPrice !== ''
  ].filter(Boolean).length;

  const clearFilters = () => {
    setCat('All');
    setFoodType('All');
    setQ('');
    setSort('default');
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <section className="sec menu-page">
      <div className="wrap">

        <div className="eyebrow">Indian menu</div>

        <h2>{INDIAN.length} dishes, one table</h2>

        <p className="muted menu-intro">
          Explore delicious dishes and find your favourites.
        </p>

        {/* Search and toolbar */}
        <div className="menu-toolbar">

          <div className="menu-search">
            <span>⌕</span>

            <input
              type="search"
              maxLength={60}
              placeholder="Search dishes..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search dishes"
            />
          </div>

          <button
            type="button"
            className={`menu-filter-toggle ${filterOpen ? 'active' : ''}`}
            onClick={() => setFilterOpen(!filterOpen)}
            aria-expanded={filterOpen}
          >
            <span>☷</span>
            Sort & Filter

            {activeCount > 0 && (
              <span className="menu-filter-count">
                {activeCount}
              </span>
            )}
          </button>

          <div className="menu-sort-desktop">
            <label htmlFor="menu-sort-desktop">Sort:</label>

            <select
              id="menu-sort-desktop"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

        </div>

        {/* Filter panel */}
        <div className={`menu-filter-panel ${filterOpen ? 'open' : ''}`}>

          <div className="menu-filter-heading">
            <div>
              <h3>Filter dishes</h3>
              <p>Choose what you want to eat</p>
            </div>

            <button
              type="button"
              className="menu-clear-btn"
              onClick={clearFilters}
            >
              Clear all
            </button>
          </div>

          {/* Category filter */}
          <div className="menu-filter-group">
            <label>Food Category</label>

            <div className="chips">
              {cats.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`chip ${cat === category ? 'on' : ''}`}
                  onClick={() => setCat(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Food preference */}
          <div className="menu-filter-group">
            <label>Food Preference</label>

            <div className="chips">
              {['All', 'Veg', 'Non-Veg'].map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`chip ${foodType === type ? 'on' : ''}`}
                  onClick={() => setFoodType(type)}
                >
                  {type === 'All' ? 'All Food' : type}
                </button>
              ))}
            </div>
          </div>

          {/* Price range */}
          <div className="menu-filter-group menu-price-filter">
            <label>Price Range</label>

            <div className="menu-price-inputs">

              <div>
                <span>Minimum (₹)</span>

                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
              </div>

              <div>
                <span>Maximum (₹)</span>

                <input
                  type="number"
                  min="0"
                  placeholder="Any"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>

            </div>
          </div>

          {/* Mobile sorting */}
          <div className="menu-filter-group menu-sort-mobile">
            <label htmlFor="menu-sort-mobile">Sort By</label>

            <select
              id="menu-sort-mobile"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <button
            type="button"
            className="btn btn-o menu-apply-btn"
            onClick={() => setFilterOpen(false)}
          >
            Show {list.length} Dishes
          </button>

        </div>

        {/* Results information */}
        <div className="menu-results-bar">
          <p className="muted">
            Showing <b>{list.length}</b> of {INDIAN.length} dishes
          </p>

          {(activeCount > 0 || q || sort !== 'default') && (
            <button
              type="button"
              onClick={clearFilters}
              className="menu-reset-link"
            >
              Reset filters ×
            </button>
          )}
        </div>

        {/* Food cards */}
        <div className="grid3 menu-food-grid">

          {list.map((dish) => (
            <Tilt key={dish[0]}>

              <Photo
                src={dishImg(dish[0], dish[1])}
                alt={dish[0]}
                emoji={dish[4]}
                height={150}
              />

              <div>
                <div>
                  <span className="eyebrow">{dish[1]}</span>

                  <span className={`veg ${dish[2] ? 'v' : 'n'}`} />

                  <span>
                    {dish[2] ? 'Veg' : 'Non-Veg'}
                  </span>
                </div>

                <h3>{dish[0]}</h3>

                <div>
                  <b>{fmt(dish[3])}</b>

                  <button
                    type="button"
                    className="btn btn-k sm"
                    onClick={() => go('book')}
                  >
                    Pre-order
                  </button>
                </div>
              </div>

            </Tilt>
          ))}

        </div>

        {/* Empty state */}
        {list.length === 0 && (
          <div className="menu-empty">
            <div>🍽️</div>

            <h3>No dishes found</h3>

            <p>Try changing your search or filters.</p>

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
