
import React, { useState } from 'react';
import './Partner.css';

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScjxiEh7m0xJCykiLDJS5nMm0Zr7vV8fkMAZg7C4tpe2F-LwA/viewform';

export function Partner({ go }) {
  const [restaurantId, setRestaurantId] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (!restaurantId.trim()) {
      setError('Please enter your Restaurant ID or mobile number.');
      return;
    }

    setError('');
    go?.('login');
  };

  const steps = [
    {
      number: '01',
      icon: '✎',
      title: 'Share your restaurant details',
      description: 'Tell us about your restaurant, location and speciality.'
    },
    {
      number: '02',
      icon: '▧',
      title: 'Submit your menu and photos',
      description: 'Showcase your food, menu and restaurant experience.'
    },
    {
      number: '03',
      icon: '✓',
      title: 'Get verified and go live',
      description: 'Complete verification and welcome your customers.'
    }
  ];

  return (
    <main className="partner-page">

      {/* PREMIUM HERO */}

      <section className="partner-hero">

        <div className="partner-hero-overlay" />

        <div className="partner-hero-inner">

          <div className="partner-hero-text">

            <span className="partner-eyebrow">
              <span className="eyebrow-line" />
              HUNGRYTO BUSINESS PARTNERS
            </span>

            <h1>
              Grow your restaurant.
              <br />
              <span>Reach more food lovers.</span>
            </h1>

            <div className="partner-hero-points">
              <span>✓ Restaurant visibility</span>
              <span>✓ Booking management</span>
              <span>✓ Business growth</span>
            </div>

          </div>

          {/* LOGIN CARD */}

          <div className="partner-login-card">

            <div className="login-card-top">
              <span className="login-card-label">
                PARTNER PORTAL
              </span>
            </div>

            <h2>Login</h2>

            <p className="login-description">
              Access your restaurant dashboard
              and manage your business.
            </p>

            <form onSubmit={handleLogin}>

              <label htmlFor="restaurant-login">
                Restaurant ID / Mobile number
              </label>

              <input
                id="restaurant-login"
                type="text"
                placeholder="Enter your ID or mobile number"
                value={restaurantId}
                onChange={(e) => {
                  setRestaurantId(e.target.value);
                  setError('');
                }}
              />

              {error && (
                <p className="partner-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="partner-login-button"
              >
                Continue to Login
                <span>→</span>
              </button>

            </form>

            <div className="login-card-footer">
              Secure access to your HungryTo partner account.
            </div>

          </div>

        </div>

        <div className="partner-hero-bottom">
          <span>YOUR RESTAURANT</span>
          <span className="hero-bottom-line" />
          <span>YOUR GROWTH WITH HUNGRYTO</span>
        </div>

      </section>

      {/* REGISTRATION INFORMATION */}

      <section className="partner-content">

        <div className="partner-columns">

          {/* LEFT SIDE: THREE STEPS */}

          <div className="partner-left">

            <div className="section-overline">
              THE PARTNERSHIP JOURNEY
            </div>

            <h2 className="partner-section-title">
              Three simple steps.
              <br />
              <span>One great opportunity.</span>
            </h2>

            <div className="partner-title-underline" />

            <p className="partner-section-description">
              Getting your restaurant started with
              HungryTo is simple. Follow these steps
              to begin your partnership.
            </p>

            <div className="partner-steps">

              {steps.map((step) => (
                <div className="partner-step" key={step.number}>

                  <div className="partner-step-icon">
                    {step.icon}
                  </div>

                  <div className="partner-step-info">

                    <span className="step-number">
                      STEP {step.number}
                    </span>

                    <h3>{step.title}</h3>

                    <p>{step.description}</p>

                  </div>

                  <span className="step-arrow">↗</span>

                </div>
              ))}

            </div>

            {/* REGISTER BUTTON BELOW STEP 03 */}

            <div className="partner-left-register">

              <div className="left-register-text">

                <span>READY TO GET STARTED?</span>

                <h3>
                  Become a HungryTo Partner
                </h3>

                <p>
                  Register your restaurant and take the
                  first step towards growing your business.
                </p>

              </div>

              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="partner-left-register-button"
              >
                Register Your Restaurant
                <span>→</span>
              </a>

            </div>

          </div>

          {/* RIGHT SIDE: DOCUMENTS AND REGISTRATION */}

          <div className="partner-right">

            <div className="section-overline">
              GET READY TO PARTNER
            </div>

            <h2 className="partner-doc-title">
              Everything you need
              <br />
              before applying.
            </h2>

            <p className="partner-doc-subtitle">
              Keep these documents ready for a smooth
              registration and verification process.
            </p>

            {/* REGISTER CARD */}

            <div className="partner-register-card">

              <div className="register-card-content">

                <span className="register-overline">
                  START YOUR JOURNEY
                </span>

                <h3>
                  Let's grow
                  <br />
                  together.
                </h3>

                <p>
                  New to HungryTo? Submit your restaurant
                  details through our registration form.
                  Our team will review your application.
                </p>

              </div>

              <div className="register-image" />

            </div>

            {/* APPROVAL NOTE */}

            <div className="partner-bottom-note">

              <span className="note-icon">ⓘ</span>

              <p>
                Your restaurant will be visible to customers
                after the HungryTo team completes the
                verification and approval process.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Partner;
