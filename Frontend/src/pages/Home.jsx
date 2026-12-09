import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Tilt } from '../components/Tilt.jsx';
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

export function Home({ go }) {
  const [search, setSearch] = useState('');
  const [activeCuisine, setActiveCuisine] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const root = useRef(null);

  // Scroll reveal: elements marked data-reveal fade and rise into place once.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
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
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        el.style.setProperty('--hero-shift', `${y * 0.22}px`);
      });
    };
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
  const rv = (i = 0) => ({ 'data-reveal': '', style: { '--d': `${i * 90}ms` } });

  return (
    <main className="ht-home" ref={root}>

      {/* HERO */}
      <section className="ht-hero">
        <div className="ht-hero-image" />
        <div className="ht-hero-shade" />

        <div className="ht-container ht-hero-content">
          <div className="ht-eyebrow ht-eyebrow-light ht-in" style={{ '--i': 0 }}>
            <span /> Reserve. Pre-order. Arrive.
          </div>

          <h1>
            <span className="ht-line"><span style={{ '--i': 1 }}>Dine well,</span></span>
            <span className="ht-line"><span style={{ '--i': 2 }}>without the</span></span>
            <span className="ht-line"><em style={{ '--i': 3 }}>waiting.</em></span>
          </h1>

          <p className="ht-hero-description ht-in" style={{ '--i': 4 }}>
            Book a table at a restaurant you love and order your meal ahead of time.
            When you walk in, the evening is already taken care of.
          </p>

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
      <section className="ht-section ht-discover" id="restaurants">
        <div className="ht-container">
          <div className="ht-section-heading" {...rv()}>
            <div>
              <span className="ht-eyebrow">Restaurants</span>
              <h2>Where shall we <em>eat tonight?</em></h2>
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
            {filteredRestaurants.slice(0, 3).map((r, i) => (
              <div key={r.id} {...rv(i)}><RestaurantCard r={r} go={go} /></div>
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="ht-empty">Nothing matches that search. Try another cuisine or area.</div>
          )}
        </div>
      </section>

      {/* CUISINES */}
      <section className="ht-section ht-cuisines">
        <div className="ht-container">
          <div className="ht-section-heading" {...rv()}>
            <div>
              <span className="ht-eyebrow">Cuisines</span>
              <h2>Browse by <em>craving.</em></h2>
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
                  document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <img src={c.image} alt={c.name} loading="lazy" className="photo-crop" style={crop(c.name)} />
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
      <section className="ht-section ht-how">
        <div className="ht-container">
          <div className="ht-center-heading" {...rv()}>
            <span className="ht-eyebrow">How it works</span>
            <h2>From booking to <em>first bite.</em></h2>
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
            <button className="ht-btn ht-btn-dark" onClick={() => go('book')}>
              Reserve a table <span>&rarr;</span>
            </button>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="ht-section ht-benefits">
        <div className="ht-container ht-benefit-layout">
          <div className="ht-benefit-intro" {...rv()}>
            <span className="ht-eyebrow">Why HungryTo</span>
            <h2>Less waiting. <em>More dinner.</em></h2>
            <p>
              A good meal starts before you reach the door. We keep the booking
              and the ordering in one place so you can focus on who you are eating with.
            </p>
            <button className="ht-btn ht-btn-orange" onClick={() => go('restaurants')}>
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
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ht-footer">
        <div className="ht-container">
          <div className="ht-footer-main">
            <div className="ht-footer-brand">
              <img src="/hungryto-logo.png" alt="HungryTo" loading="lazy" />
              <p>Book a table, pre-order your favourite dishes and walk in to a ready meal.</p>
            </div>

            <div className="ht-footer-column">
              <h3>Explore</h3>
              <button onClick={() => go('home')}>Home</button>
              <button onClick={() => go('restaurants')}>Restaurants</button>
              <button onClick={() => go('menu')}>Menu</button>
              <button onClick={() => go('book')}>Book a table</button>
            </div>

            <div className="ht-footer-column">
              <h3>Account</h3>
              <button onClick={() => go('bookings')}>My bookings</button>
              <button onClick={() => go('dash')}>Dashboard</button>
              <button onClick={() => go('partner')}>Partner with us</button>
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
