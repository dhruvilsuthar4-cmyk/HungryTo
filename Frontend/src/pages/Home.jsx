
import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Tilt } from '../components/Tilt.jsx';
import { FOOD, RESTS } from '../data/restaurants.js';
import { RestaurantCard } from '../components/RestaurantCard.jsx';
import './Home.css';

// ===== HUNGRYTO FOOD ADVERTISEMENT SLIDESHOW =====
const heroAdImages = [
  '/hero/Top view frame with delicious food and black background _ Premium Photo.jpg',
  '/hero/AI generated Indian platter thali - Indian food set.jpg',
  '/hero/North Indian food.jpg',
  '/hero/Pasta.jpg',
  '/hero/Paneer Fried Rice (No Onion No Garlic).jpg',
];

// ===== CUISINE CARDS =====
const cuisines = [
  {
    name: 'Gujarati Thali',
    subtitle: 'Thali, undhiyu, sweet kadhi',
    image: '/images/Guj.jpeg',
  },
  {
    name: 'Punjabi',
    subtitle: 'Dal makhani and tandoori bread',
    image: '/images/pun.jpeg',
  },
  {
    name: 'South Indian',
    subtitle: 'Dosa, idli, filter coffee',
    image: '/images/SI.jpeg',
  },
  {
    name: 'Maharashtrian Chaat',
    subtitle: 'Pani puri, dahi puri and vada pav',
    image: '/images/Mh.jpeg',
  },
  {
    name: 'Hyderabadi',
    subtitle: 'Slow-cooked dum biryani',
    image: '/images/Hyd.jpeg',
  },
  {
    name: 'Himachali',
    subtitle: 'Smoky tandoor flavours and kebabs',
    image: '/images/HP.jpeg',
  },
];

// ===== BENEFITS =====
const benefits = [
  {
    icon: '01',
    title: 'No standing around',
    description: 'Pick a slot, walk in, sit down. The table is already yours.',
  },
  {
    icon: '02',
    title: 'The table you like',
    description:
      'Window, booth or a private corner. You choose where the evening happens.',
  },
  {
    icon: '03',
    title: 'Food that is ready',
    description:
      'Order while you book so the kitchen can start before you arrive.',
  },
  {
    icon: '04',
    title: 'One place for plans',
    description:
      'Every reservation, change and pre-order lives in your bookings.',
  },
];

// ===== HOW IT WORKS =====
const steps = [
  ['01', 'Choose a restaurant', 'Browse by cuisine, area or mood.'],
  [
    '02',
    'Pick your table',
    'Set the date, time, guests and where you would like to sit.',
  ],
  [
    '03',
    'Order ahead',
    'Add dishes to your booking. Skip this if you prefer to decide later.',
  ],
  ['04', 'Just arrive', 'Your table is set and the kitchen is expecting you.'],
];

// ===== FAQ =====
const faqs = [
  {
    q: 'What is HungryTo?',
    a: 'A simple way to book a restaurant table and, if you like, order your food before you get there.',
  },
  {
    q: 'Can I order food while booking?',
    a: 'Yes. The pre-order step is part of every booking. Dishes depend on each restaurant’s menu.',
  },
  {
    q: 'Can I choose my own table?',
    a: 'You can pick from the tables a restaurant has open for your date and time.',
  },
  {
    q: 'I run a restaurant. How do I join?',
    a: 'Use the Partner with us page. Register your restaurant and manage tables, menus and orders from your dashboard.',
  },
];

const cuisineCategory = {
  'Maharashtrian Chaat': 'Maharashtrian Chaat',
  'Himachali Tandoor & Kebab': 'Himachali Tandoor & Kebab',
  'Gujarati Thali': 'Gujarati Thali',
};

// ===== HOME LANDING PAGE =====
export function Home({ go, reviews = [], user = null }) {
  const [heroSlide, setHeroSlide] = useState(0);

  // ===== HERO SLIDESHOW =====
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroSlide((previous) => (previous + 1) % heroAdImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // ===== RESTAURANT DATA =====
  const [restaurants] = useState(() => {
    try {
      const saved = localStorage.getItem('hungryto:dashboard:restaurants');

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          return parsed.filter((r) => r.status === 'Approved');
        }
      }
    } catch {
      // Use built-in restaurant catalogue.
    }

    return RESTS;
  });

  // ===== FILTER STATES =====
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

  const showCustomerSections = user?.role === 'customer';

  // ===== SCROLL REVEAL ANIMATION =====
  useLayoutEffect(() => {
    const el = root.current;

    if (!el) return;

    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reduce) return;

    el.classList.add('reveal-ready');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -8% 0px',
      },
    );

    el.querySelectorAll('[data-reveal]').forEach((element) => {
      io.observe(element);
    });

    return () => io.disconnect();
  }, []);

  // ===== HERO SCROLL ANIMATION =====
  useEffect(() => {
    const el = root.current;

    if (
      !el ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);

      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        el.style.setProperty('--hero-shift', `${y * 0.22}px`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // ===== SEARCH, FILTER AND SORT =====
  const filteredRestaurants = restaurants
    .filter((r) => {
      const term = search.trim().toLowerCase();

      const searchable = [
        r.name,
        r.cat || r.category,
        r.area,
        r.city,
        r.state,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchesSearch = !term || searchable.includes(term);

      const selectedCategory =
        cuisineCategory[activeCuisine] || activeCuisine;

      const matchesCuisine =
        activeCuisine === 'All' ||
        (r.cat || r.category) === selectedCategory;

      const location = locationFilter.trim().toLowerCase();

      const matchesLocation =
        !location ||
        [r.area, r.city, r.state]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(location);

      const price = Number(r.priceForTwo || 0);

      const matchesPrice =
        priceFilter === 'all' ||
        (price > 0 &&
          ((priceFilter === 'budget' && price <= 500) ||
            (priceFilter === 'mid' && price > 500 && price <= 1000) ||
            (priceFilter === 'premium' && price > 1000)));

      const rating = Number(r.rating || 0);

      const matchesRating =
        ratingFilter === 'all' || rating >= Number(ratingFilter);

      return (
        matchesSearch &&
        matchesCuisine &&
        matchesLocation &&
        matchesPrice &&
        matchesRating
      );
    })
    .sort((a, b) => {
      if (sortBy === 'az') {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === 'rating') {
        return Number(b.rating || 0) - Number(a.rating || 0);
      }

      if (sortBy === 'price-low') {
        return Number(a.priceForTwo || 0) - Number(b.priceForTwo || 0);
      }

      if (sortBy === 'price-high') {
        return Number(b.priceForTwo || 0) - Number(a.priceForTwo || 0);
      }

      return 0;
    });

  // ===== RESET FILTERS =====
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

  // ===== REVEAL HELPER =====
  const rv = (i = 0) => ({
    'data-reveal': '',
    style: { '--d': `${i * 90}ms` },
  });

  return (
    <main className="ht-home" ref={root}>

      {/* ===== HUNGRYTO HEADER ===== */}
      <header className="ht-header">
        <div className="ht-container ht-header-inner">

          {/* LOGO */}
          <button
            type="button"
            className="ht-header-logo"
            onClick={() => go('home')}
            aria-label="HungryTo Home"
          >
            <img
              className="ht-logo-dark"
              src="./Logo on black.png"
              alt="HungryTo"
            />

            <img
              className="ht-logo-light"
              src="./Logo on white.png"
              alt="HungryTo"
            />
          </button>

          {/* NAVIGATION */}
          <nav className="ht-header-nav" aria-label="Main navigation">
            <button
              type="button"
              className="active"
              onClick={() => go('home')}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => go('restaurants')}
            >
              Restaurants
            </button>

            <button
              type="button"
              onClick={() => go('menu')}
            >
              Menu
            </button>

            <button
              type="button"
              onClick={() => go('book')}
            >
              Book a Table
            </button>
          </nav>

          {/* RESERVE BUTTON */}
          <button
            type="button"
            className="ht-btn ht-btn-orange ht-header-book"
            onClick={() => go('book')}
          >
            Reserve a Table <span>→</span>
          </button>

        </div>
      </header>

      {/* ===== HERO ===== */}
      <section className="ht-hero">
        <div
          className="ht-hero-image"
          aria-label="HungryTo food advertisement slideshow"
        >
          {heroAdImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt=""
              aria-hidden="true"
              className={`ht-hero-slide ${
                heroSlide === index ? 'active' : ''
              }`}
              fetchPriority={index === 0 ? 'high' : 'auto'}
            />
          ))}
        </div>

        <div className="ht-hero-shade" />

        <div className="ht-container ht-hero-content">
          <div
            className="ht-eyebrow ht-eyebrow-light ht-in"
            style={{ '--i': 0 }}
          >
            <span /> Reserve. Pre-order. Arrive.
          </div>

          <h1>
            <span className="ht-line">
              <span style={{ '--i': 1 }}>Dine well,</span>
            </span>

            <span className="ht-line">
              <span style={{ '--i': 2 }}>without the</span>
            </span>

            <span className="ht-line">
              <em style={{ '--i': 3 }}>waiting.</em>
            </span>
          </h1>

          <p className="ht-hero-description ht-in" style={{ '--i': 4 }}>
            Book a table at a restaurant you love and order your meal ahead of
            time. When you walk in, the evening is already taken care of.
          </p>

          <div className="ht-hero-actions ht-in" style={{ '--i': 5 }}>
            <button
              className="ht-btn ht-btn-orange"
              onClick={() => go('book')}
            >
              Book a table <span>&rarr;</span>
            </button>

            <button
              className="ht-btn ht-btn-outline"
              onClick={() => go('restaurants')}
            >
              View restaurants
            </button>
          </div>
        </div>

        <div className="ht-hero-bottom">
          <span>Scroll</span>
          <span className="ht-scroll-line" />
        </div>
      </section>

      {/* ===== MOOD CATEGORIES ===== */}
      <section className="ht-mood-section" aria-labelledby="ht-mood-title">
        <div className="ht-container">
          <div className="ht-mood-heading">
            <div>
              <span className="ht-eyebrow">Find your vibe</span>
              <h2 id="ht-mood-title">What's your mood today?</h2>
            </div>
            <button
              type="button"
              className="ht-mood-see-all"
              onClick={() => go('restaurants')}
            >
              Explore all <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="ht-mood-grid">
            {[
              {
                name: 'Near Me',
                image: './small div/near-me.jpg',
                description: 'Places around you',
              },
              {
                name: 'Family Dining',
                image: './small div/family-dining.jpg',
                description: 'Good times together',
              },
              {
                name: 'Top Buffets',
                image: './small div/top-buffets.jpg',
                description: 'A little of everything',
              },
              {
                name: 'Indian Food',
                image: './small div/indian-food.jpg',
                description: 'Desi favourites',
              },
              {
                name: 'Top Cafés',
                image: './small div/top-cafes.jpg',
                description: 'Coffee and more',
              },
              {
                name: 'Rooftop Places',
                image: './small div/rooftop-places.jpg',
                description: 'Dine with a view',
              },
              {
                name: 'Quick Bites',
                image: './small div/quick-bites.jpg',
                description: 'Something delicious',
              },
            ].map((item) => (
              <button
                type="button"
                className="ht-mood-card"
                key={item.name}
                onClick={() => go('restaurants')}
                aria-label={`Explore ${item.name} restaurants`}
              >
                <span className="ht-mood-icon">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="ht-mood-name">{item.name}</span>
                <span className="ht-mood-description">{item.description}</span>
                <span className="ht-mood-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RESTAURANTS ===== */}
      <section className="ht-section ht-discover" id="restaurants">
        <div className="ht-container">
          <div className="ht-section-heading" {...rv()}>
            <div>
              <span className="ht-eyebrow">Restaurants</span>

              <h2>
                Where shall we <em>eat tonight?</em>
              </h2>

              <p>
                Discover restaurants, explore cuisines and reserve your table.
              </p>
            </div>

            <button
              type="button"
              className="ht-text-link"
              onClick={() =>
                document
                  .getElementById('ht-restaurant-grid')
                  ?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
              }
            >
              See all <span>&rarr;</span>
            </button>
          </div>

          {/* ===== SEARCH TOOLBAR ===== */}
          <div className="ht-search-toolbar" {...rv(1)}>
            <div className="ht-search-box">
              <span className="ht-search-icon" aria-hidden="true">
                ⌕
              </span>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by restaurant, cuisine or area"
                aria-label="Search restaurants"
              />

              <button
                type="button"
                onClick={() => go('restaurants')}
              >
                Search
              </button>
            </div>

            <div className="ht-landing-controls">

              {/* ===== SORT ===== */}
              <div className="ht-landing-control-wrap">
                <button
                  type="button"
                  className={`ht-landing-control-btn ht-icon-control ${
                    sortOpen ? 'active' : ''
                  }`}
                  onClick={() => {
                    setSortOpen(!sortOpen);
                    setFilterOpen(false);
                  }}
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
                      <div>
                        <strong>Sort restaurants</strong>
                        <p>Choose how restaurants appear.</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSortOpen(false)}
                        aria-label="Close sort"
                      >
                        ×
                      </button>
                    </div>

                    {[
                      ['recommended', 'Recommended'],
                      ['az', 'Name: A–Z'],
                      ['rating', 'Rating: High to Low'],
                      ['price-low', 'Price: Low to High'],
                      ['price-high', 'Price: High to Low'],
                    ].map(([value, label]) => (
                      <label className="ht-sort-option" key={value}>
                        <input
                          type="radio"
                          name="restaurant-sort"
                          checked={sortBy === value}
                          onChange={() => {
                            setSortBy(value);
                            setSortOpen(false);
                          }}
                        />

                        {label}
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* ===== FILTER ===== */}
              <div className="ht-landing-control-wrap">
                <button
                  type="button"
                  className={`ht-landing-control-btn ht-icon-control ${
                    filterOpen ? 'active' : ''
                  }`}
                  onClick={() => {
                    setFilterOpen(!filterOpen);
                    setSortOpen(false);
                  }}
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
                      <div>
                        <strong>Filter restaurants</strong>
                        <p>Find a restaurant that matches your choice.</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setFilterOpen(false)}
                        aria-label="Close filters"
                      >
                        ×
                      </button>
                    </div>

                    <label className="ht-home-filter-field">
                      <span>Location / Area</span>

                      <input
                        value={locationFilter}
                        onChange={(e) =>
                          setLocationFilter(e.target.value)
                        }
                        placeholder="e.g. Sector 21"
                      />
                    </label>

                    <label className="ht-home-filter-field">
                      <span>Cuisine</span>

                      <select
                        value={activeCuisine}
                        onChange={(e) =>
                          setActiveCuisine(e.target.value)
                        }
                      >
                        <option value="All">All cuisines</option>
                        <option value="Punjabi">Punjabi</option>
                        <option value="Gujarati Thali">
                          Gujarati Thali
                        </option>
                        <option value="South Indian">
                          South Indian
                        </option>
                        <option value="Hyderabadi">Hyderabadi</option>
                        <option value="Maharashtrian Chaat">
                          Maharashtrian Chaat
                        </option>
                        <option value="Himachali Tandoor & Kebab">
                          Himachali Tandoor &amp; Kebab
                        </option>
                      </select>
                    </label>

                    <label className="ht-home-filter-field">
                      <span>Price for two</span>

                      <select
                        value={priceFilter}
                        onChange={(e) =>
                          setPriceFilter(e.target.value)
                        }
                      >
                        <option value="all">Any price</option>
                        <option value="budget">
                          Budget · up to ₹500
                        </option>
                        <option value="mid">₹501–₹1,000</option>
                        <option value="premium">Above ₹1,000</option>
                      </select>
                    </label>

                    <label className="ht-home-filter-field">
                      <span>Minimum rating</span>

                      <select
                        value={ratingFilter}
                        onChange={(e) =>
                          setRatingFilter(e.target.value)
                        }
                      >
                        <option value="all">Any rating</option>
                        <option value="3">3.0+ stars</option>
                        <option value="4">4.0+ stars</option>
                        <option value="4.5">4.5+ stars</option>
                      </select>
                    </label>

                    <div className="ht-home-filter-actions">
                      <button
                        type="button"
                        className="ht-home-reset"
                        onClick={() => {
                          setActiveCuisine('All');
                          setLocationFilter('');
                          setPriceFilter('all');
                          setRatingFilter('all');
                          setSearch('');
                        }}
                      >
                        Reset
                      </button>

                      <button
                        type="button"
                        className="ht-popover-apply"
                        onClick={() => setFilterOpen(false)}
                      >
                        Apply filters
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ===== RESULTS ===== */}
          <div className="ht-home-results">
            <span>
              Showing <strong>{filteredRestaurants.length}</strong> restaurants
            </span>

            <button type="button" onClick={resetAll}>
              Reset all
            </button>
          </div>

          <div className="ht-restaurant-grid" id="ht-restaurant-grid">
            {filteredRestaurants.slice(0, 3).map((r, i) => (
              <div key={r.id} {...rv(i)}>
                <RestaurantCard r={r} go={go} />
              </div>
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="ht-empty">
              Nothing matches that search. Try another cuisine or area.

              <button type="button" onClick={resetAll}>
                Reset filters
              </button>
            </div>
          )}

          {filteredRestaurants.length > 3 && (
            <div className="ht-home-see-all">
              <button
                className="ht-btn ht-btn-dark"
                onClick={() => go('restaurants')}
              >
                View all restaurants <span>&rarr;</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ===== CUISINES ===== */}
      <section className="ht-section ht-cuisines">
        <div className="ht-container">
          <div className="ht-section-heading" {...rv()}>
            <div className="ht-cuisine-heading">
              <h2>
                Browse by <em>craving.</em>
              </h2>
            </div>
          </div>

          <div className="ht-cuisine-grid">
            {cuisines.map((c, i) => (
              <button
                className="ht-cuisine-card"
                key={c.name}
                {...rv(i % 3)}
                onClick={() => {
                  setSearch('');
                  setActiveCuisine(c.name);

                  document
                    .getElementById('restaurants')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <img
                  className="ht-cuisine-image"
                  src={c.image}
                  alt={`${c.name} food`}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.style.display = 'none';
                  }}
                />

                <span className="ht-cuisine-shade" />

                <span className="ht-cuisine-copy">
                  <strong>{c.name}</strong>
                  <small>{c.subtitle}</small>
                </span>

                <span className="ht-cuisine-arrow">↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CUSTOMER ONLY: DISHES AND REVIEWS ===== */}
      {showCustomerSections && (
        <section className="ht-section cu">
          <div className="ht-container">
            <h2>Dishes from our menus</h2>

            <div className="cu-grid">
              {FOOD.filter(
                (d, i) =>
                  FOOD.findIndex((x) => x.rid === d.rid) === i,
              )
                .slice(0, 6)
                .map((d) => (
                  <button
                    type="button"
                    className="cu-card"
                    key={d.id}
                    onClick={() => go('book', d.rid)}
                  >
                    <strong>{d.name}</strong>
                    <br />

                    <span className="muted">
                      {restaurants.find((r) => r.id === d.rid)?.name},
                      {' '}₹{d.price}
                    </span>
                  </button>
                ))}
            </div>

            <h3>Customer reviews</h3>

            {reviews.length ? (
              <div className="cu-grid">
                {reviews.slice(0, 3).map((v) => (
                  <div className="cu-card" key={v.bid}>
                    <b>{v.rating} ★</b>
                    <p>{v.comment}</p>
                    <span className="muted">{v.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="muted">
                No reviews yet. You can leave one after a completed booking.
              </p>
            )}
          </div>
        </section>
      )}

      {/* ===== HOW IT WORKS ===== */}
      <section className="ht-section ht-how">
        <div className="ht-container">
          <div className="ht-center-heading" {...rv()}>
            <span className="ht-eyebrow">How it works</span>

            <h2>
              From booking to <em>first bite.</em>
            </h2>
          </div>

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
            <button
              className="ht-btn ht-btn-dark"
              onClick={() => go('book')}
            >
              Reserve a table <span>&rarr;</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== BENEFITS ===== */}
      <section className="ht-section ht-benefits">
        <div className="ht-container ht-benefit-layout">
          <div className="ht-benefit-intro" {...rv()}>
            <span className="ht-eyebrow">Why HungryTo</span>

            <h2>
              Less waiting. <em>More dinner.</em>
            </h2>

            <p>
              A good meal starts before you reach the door. We keep the booking
              and the ordering in one place so you can focus on who you are
              eating with.
            </p>

            <button
              className="ht-btn ht-btn-orange"
              onClick={() => go('restaurants')}
            >
              Find a restaurant <span>&rarr;</span>
            </button>
          </div>

          <div className="ht-benefit-grid">
            {benefits.map((b, i) => (
              <div key={b.title} {...rv(i)}>
                <Tilt className="ht-benefit-card">
                  <span className="ht-benefit-icon">{b.icon}</span>
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
                </Tilt>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RESTAURANT OWNERS ===== */}
      <section className="ht-partner-section">
        <div className="ht-container ht-partner-content" {...rv()}>
          <div>
            <span className="ht-eyebrow ht-eyebrow-light">
              For restaurant owners
            </span>

            <h2>
              Run a restaurant? <em>Let’s fill your tables.</em>
            </h2>

            <p>
              List your restaurant, manage reservations and receive pre-orders
              from one simple dashboard.
            </p>
          </div>

          <button
            className="ht-btn ht-btn-orange"
            onClick={() => go('partner')}
          >
            Partner with us <span>&rarr;</span>
          </button>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="ht-section ht-faq-section">
        <div className="ht-container ht-faq-layout">
          <div className="ht-faq-heading">
            <span className="ht-eyebrow">Questions</span>

            <h2>
              Good to <em>know.</em>
            </h2>

            <p>A few quick answers before your first reservation.</p>
          </div>

          <div className="ht-faq-list">
            {faqs.map((faq, i) => {
              const isOpen = openFaq[i];

              return (
                <div
                  className={`ht-faq-item ${isOpen ? 'active' : ''}`}
                  key={faq.q}
                >
                  <div className="ht-faq-question">
                    <span className="ht-faq-question-text">
                      {faq.q}
                    </span>

                    <button
                      type="button"
                      className="ht-faq-icon"
                      onClick={() =>
                        setOpenFaq((current) =>
                          current.map((value, index) =>
                            index === i ? !value : value,
                          ),
                        )
                      }
                      aria-expanded={isOpen}
                      aria-label={
                        isOpen ? 'Close answer' : 'Show answer'
                      }
                    >
                      {isOpen ? '−' : '+'}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="ht-faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="ht-footer">
        <div className="ht-container">
          <div className="ht-footer-main">
            <div className="ht-footer-brand">
              <img
                src="/Logo on black.png"
                alt="HungryTo"
                loading="lazy"
              />

              <p>
                Book a table, pre-order your favourite dishes and walk in to a
                ready meal.
              </p>
            </div>

            <div className="ht-footer-column">
              <h3>Explore</h3>

              <button onClick={() => go('home')}>Home</button>
              <button onClick={() => go('restaurants')}>
                Restaurants
              </button>
              <button onClick={() => go('menu')}>Menu</button>
              <button onClick={() => go('book')}>Book a table</button>
            </div>

            <div className="ht-footer-column">
              <h3>Account</h3>

              <button onClick={() => go('bookings')}>
                My bookings
              </button>

              <button onClick={() => go('dash')}>
                Dashboard
              </button>

              <button onClick={() => go('partner')}>
                Partner with us
              </button>
            </div>
          </div>

          <div className="ht-footer-bottom">
            <span>&copy; 2026 HungryTo</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
