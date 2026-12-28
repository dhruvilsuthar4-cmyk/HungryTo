import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Tilt } from '../components/Tilt.jsx';
<<<<<<< HEAD
import { RESTS } from '../data/restaurants.js';
import { RestaurantCard } from '../components/RestaurantCard.jsx';
import './Home.css';

// Separate food photography for each cuisine.
// These are direct Unsplash image URLs; no extra image import is required.
const cuisines = [
  {
    name: 'Gujarati Thali',
    subtitle: 'Thali, undhiyu, sweet kadhi',
    image: './images/Guj.jpeg'
  },
  {
    name: 'Punjabi',
    subtitle: 'Dal makhani and tandoori bread',
    image: './images/pun.jpeg'
  },
  {
    name: 'South Indian',
    subtitle: 'Dosa, idli, filter coffee',
    image: './images/SI.jpeg'
  },
  {
    name: 'Maharashtrian Chaat',
    subtitle: 'Pani puri, dahi puri and vada pav',
    image: './images/Mh.jpeg'
  },
  {
    name: 'Hyderabadi',
    subtitle: 'Slow-cooked dum biryani',
    image: './images/Hyd.jpeg'
  },
  {
    name: 'Himachali Tandoor & Kebab',
    subtitle: 'Smoky tandoor flavours and kebabs',
    image: './images/HP.jpeg'
  },
=======
import { RESTS, FOOD } from '../data/restaurants.js';
import { RestaurantCard } from '../components/RestaurantCard.jsx';
import { dishImg, FOOD_PHOTO, crop } from '../data/images.js';
import './Home.css';

const cuisines = [
  { name: 'Gujarati', subtitle: 'Thali, undhiyu, sweet kadhi', image: FOOD_PHOTO },
  { name: 'Punjabi', subtitle: 'Dal makhani and tandoori bread', image: FOOD_PHOTO },
  { name: 'South Indian', subtitle: 'Dosa, idli, filter coffee', image: FOOD_PHOTO },
  { name: 'Chaat & Snacks', subtitle: 'Pani puri and vada pav', image: FOOD_PHOTO },
  { name: 'Hyderabadi', subtitle: 'Slow-cooked dum biryani', image: FOOD_PHOTO },
  { name: 'Tandoor & Kebab', subtitle: 'Straight from the clay oven', image: FOOD_PHOTO },
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
];

const benefits = [
  { icon: '01', title: 'No standing around', description: 'Pick a slot, walk in, sit down. The table is already yours.' },
  { icon: '02', title: 'The table you like', description: 'Window, booth or a private corner. You choose where the evening happens.' },
  { icon: '03', title: 'Food that is ready', description: 'Order while you book so the kitchen can start before you arrive.' },
  { icon: '04', title: 'One place for plans', description: 'Every reservation, change and pre-order lives in your bookings.' },
];

const steps = [
  ['01', 'Choose a restaurant', 'Browse by cuisine, area or mood.'],
  ['02', 'Pick your table', 'Set the date, time, guests and where you would like to sit.'],
  ['03', 'Order ahead', 'Add dishes to your booking. Skip this if you prefer to decide later.'],
  ['04', 'Just arrive', 'Your table is set and the kitchen is expecting you.'],
];

const faqs = [
  { q: 'What is HungryTo?', a: 'A simple way to book a restaurant table and, if you like, order your food before you get there.' },
  { q: 'Can I order food while booking?', a: 'Yes. The pre-order step is part of every booking. Dishes depend on each restaurant’s menu.' },
  { q: 'Can I choose my own table?', a: 'You can pick from the tables a restaurant has open for your date and time.' },
  { q: 'I run a restaurant. How do I join?', a: 'Use the Partner with us page. Register your restaurant and manage tables, menus and orders from your dashboard.' },
];

<<<<<<< HEAD
const cuisineCategory = {
  'Maharashtrian Chaat': 'Maharashtrian Chaat',
  'Himachali Tandoor & Kebab': 'Himachali Tandoor & Kebab',
  'Gujarati Thali': 'Gujarati Thali',
};

export function Home({ go }) {
  const [restaurants] = useState(() => {
    try {
      const saved = localStorage.getItem('hungryto:dashboard:restaurants');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed.filter((r) => r.status === 'Approved');
      }
    } catch {
      // Keep the built-in restaurant catalogue if saved demo data is unavailable.
    }
    return RESTS;
  });

  const [search, setSearch] = useState('');
  const [activeCuisine, setActiveCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('recommended');
  const [locationFilter, setLocationFilter] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(() => faqs.map(() => true));
  const root = useRef(null);

=======
export function Home({ go }) {
  const [search, setSearch] = useState('');
  const [activeCuisine, setActiveCuisine] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const root = useRef(null);

  // Scroll reveal: elements marked data-reveal fade and rise into place once.
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
<<<<<<< HEAD

    el.classList.add('reveal-ready');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });

    el.querySelectorAll('[data-reveal]').forEach((element) => io.observe(element));
    return () => io.disconnect();
  }, []);

=======
    el.classList.add('reveal-ready');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    el.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  // Gentle parallax on the hero photo.
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
<<<<<<< HEAD

=======
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        el.style.setProperty('--hero-shift', `${y * 0.22}px`);
      });
    };
<<<<<<< HEAD

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const filteredRestaurants = restaurants.filter((r) => {
    const term = search.trim().toLowerCase();
    const searchable = [r.name, r.cat || r.category, r.area, r.city, r.state]
      .filter(Boolean).join(' ').toLowerCase();
    const matchesSearch = !term || searchable.includes(term);
    const selectedCategory = cuisineCategory[activeCuisine] || activeCuisine;
    const matchesCuisine = activeCuisine === 'All' || (r.cat || r.category) === selectedCategory;
    const location = locationFilter.trim().toLowerCase();
    const matchesLocation = !location || [r.area, r.city, r.state]
      .filter(Boolean).join(' ').toLowerCase().includes(location);

    const price = Number(r.priceForTwo || 0);
    const matchesPrice = priceFilter === 'all' || (
      price > 0 && (
        (priceFilter === 'budget' && price <= 500) ||
        (priceFilter === 'mid' && price > 500 && price <= 1000) ||
        (priceFilter === 'premium' && price > 1000)
      )
    );

    const rating = Number(r.rating || 0);
    const matchesRating = ratingFilter === 'all' || rating >= Number(ratingFilter);
    return matchesSearch && matchesCuisine && matchesLocation && matchesPrice && matchesRating;
  }).sort((a, b) => {
    if (sortBy === 'az') return a.name.localeCompare(b.name);
    if (sortBy === 'rating') return Number(b.rating || 0) - Number(a.rating || 0);
    if (sortBy === 'price-low') return Number(a.priceForTwo || 0) - Number(b.priceForTwo || 0);
    if (sortBy === 'price-high') return Number(b.priceForTwo || 0) - Number(a.priceForTwo || 0);
    return 0;
  });

  const resetAll = () => {
    setSearch('');
    setActiveCuisine('All');
    setSortBy('recommended');
    setLocationFilter('');
    setPriceFilter('all');
    setRatingFilter('all');
    setSortOpen(false);
    setFilterOpen(false);
  };

=======
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const filteredRestaurants = RESTS.filter((r) => {
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || r.name.toLowerCase().includes(term) || r.cat.toLowerCase().includes(term) || r.area.toLowerCase().includes(term);
    const matchesCuisine = activeCuisine === 'All' || r.cat.toLowerCase().includes(activeCuisine.toLowerCase()) || activeCuisine.toLowerCase().includes(r.cat.toLowerCase());
    return matchesSearch && matchesCuisine;
  });

  const popularDishes = FOOD.filter((d) => dishImg(d.name, d.cat)).slice(0, 6);
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
  const rv = (i = 0) => ({ 'data-reveal': '', style: { '--d': `${i * 90}ms` } });

  return (
    <main className="ht-home" ref={root}>
<<<<<<< HEAD
      <section className="ht-hero">
        <div className="ht-hero-image" />
        <div className="ht-hero-shade" />
=======

      {/* HERO */}
      <section className="ht-hero">
        <div className="ht-hero-image" />
        <div className="ht-hero-shade" />

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
        <div className="ht-container ht-hero-content">
          <div className="ht-eyebrow ht-eyebrow-light ht-in" style={{ '--i': 0 }}>
            <span /> Reserve. Pre-order. Arrive.
          </div>
<<<<<<< HEAD
=======

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
          <h1>
            <span className="ht-line"><span style={{ '--i': 1 }}>Dine well,</span></span>
            <span className="ht-line"><span style={{ '--i': 2 }}>without the</span></span>
            <span className="ht-line"><em style={{ '--i': 3 }}>waiting.</em></span>
          </h1>
<<<<<<< HEAD
=======

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
          <p className="ht-hero-description ht-in" style={{ '--i': 4 }}>
            Book a table at a restaurant you love and order your meal ahead of time.
            When you walk in, the evening is already taken care of.
          </p>
<<<<<<< HEAD
          <div className="ht-hero-actions ht-in" style={{ '--i': 5 }}>
            <button className="ht-btn ht-btn-orange" onClick={() => go('book')}>Book a table <span>&rarr;</span></button>
            <button className="ht-btn ht-btn-outline" onClick={() => go('restaurants')}>View restaurants</button>
          </div>
        </div>
        <div className="ht-hero-bottom"><span>Scroll</span><span className="ht-scroll-line" /></div>
      </section>

=======

          <div className="ht-hero-actions ht-in" style={{ '--i': 5 }}>
            <button className="ht-btn ht-btn-orange" onClick={() => go('book')}>
              Book a table <span>&rarr;</span>
            </button>
            <button className="ht-btn ht-btn-outline" onClick={() => go('restaurants')}>
              View restaurants
            </button>
          </div>
        </div>

        <div className="ht-hero-bottom">
          <span>Scroll</span>
          <span className="ht-scroll-line" />
        </div>
      </section>

      {/* RESTAURANTS */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
      <section className="ht-section ht-discover" id="restaurants">
        <div className="ht-container">
          <div className="ht-section-heading" {...rv()}>
            <div>
              <span className="ht-eyebrow">Restaurants</span>
              <h2>Where shall we <em>eat tonight?</em></h2>
<<<<<<< HEAD
              <p>Discover restaurants, explore cuisines and reserve your table.</p>
            </div>
            <button type="button" className="ht-text-link" onClick={() => document.getElementById('ht-restaurant-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>See all <span>&rarr;</span></button>
          </div>

          <div className="ht-search-toolbar" {...rv(1)}>
            <div className="ht-search-box">
              <span className="ht-search-icon" aria-hidden="true">⌕</span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by restaurant, cuisine or area"
                aria-label="Search restaurants"
              />
              <button type="button" onClick={() => go('restaurants')}>Search</button>
            </div>

            <div className="ht-landing-controls">
              <div className="ht-landing-control-wrap">
                <button
                  type="button"
                  className={`ht-landing-control-btn ht-icon-control ${sortOpen ? 'active' : ''}`}
                  onClick={() => { setSortOpen(!sortOpen); setFilterOpen(false); }}
                  aria-expanded={sortOpen}
                  aria-label="Sort restaurants"
                  title="Sort"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 4v16M4.5 8 8 4l3.5 4M16 20V4m-3.5 4L16 4l3.5 4" />
                  </svg>
                </button>
                {sortOpen && (
                  <div className="ht-landing-popover">
                    <div className="ht-popover-heading">
                      <div><strong>Sort restaurants</strong><p>Choose how restaurants appear.</p></div>
                      <button type="button" onClick={() => setSortOpen(false)} aria-label="Close sort">×</button>
                    </div>
                    {[
                      ['recommended', 'Recommended'],
                      ['az', 'Name: A–Z'],
                      ['rating', 'Rating: High to Low'],
                      ['price-low', 'Price: Low to High'],
                      ['price-high', 'Price: High to Low']
                    ].map(([value, label]) => (
                      <label className="ht-sort-option" key={value}>
                        <input
                          type="radio"
                          name="restaurant-sort"
                          checked={sortBy === value}
                          onChange={() => { setSortBy(value); setSortOpen(false); }}
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <div className="ht-landing-control-wrap">
                <button
                  type="button"
                  className={`ht-landing-control-btn ht-icon-control ${filterOpen ? 'active' : ''}`}
                  onClick={() => { setFilterOpen(!filterOpen); setSortOpen(false); }}
                  aria-expanded={filterOpen}
                  aria-label="Filter restaurants"
                  title="Filter"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 6h16M7 12h10m-7 6h4" />
                    <circle cx="8" cy="6" r="1.5" />
                    <circle cx="15" cy="12" r="1.5" />
                    <circle cx="12" cy="18" r="1.5" />
                  </svg>
                </button>
                {filterOpen && (
                  <div className="ht-landing-popover">
                    <div className="ht-popover-heading">
                      <div><strong>Filter restaurants</strong><p>Find a restaurant that matches your choice.</p></div>
                      <button type="button" onClick={() => setFilterOpen(false)} aria-label="Close filters">×</button>
                    </div>
                    <label className="ht-home-filter-field">
                      <span>Location / Area</span>
                      <input value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} placeholder="e.g. Sector 21" />
                    </label>
                    <label className="ht-home-filter-field">
                      <span>Cuisine</span>
                      <select value={activeCuisine} onChange={(e) => setActiveCuisine(e.target.value)}>
                        <option value="All">All cuisines</option>
                        <option value="Punjabi">Punjabi</option>
                        <option value="Gujarati Thali">Gujarati Thali</option>
                        <option value="South Indian">South Indian</option>
                        <option value="Hyderabadi">Hyderabadi</option>
                        <option value="Maharashtrian Chaat">Maharashtrian Chaat</option>
                        <option value="Himachali Tandoor & Kebab">Himachali Tandoor &amp; Kebab</option>
                      </select>
                    </label>
                    <label className="ht-home-filter-field">
                      <span>Price for two</span>
                      <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
                        <option value="all">Any price</option>
                        <option value="budget">Budget · up to ₹500</option>
                        <option value="mid">₹501–₹1,000</option>
                        <option value="premium">Above ₹1,000</option>
                      </select>
                    </label>
                    <label className="ht-home-filter-field">
                      <span>Minimum rating</span>
                      <select value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)}>
                        <option value="all">Any rating</option>
                        <option value="3">3.0+ stars</option>
                        <option value="4">4.0+ stars</option>
                        <option value="4.5">4.5+ stars</option>
                      </select>
                    </label>
                    <div className="ht-home-filter-actions">
                      <button type="button" className="ht-home-reset" onClick={() => {
                        setActiveCuisine('All'); setLocationFilter(''); setPriceFilter('all');
                        setRatingFilter('all'); setSearch('');
                      }}>Reset</button>
                      <button type="button" className="ht-popover-apply" onClick={() => setFilterOpen(false)}>Apply filters</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="ht-home-results">
            <span>Showing <strong>{filteredRestaurants.length}</strong> restaurants</span>
            <button type="button" onClick={resetAll}>Reset all</button>
          </div>

          <div className="ht-restaurant-grid" id="ht-restaurant-grid">
=======
              <p>Six kitchens, six kinds of comfort. Choose one and we will hold the table.</p>
            </div>
            <button className="ht-text-link" onClick={() => go('restaurants')}>
              See all <span>&rarr;</span>
            </button>
          </div>

          <div className="ht-search-box" {...rv(1)}>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by restaurant, cuisine or area"
              aria-label="Search restaurants"
            />
            <button onClick={() => go('restaurants')}>Search</button>
          </div>

          <div className="ht-filter-row" {...rv(2)}>
            {['All', 'Punjabi', 'Gujarati', 'South Indian', 'Hyderabadi'].map((item) => (
              <button
                key={item}
                className={`ht-filter ${activeCuisine === item ? 'active' : ''}`}
                onClick={() => setActiveCuisine(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="ht-restaurant-grid">
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
            {filteredRestaurants.slice(0, 3).map((r, i) => (
              <div key={r.id} {...rv(i)}><RestaurantCard r={r} go={go} /></div>
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
<<<<<<< HEAD
            <div className="ht-empty">
              Nothing matches that search. Try another cuisine or area.
              <button type="button" onClick={resetAll}>Reset filters</button>
            </div>
          )}

          {filteredRestaurants.length > 3 && (
            <div className="ht-home-see-all">
              <button className="ht-btn ht-btn-dark" onClick={() => go('restaurants')}>View all restaurants <span>&rarr;</span></button>
            </div>
=======
            <div className="ht-empty">Nothing matches that search. Try another cuisine or area.</div>
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
          )}
        </div>
      </section>

<<<<<<< HEAD
      <section className="ht-section ht-cuisines">
        <div className="ht-container">
          <div className="ht-section-heading" {...rv()}>
            <div className="ht-cuisine-heading"><h2>Browse by <em>craving.</em></h2></div>
          </div>
=======
      {/* CUISINES */}
      <section className="ht-section ht-cuisines">
        <div className="ht-container">
          <div className="ht-section-heading" {...rv()}>
            <div>
              <span className="ht-eyebrow">Cuisines</span>
              <h2>Browse by <em>craving.</em></h2>
            </div>
          </div>

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
          <div className="ht-cuisine-grid">
            {cuisines.map((c, i) => (
              <button
                className="ht-cuisine-card"
                key={c.name}
                {...rv(i % 3)}
                onClick={() => {
                  setSearch('');
                  setActiveCuisine(c.name);
                  document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
<<<<<<< HEAD
                <img className="ht-cuisine-image" src={c.image} alt={`${c.name} food`} loading="lazy" decoding="async" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.style.display = 'none'; }} />
                <span className="ht-cuisine-shade" />
                <span className="ht-cuisine-copy"><strong>{c.name}</strong><small>{c.subtitle}</small></span>
=======
                <img src={c.image} alt={c.name} loading="lazy" className="photo-crop" style={crop(c.name)} />
                <span className="ht-cuisine-shade" />
                <span className="ht-cuisine-copy">
                  <strong>{c.name}</strong>
                  <small>{c.subtitle}</small>
                </span>
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
                <span className="ht-cuisine-arrow">↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

<<<<<<< HEAD
=======
      {/* DISHES */}
      <section className="ht-section ht-dishes">
        <div className="ht-container">
          <div className="ht-section-heading" {...rv()}>
            <div>
              <span className="ht-eyebrow">From the menu</span>
              <h2>A few dishes to <em>plan around.</em></h2>
              <p>Add them to your booking and they will be waiting when you sit down.</p>
            </div>
            <button className="ht-text-link" onClick={() => go('menu')}>
              Full menu <span>&rarr;</span>
            </button>
          </div>

          <div className="ht-dish-grid">
            {popularDishes.map((dish, i) => (
              <article className="ht-dish-card" key={dish.id} {...rv(i % 3)}>
                <div className="ht-dish-image">
                  <img src={dishImg(dish.name, dish.cat)} alt={dish.name} loading="lazy" className="photo-crop" style={crop(dish.name)} />
                  <span className="ht-veg-mark" title="Vegetarian" />
                </div>
                <div className="ht-dish-info">
                  <span>{dish.cat}</span>
                  <h3>{dish.name}</h3>
                  <div className="ht-dish-bottom">
                    <strong>&#8377;{dish.price}</strong>
                    <button onClick={() => go('menu')} aria-label={`View ${dish.name}`}>+</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
      <section className="ht-section ht-how">
        <div className="ht-container">
          <div className="ht-center-heading" {...rv()}>
            <span className="ht-eyebrow">How it works</span>
            <h2>From booking to <em>first bite.</em></h2>
          </div>
<<<<<<< HEAD
          <div className="ht-steps-grid">
            {steps.map(([number, title, description], i) => (
              <div className="ht-step" key={number} {...rv(i)}>
                <span className="ht-step-number">{number}</span><div className="ht-step-line" />
                <h3>{title}</h3><p>{description}</p>
              </div>
            ))}
          </div>
          <div {...rv()} style={{ '--d': '0ms', textAlign: 'center' }}>
            <button className="ht-btn ht-btn-dark" onClick={() => go('book')}>Reserve a table <span>&rarr;</span></button>
=======

          <div className="ht-steps-grid">
            {steps.map(([number, title, description], i) => (
              <div className="ht-step" key={number} {...rv(i)}>
                <span className="ht-step-number">{number}</span>
                <div className="ht-step-line" />
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>

          <div {...rv()} style={{ '--d': '0ms', textAlign: 'center' }}>
            <button className="ht-btn ht-btn-dark" onClick={() => go('book')}>
              Reserve a table <span>&rarr;</span>
            </button>
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
          </div>
        </div>
      </section>

<<<<<<< HEAD
=======
      {/* BENEFITS */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
      <section className="ht-section ht-benefits">
        <div className="ht-container ht-benefit-layout">
          <div className="ht-benefit-intro" {...rv()}>
            <span className="ht-eyebrow">Why HungryTo</span>
            <h2>Less waiting. <em>More dinner.</em></h2>
<<<<<<< HEAD
            <p>A good meal starts before you reach the door. We keep the booking and the ordering in one place so you can focus on who you are eating with.</p>
            <button className="ht-btn ht-btn-orange" onClick={() => go('restaurants')}>Find a restaurant <span>&rarr;</span></button>
          </div>
=======
            <p>
              A good meal starts before you reach the door. We keep the booking
              and the ordering in one place so you can focus on who you are eating with.
            </p>
            <button className="ht-btn ht-btn-orange" onClick={() => go('restaurants')}>
              Find a restaurant <span>&rarr;</span>
            </button>
          </div>

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
          <div className="ht-benefit-grid">
            {benefits.map((b, i) => (
              <div key={b.title} {...rv(i)}>
                <Tilt className="ht-benefit-card">
<<<<<<< HEAD
                  <span className="ht-benefit-icon">{b.icon}</span><h3>{b.title}</h3><p>{b.description}</p>
=======
                  <span className="ht-benefit-icon">{b.icon}</span>
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
                </Tilt>
              </div>
            ))}
          </div>
        </div>
      </section>

<<<<<<< HEAD
      <section className="ht-partner-section">
        <div className="ht-container ht-partner-content" {...rv()}>
          <div>
            <span className="ht-eyebrow ht-eyebrow-light">For restaurant owners</span>
            <h2>Run a restaurant? <em>Let’s fill your tables.</em></h2>
            <p>List your restaurant, manage reservations and receive pre-orders from one simple dashboard.</p>
          </div>
          <button className="ht-btn ht-btn-orange" onClick={() => go('partner')}>Partner with us <span>&rarr;</span></button>
        </div>
      </section>

      <section className="ht-section ht-faq-section">
        <div className="ht-container ht-faq-layout">
          <div className="ht-faq-heading">
            <span className="ht-eyebrow">Questions</span><h2>Good to <em>know.</em></h2>
            <p>A few quick answers before your first reservation.</p>
          </div>
          <div className="ht-faq-list">
            {faqs.map((faq, i) => {
              const isOpen = openFaq[i];
              return (
                <div className={`ht-faq-item ${isOpen ? 'active' : ''}`} key={faq.q}>
                  <div className="ht-faq-question">
                    <span className="ht-faq-question-text">{faq.q}</span>
                    <button type="button" className="ht-faq-icon" onClick={() => setOpenFaq((current) => current.map((value, index) => index === i ? !value : value))}
                      aria-expanded={isOpen} aria-label={isOpen ? 'Close answer' : 'Show answer'}>
                      {isOpen ? '−' : '+'}
                    </button>
                  </div>
                  {isOpen && <div className="ht-faq-answer"><p>{faq.a}</p></div>}
                </div>
              );
            })}
=======
      {/* IMAGE STORY */}
      <section className="ht-image-story">
        <div className="ht-story-image">
          <img src="/aae8bd167e3100116aa24e9729a83360.jpg" alt="A table set for dinner" loading="lazy" />
        </div>
        <div className="ht-story-copy" {...rv()}>
          <span className="ht-eyebrow ht-eyebrow-light">Unhurried evenings</span>
          <h2>Dinner should feel <em>easy.</em></h2>
          <p>
            Family dinners, birthdays, a quiet catch-up with an old friend.
            Make the plan once and let the rest fall into place.
          </p>
          <button className="ht-btn ht-btn-orange" onClick={() => go('book')}>
            Book a table <span>&rarr;</span>
          </button>
        </div>
      </section>

      {/* PARTNER */}
      <section className="ht-partner-section">
        <div className="ht-container ht-partner-content" {...rv()}>
          <span className="ht-eyebrow ht-eyebrow-light">For restaurant owners</span>
          <h2>Run a restaurant? <em>Let’s fill your tables.</em></h2>
          <p>
            List your restaurant, manage reservations and receive pre-orders
            from one simple dashboard.
          </p>
          <button className="ht-btn ht-btn-orange" onClick={() => go('partner')}>
            Partner with us <span>&rarr;</span>
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="ht-section ht-faq-section">
        <div className="ht-container ht-faq-layout">
          <div className="ht-faq-heading" {...rv()}>
            <span className="ht-eyebrow">Questions</span>
            <h2>Good to <em>know.</em></h2>
            <p>A few quick answers before your first reservation.</p>
          </div>

          <div className="ht-faq-list" {...rv(1)}>
            {faqs.map((faq, i) => (
              <div className={`ht-faq-item ${openFaq === i ? 'open' : ''}`} key={faq.q}>
                <button
                  className="ht-faq-question"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  aria-expanded={openFaq === i}
                >
                  <span>{faq.q}</span>
                  <span className="ht-faq-icon" aria-hidden="true">+</span>
                </button>
                <div className="ht-faq-answer"><div><p>{faq.a}</p></div></div>
              </div>
            ))}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
          </div>
        </div>
      </section>

<<<<<<< HEAD
=======
      {/* FOOTER */}
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
      <footer className="ht-footer">
        <div className="ht-container">
          <div className="ht-footer-main">
            <div className="ht-footer-brand">
<<<<<<< HEAD
              <img src="/hungryto-logo-white.webp" alt="HungryTo" loading="lazy" />
              <p>Book a table, pre-order your favourite dishes and walk in to a ready meal.</p>
            </div>
=======
              <img src="/hungryto-logo.png" alt="HungryTo" loading="lazy" />
              <p>Book a table, pre-order your favourite dishes and walk in to a ready meal.</p>
            </div>

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
            <div className="ht-footer-column">
              <h3>Explore</h3>
              <button onClick={() => go('home')}>Home</button>
              <button onClick={() => go('restaurants')}>Restaurants</button>
              <button onClick={() => go('menu')}>Menu</button>
              <button onClick={() => go('book')}>Book a table</button>
            </div>
<<<<<<< HEAD
=======

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
            <div className="ht-footer-column">
              <h3>Account</h3>
              <button onClick={() => go('bookings')}>My bookings</button>
              <button onClick={() => go('dash')}>Dashboard</button>
              <button onClick={() => go('partner')}>Partner with us</button>
            </div>
          </div>
<<<<<<< HEAD
          <div className="ht-footer-bottom"><span>&copy; 2026 HungryTo</span></div>
        </div>
      </footer>
=======

          <div className="ht-footer-bottom">
            <span>&copy; 2026 HungryTo</span>
          </div>
        </div>
      </footer>

>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
    </main>
  );
}
