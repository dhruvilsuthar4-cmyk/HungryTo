
import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
} from 'react';

import { Tilt } from '../components/Tilt.jsx';
import { FOOD, RESTS } from '../data/restaurants.js';
import { RestaurantCard } from '../components/RestaurantCard.jsx';
import './Home.css';

// ==========================================
// HUNGRYTO HOME PAGE
// ==========================================

const heroAdImages = [
  '/hero/Top view frame with delicious food and black background _ Premium Photo.jpg',
  '/hero/AI generated Indian platter thali - Indian food set.jpg',
  '/hero/North Indian food.jpg',
  '/hero/Pasta.jpg',
  '/hero/Paneer Fried Rice (No Onion No Garlic).jpg',
];

const fallbackImages = [
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200',
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200',
];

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

const moods = [
  {
    name: 'Near Me',
    image: '/small div/near-me.jpg',
    description: 'Places around you',
  },
  {
    name: 'Family Dining',
    image: '/small div/family-dining.jpg',
    description: 'Good times together',
  },
  {
    name: 'Top Buffets',
    image: '/small div/top-buffets.jpg',
    description: 'A little of everything',
  },
  {
    name: 'Indian Food',
    image: '/small div/indian-food.jpg',
    description: 'Desi favourites',
  },
  {
    name: 'Top Cafés',
    image: '/small div/top-cafes.jpg',
    description: 'Coffee and more',
  },
  {
    name: 'Rooftop Places',
    image: '/small div/rooftop-places.jpg',
    description: 'Dine with a view',
  },
  {
    name: 'Quick Bites',
    image: '/small div/quick-bites.jpg',
    description: 'Something delicious',
  },
];

const benefits = [
  {
    icon: '01',
    title: 'No standing around',
    description:
      'Pick a slot, walk in, sit down. Your table is already yours.',
  },
  {
    icon: '02',
    title: 'The table you like',
    description:
      'Choose a window, booth or private corner.',
  },
  {
    icon: '03',
    title: 'Food that is ready',
    description:
      'Order while booking so the kitchen can prepare ahead.',
  },
  {
    icon: '04',
    title: 'One place for plans',
    description:
      'Manage reservations, changes and pre-orders in one place.',
  },
];

const steps = [
  ['01', 'Choose a restaurant', 'Browse by cuisine, area or mood.'],
  ['02', 'Pick your table', 'Select date, time and guests.'],
  ['03', 'Order ahead', 'Add your favourite dishes to the booking.'],
  ['04', 'Just arrive', 'Your table is ready for you.'],
];

const faqs = [
  {
    q: 'What is HungryTo?',
    a: 'HungryTo makes restaurant table reservations and food pre-orders simple.',
  },
  {
    q: 'Can I order food while booking?',
    a: 'Yes. You can select dishes from the restaurant menu while booking.',
  },
  {
    q: 'Can I choose my own table?',
    a: 'You can choose from the tables available for your selected date and time.',
  },
  {
    q: 'How can a restaurant join HungryTo?',
    a: 'Use Partner with us to register your restaurant and manage your business.',
  },
];

const cuisineCategory = {
  'Maharashtrian Chaat': 'Maharashtrian Chaat',
  'Himachali': 'Himachali Tandoor & Kebab',
  'Gujarati Thali': 'Gujarati Thali',
};

// ==========================================
// RESTAURANT IMAGE HELPER
// ==========================================

function getRestaurantImage(restaurant, index = 0) {
  return (
    restaurant.image ||
    restaurant.imageUrl ||
    restaurant.restaurantImage ||
    restaurant.coverImage ||
    restaurant.banner ||
    restaurant.photo ||
    restaurant.thumbnail ||
    (Array.isArray(restaurant.images)
      ? restaurant.images[0]
      : '') ||
    fallbackImages[index % fallbackImages.length]
  );
}

// ==========================================
// FEATURED RESTAURANT ADVERTISEMENT
// ==========================================

function FeaturedRestaurantAds({ restaurants, go }) {
  const [active, setActive] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const featured = restaurants.slice(0, 9);

  useEffect(() => {
    if (featured.length < 2) return;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % featured.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [featured.length]);

  if (!featured.length) return null;

  const next = () => {
    setActive((current) => (current + 1) % featured.length);
  };

  const previous = () => {
    setActive(
      (current) =>
        (current - 1 + featured.length) % featured.length,
    );
  };

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <section
      className="ht-featured"
      style={{
        background: '#0b0b0b',
        color: '#fff',
        padding: '55px 0 65px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: 'min(94%, 1250px)',
          margin: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'end',
            gap: 20,
            marginBottom: 30,
          }}
        >
          <div>
            <span
              style={{
                color: '#ff8b4a',
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              DISCOVER SOMETHING SPECIAL
            </span>

            <h2
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: 'clamp(34px, 5vw, 52px)',
                fontWeight: 500,
                margin: '10px 0',
              }}
            >
              Featured <em style={{ color: '#ff7115' }}>this week.</em>
            </h2>

            <p style={{ color: '#aaa', fontSize: 13 }}>
              Explore handpicked restaurants and exclusive experiences.
            </p>
          </div>

          <button
            type="button"
            onClick={() => go('restaurants')}
            style={{
              background: 'transparent',
              color: '#ff8b4a',
              border: 0,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Explore all →
          </button>
        </div>

        {/* ADVERTISEMENT SLIDER */}

        <div
          style={{
            position: 'relative',
            height: 'clamp(360px, 57vw, 600px)',
            isolation: 'isolate',
          }}
        >
          {featured.map((r, index) => {
            const offset =
              (index - active + featured.length) % featured.length;

            const visible = offset < 3;
            const id = r.id || r.name || index;

            return (
              <article
                key={id}
                style={{
                  position: 'absolute',
                  inset: 0,
                  overflow: 'hidden',
                  borderRadius: 24,
                  background: '#202020',
                  zIndex: featured.length - offset,
                  visibility: visible ? 'visible' : 'hidden',
                  pointerEvents: offset === 0 ? 'auto' : 'none',
                  transform: `
                    translateX(${offset * 30}px)
                    scale(${1 - offset * 0.045})
                  `,
                  transition: 'transform .5s ease',
                }}
              >
                <img
                  src={getRestaurantImage(r, index)}
                  alt={r.name || 'Featured restaurant'}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    position: 'absolute',
                    inset: 0,
                    objectFit: 'cover',
                  }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      fallbackImages[index % fallbackImages.length];
                  }}
                />

                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(0deg,rgba(0,0,0,.96),rgba(0,0,0,.3) 65%,transparent)',
                  }}
                />

                <button
                  type="button"
                  onClick={() => toggleFavorite(id)}
                  aria-label="Toggle favourite"
                  style={{
                    position: 'absolute',
                    top: 20,
                    right: 20,
                    width: 45,
                    height: 45,
                    borderRadius: '50%',
                    background: '#0009',
                    border: '1px solid #ffffff66',
                    color: '#fff',
                    fontSize: 25,
                    cursor: 'pointer',
                  }}
                >
                  {favorites.includes(id) ? '♥' : '♡'}
                </button>

                <div
                  style={{
                    position: 'absolute',
                    left: 30,
                    right: 30,
                    bottom: 28,
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      background: '#078a5a',
                      padding: '8px 13px',
                      borderRadius: 8,
                      fontWeight: 800,
                      marginBottom: 12,
                    }}
                  >
                    ★ {Number(r.rating || 4.5).toFixed(1)}
                  </span>

                  <h3
                    style={{
                      fontSize: 'clamp(25px, 4vw, 42px)',
                      fontWeight: 750,
                      margin: '0 0 8px',
                    }}
                  >
                    {r.name}
                  </h3>

                  <p style={{ color: '#ddd', fontSize: 14 }}>
                    {[r.area, r.city].filter(Boolean).join(' · ') ||
                      r.location ||
                      'Discover this restaurant'}
                  </p>

                  <span
                    style={{
                      display: 'inline-block',
                      background: '#07543c',
                      color: '#70e6b9',
                      padding: '10px 15px',
                      borderRadius: 7,
                      marginTop: 15,
                      fontWeight: 700,
                      fontSize: 13,
                    }}
                  >
                    {r.offer || r.discount || 'Special dining experience'}
                  </span>

                  <div>
                    <button
                      type="button"
                      onClick={() => go('book', r.id)}
                      style={{
                        background: '#ff7115',
                        color: '#fff',
                        border: 0,
                        padding: '12px 20px',
                        marginTop: 17,
                        cursor: 'pointer',
                        fontWeight: 800,
                      }}
                    >
                      Book a table →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          <button
            type="button"
            onClick={previous}
            aria-label="Previous restaurant"
            style={sliderArrow('left')}
          >
            ‹
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next restaurant"
            style={sliderArrow('right')}
          >
            ›
          </button>
        </div>

        {/* PAGINATION */}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 17,
            marginTop: 24,
          }}
        >
          <button type="button" onClick={previous} style={pageArrow}>
            ‹
          </button>

          <span
            style={{
              background: '#242424',
              borderRadius: 30,
              padding: '7px 18px',
            }}
          >
            {active + 1} / {featured.length}
          </span>

          <button type="button" onClick={next} style={pageArrow}>
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

const sliderArrow = (side) => ({
  position: 'absolute',
  top: '45%',
  [side]: 15,
  zIndex: 20,
  width: 43,
  height: 43,
  borderRadius: '50%',
  border: '1px solid #ffffff66',
  background: '#0009',
  color: '#fff',
  fontSize: 30,
  cursor: 'pointer',
});

const pageArrow = {
  background: 'transparent',
  color: '#fff',
  border: 0,
  fontSize: 24,
  cursor: 'pointer',
};

// ==========================================
// MAIN HOME COMPONENT
// ==========================================

export function Home({ go, reviews = [], user = null }) {
  const [heroSlide, setHeroSlide] = useState(0);

  const [restaurants] = useState(() => {
    try {
      const saved = localStorage.getItem(
        'hungryto:dashboard:restaurants',
      );

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          const approved = parsed.filter(
            (r) => r.status === 'Approved',
          );

          if (approved.length) return approved;
        }
      }
    } catch {
      // Use built-in catalogue.
    }

    return RESTS;
  });

  // FILTER STATES

  const [search, setSearch] = useState('');
  const [activeCuisine, setActiveCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('recommended');
  const [locationFilter, setLocationFilter] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');

  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(
    () => faqs.map(() => true),
  );

  const root = useRef(null);

  const showCustomerSections = user?.role === 'customer';

  // HERO SLIDESHOW

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroSlide(
        (previous) => (previous + 1) % heroAdImages.length,
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // SCROLL REVEAL

  useLayoutEffect(() => {
    const el = root.current;

    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    el.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -8% 0px',
      },
    );

    el.querySelectorAll('[data-reveal]').forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // FILTER AND SORT

  const filteredRestaurants = restaurants
    .filter((r) => {
      const term = search.trim().toLowerCase();

      const searchable = [
        r.name,
        r.cat,
        r.category,
        r.area,
        r.city,
        r.state,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchesSearch =
        !term || searchable.includes(term);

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
          (
            (priceFilter === 'budget' && price <= 500) ||
            (priceFilter === 'mid' && price > 500 && price <= 1000) ||
            (priceFilter === 'premium' && price > 1000)
          ));

      const rating = Number(r.rating || 0);

      const matchesRating =
        ratingFilter === 'all' ||
        rating >= Number(ratingFilter);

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
        return Number(a.priceForTwo || 0) -
          Number(b.priceForTwo || 0);
      }

      if (sortBy === 'price-high') {
        return Number(b.priceForTwo || 0) -
          Number(a.priceForTwo || 0);
      }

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

  const rv = (index = 0) => ({
    'data-reveal': '',
    style: { '--d': `${index * 90}ms` },
  });

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <main className="ht-home" ref={root}>

      {/* ======================================
          HEADER
      ====================================== */}

      <header className="ht-header">
        <div className="ht-container ht-header-inner">

          <button
            type="button"
            className="ht-header-logo"
            onClick={() => go('home')}
            aria-label="HungryTo Home"
          >
            <img
              className="ht-logo-dark"
              src="/Logo on black.png"
              alt="HungryTo"
            />

            <img
              className="ht-logo-light"
              src="/Logo on white.png"
              alt="HungryTo"
            />
          </button>

          <nav className="ht-header-nav">
            <button
              className="active"
              onClick={() => go('home')}
            >
              Home
            </button>

            <button onClick={() => go('restaurants')}>
              Restaurants
            </button>

            <button onClick={() => go('menu')}>
              Menu
            </button>

            <button onClick={() => go('book')}>
              Book a Table
            </button>
          </nav>

          <button
            className="ht-btn ht-btn-orange ht-header-book"
            onClick={() => go('book')}
          >
            Reserve a Table →
          </button>
        </div>
      </header>

      {/* ======================================
          HERO
      ====================================== */}

      <section className="ht-hero">
        
<div className="ht-hero-image">
  {heroAdImages.map((image, index) => (
    <img
      key={image}
      src={image}
      alt=""
      aria-hidden="true"
      className={`ht-hero-slide ${
        heroSlide === index ? 'active' : ''
      }`}
    />
  ))}
</div>


        <div className="ht-hero-shade" />

        <div className="ht-container ht-hero-content">
          <div className="ht-eyebrow ht-eyebrow-light ht-in">
            <span /> Reserve. Pre-order. Arrive.
          </div>

          <h1>
            <span className="ht-line">
              <span>Dine well,</span>
            </span>

            <span className="ht-line">
              <span>without the</span>
            </span>

            <span className="ht-line">
              <em>waiting.</em>
            </span>
          </h1>

          <p className="ht-hero-description">
            Book a table at a restaurant you love and order your meal ahead
            of time. When you walk in, the evening is already taken care of.
          </p>

          <div className="ht-hero-actions">
            <button
              className="ht-btn ht-btn-orange"
              onClick={() => go('book')}
            >
              Book a table →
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

      {/* ======================================
          MOOD CATEGORIES
      ====================================== */}

      <section className="ht-mood-section">
        <div className="ht-container">

          <div className="ht-mood-heading">
            <div>
              <span className="ht-eyebrow">Find your vibe</span>
              <h2>What's your mood today?</h2>
            </div>

            <button
              className="ht-mood-see-all"
              onClick={() => go('restaurants')}
            >
              Explore all →
            </button>
          </div>

          <div className="ht-mood-grid">
            {moods.map((item) => (
              <button
                type="button"
                className="ht-mood-card"
                key={item.name}
                onClick={() => go('restaurants')}
              >
                <span className="ht-mood-icon">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                  />
                </span>

                <span className="ht-mood-name">
                  {item.name}
                </span>

                <span className="ht-mood-description">
                  {item.description}
                </span>

                <span className="ht-mood-arrow">↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          FEATURED RESTAURANT ADS
      ====================================== */}

      <FeaturedRestaurantAds
        restaurants={restaurants}
        go={go}
      />

      {/* ======================================
          RESTAURANT DISCOVERY
      ====================================== */}

      <section
        className="ht-section ht-discover"
        id="restaurants"
      >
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
              className="ht-text-link"
              onClick={() => go('restaurants')}
            >
              See all →
            </button>
          </div>

          {/* SEARCH */}

          <div className="ht-search-toolbar" {...rv(1)}>
            <div className="ht-search-box">
              <span className="ht-search-icon">⌕</span>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by restaurant, cuisine or area"
              />

              <button onClick={() => go('restaurants')}>
                Search
              </button>
            </div>

            <div className="ht-landing-controls">

              {/* SORT */}

              <div className="ht-landing-control-wrap">
                <button
                  className="ht-landing-control-btn ht-icon-control"
                  onClick={() => {
                    setSortOpen(!sortOpen);
                    setFilterOpen(false);
                  }}
                  aria-expanded={sortOpen}
                >
                  ⇅
                </button>

                {sortOpen && (
                  <div className="ht-landing-popover">
                    <div className="ht-popover-heading">
                      <strong>Sort restaurants</strong>

                      <button onClick={() => setSortOpen(false)}>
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
                      <label
                        className="ht-sort-option"
                        key={value}
                      >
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

              {/* FILTER */}

              <div className="ht-landing-control-wrap">
                <button
                  className="ht-landing-control-btn ht-icon-control"
                  onClick={() => {
                    setFilterOpen(!filterOpen);
                    setSortOpen(false);
                  }}
                  aria-expanded={filterOpen}
                >
                  ☷
                </button>

                {filterOpen && (
                  <div className="ht-landing-popover">
                    <div className="ht-popover-heading">
                      <strong>Filter restaurants</strong>

                      <button onClick={() => setFilterOpen(false)}>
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
                        placeholder="Enter area"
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
                        {cuisines.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name}
                          </option>
                        ))}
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
                        <option value="budget">Up to ₹500</option>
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
                        <option value="3">3.0+</option>
                        <option value="4">4.0+</option>
                        <option value="4.5">4.5+</option>
                      </select>
                    </label>

                    <div className="ht-home-filter-actions">
                      <button
                        className="ht-home-reset"
                        onClick={resetAll}
                      >
                        Reset
                      </button>

                      <button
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

          {/* RESULTS */}

          <div className="ht-home-results">
            <span>
              Showing <strong>{filteredRestaurants.length}</strong> restaurants
            </span>

            <button onClick={resetAll}>
              Reset all
            </button>
          </div>

          <div
            className="ht-restaurant-grid"
            id="ht-restaurant-grid"
          >
            {filteredRestaurants.slice(0, 3).map((r, index) => (
              <div key={r.id || index} {...rv(index)}>
                <RestaurantCard r={r} go={go} />
              </div>
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="ht-empty">
              Nothing matches your search.

              <button onClick={resetAll}>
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
                View all restaurants →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ======================================
          CUISINES
      ====================================== */}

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
            {cuisines.map((c, index) => (
              <button
                className="ht-cuisine-card"
                key={c.name}
                {...rv(index % 3)}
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
                  alt={c.name}
                  loading="lazy"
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

      {/* ======================================
          CUSTOMER DISHES AND REVIEWS
      ====================================== */}

      {showCustomerSections && (
        <section className="ht-section cu">
          <div className="ht-container">

            <h2>Dishes from our menus</h2>

            <div className="cu-grid">
              {FOOD.filter(
                (dish, index) =>
                  FOOD.findIndex(
                    (item) => item.rid === dish.rid,
                  ) === index,
              )
                .slice(0, 6)
                .map((dish) => (
                  <button
                    type="button"
                    className="cu-card"
                    key={dish.id}
                    onClick={() => go('book', dish.rid)}
                  >
                    <strong>{dish.name}</strong>
                    <br />

                    <span className="muted">
                      {restaurants.find(
                        (r) => r.id === dish.rid,
                      )?.name}
                      {' '}₹{dish.price}
                    </span>
                  </button>
                ))}
            </div>

            <h3>Customer reviews</h3>

            {reviews.length ? (
              <div className="cu-grid">
                {reviews.slice(0, 3).map((review, index) => (
                  <div
                    className="cu-card"
                    key={review.bid || index}
                  >
                    <b>{review.rating} ★</b>
                    <p>{review.comment}</p>
                    <span className="muted">{review.name}</span>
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

      {/* ======================================
          HOW IT WORKS
      ====================================== */}

      <section className="ht-section ht-how">
        <div className="ht-container">

          <div className="ht-center-heading" {...rv()}>
            <span className="ht-eyebrow">How it works</span>

            <h2>
              From booking to <em>first bite.</em>
            </h2>
          </div>

          <div className="ht-steps-grid">
            {steps.map(([number, title, description], index) => (
              <div
                className="ht-step"
                key={number}
                {...rv(index)}
              >
                <span className="ht-step-number">{number}</span>
                <div className="ht-step-line" />
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button
              className="ht-btn ht-btn-dark"
              onClick={() => go('book')}
            >
              Reserve a table →
            </button>
          </div>
        </div>
      </section>

      {/* ======================================
          BENEFITS
      ====================================== */}

      <section className="ht-section ht-benefits">
        <div className="ht-container ht-benefit-layout">

          <div className="ht-benefit-intro" {...rv()}>
            <span className="ht-eyebrow">Why HungryTo</span>

            <h2>
              Less waiting. <em>More dinner.</em>
            </h2>

            <p>
              A good meal starts before you reach the door. We keep the
              booking and ordering in one place.
            </p>

            <button
              className="ht-btn ht-btn-orange"
              onClick={() => go('restaurants')}
            >
              Find a restaurant →
            </button>
          </div>

          <div className="ht-benefit-grid">
            {benefits.map((benefit, index) => (
              <div key={benefit.title} {...rv(index)}>
                <Tilt className="ht-benefit-card">
                  <span className="ht-benefit-icon">
                    {benefit.icon}
                  </span>

                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </Tilt>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          RESTAURANT PARTNERS
      ====================================== */}

      <section className="ht-partner-section">
        <div className="ht-container ht-partner-content" {...rv()}>
          <div>
            <span className="ht-eyebrow ht-eyebrow-light">
              For restaurant owners
            </span>

            <h2>
              Run a restaurant? <em>Let's fill your tables.</em>
            </h2>

            <p>
              List your restaurant, manage reservations and receive
              pre-orders from one simple dashboard.
            </p>
          </div>

          <button
            className="ht-btn ht-btn-orange"
            onClick={() => go('partner')}
          >
            Partner with us →
          </button>
        </div>
      </section>

      {/* ======================================
          FAQ
      ====================================== */}

      <section className="ht-section ht-faq-section">
        <div className="ht-container ht-faq-layout">

          <div className="ht-faq-heading">
            <span className="ht-eyebrow">Questions</span>

            <h2>
              Good to <em>know.</em>
            </h2>

            <p>
              A few quick answers before your first reservation.
            </p>
          </div>

          <div className="ht-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq[index];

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
                          current.map((value, i) =>
                            i === index ? !value : value,
                          ),
                        )
                      }
                      aria-expanded={isOpen}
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

      {/* ======================================
          FOOTER
      ====================================== */}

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
                Book a table, pre-order your favourite dishes and
                walk in to a ready meal.
              </p>
            </div>

            <div className="ht-footer-column">
              <h3>Explore</h3>

              <button onClick={() => go('home')}>
                Home
              </button>

              <button onClick={() => go('restaurants')}>
                Restaurants
              </button>

              <button onClick={() => go('menu')}>
                Menu
              </button>

              <button onClick={() => go('book')}>
                Book a table
              </button>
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
            <span>© 2026 HungryTo</span>
          </div>

        </div>
      </footer>

    </main>
  );
}

export default Home;
