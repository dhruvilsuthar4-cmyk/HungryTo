<<<<<<< HEAD

import React, { useEffect, useState } from 'react';
import { Tilt } from './Tilt.jsx';
import { Photo } from './Photo.jsx';
import { REST_IMG, FOOD_PHOTO, dishImg } from '../data/images.js';
import { FOOD } from '../data/restaurants.js';
import './RestaurantCard.css';

export function RestaurantCard({ r, go }) {
  const [showDetails, setShowDetails] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  // Only this restaurant's menu
  const savedMenuItems = (() => {
    try {
      const raw = localStorage.getItem('hungryto:dashboard:menu-items');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  })();
  const restaurantManagedItems = savedMenuItems.filter(
    (dish) => Number(dish.rid) === Number(r.id)
  );
  const menu = restaurantManagedItems.length
    ? restaurantManagedItems.filter((dish) => dish.active !== false)
    : Array.isArray(r.menu) && r.menu.length
      ? r.menu
      : FOOD.filter((dish) => Number(dish.rid) === Number(r.id));

  // Use owner-submitted photos when available, otherwise use the existing cuisine photo.
  const defaultImage = REST_IMG[r.cat] || FOOD_PHOTO;
  const gallery = [
    ...(Array.isArray(r.gallery) ? r.gallery : []),
    defaultImage,
    ...menu.map((dish) => dish.image || dishImg(dish.name, dish.cat))
  ].filter((image, index, array) =>
    image && array.indexOf(image) === index
  );
  const mainImage = gallery[0] || defaultImage;

  useEffect(() => {
    if (!showDetails) return;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setShowDetails(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [showDetails]);

  const openDetails = () => {
    setActiveImage(0);
    setShowDetails(true);
  };

  return (
    <>
      <Tilt className="ht-restaurant-card">
        {/* RESTAURANT IMAGE */}
        <button
          type="button"
          className="ht-restaurant-card-image"
          onClick={openDetails}
          aria-label={`View ${r.name} photos and menu`}
        >
          <Photo
            src={mainImage}
            alt={r.name}
            emoji={r.emoji}
            height={210}
            chip={`★ ${r.rating}`}
          />

          <span className="ht-image-view-label">
            View photos ↗
          </span>
        </button>

        {/* RESTAURANT INFORMATION */}
        <div className="ht-restaurant-card-content">
          <div className="ht-restaurant-category">
            <span />
            {r.cat}
          </div>

          <h3>{r.name}</h3>

          <p className="ht-restaurant-description">
            {r.blurb}
          </p>

          {/* LOCATION AND DINING TIME */}
          <div className="ht-restaurant-meta">
            <span>📍 {r.area}</span>
            <span>{r.din} min dining</span>
          </div>

          {/* VIEW RESTAURANT BUTTON */}
          <button
            type="button"
            className="ht-view-restaurant-btn"
            onClick={openDetails}
          >
            View Restaurant <span>→</span>
          </button>
        </div>
      </Tilt>

      {/* RESTAURANT DETAILS MODAL */}
      {showDetails && (
        <div
          className="ht-restaurant-modal-overlay"
          onClick={() => setShowDetails(false)}
        >
          <div
            className="ht-restaurant-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${r.name} details`}
          >
            {/* MODAL HEADER */}
            <div className="ht-modal-header">
              <div>
                <span className="ht-modal-eyebrow">
                  {r.cat}
                </span>

                <h2>{r.name}</h2>

                <p>
                  📍 {r.area} &nbsp; · &nbsp; ★ {r.rating}
                </p>
              </div>

              <button
                type="button"
                className="ht-modal-close"
                onClick={() => setShowDetails(false)}
                aria-label="Close restaurant details"
              >
                ×
              </button>
            </div>

            {/* IMAGE GALLERY */}
            <section className="ht-modal-gallery-section">
              <div className="ht-modal-section-heading">
                <h3>Restaurant Gallery</h3>
                <span>
                  {activeImage + 1} / {gallery.length}
                </span>
              </div>

              <div className="ht-modal-main-image">
                <img
                  src={gallery[activeImage] || mainImage}
                  alt={`${r.name} gallery ${activeImage + 1}`}
                />
              </div>

              {gallery.length > 1 && (
                <div className="ht-modal-thumbnails">
                  {gallery.map((image, index) => (
                    <button
                      type="button"
                      key={`${r.id}-image-${index}`}
                      className={activeImage === index ? 'active' : ''}
                      onClick={() => setActiveImage(index)}
                      aria-label={`Show image ${index + 1}`}
                    >
                      <img
                        src={image}
                        alt={`${r.name} ${index + 1}`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* RESTAURANT MENU */}
            <section className="ht-modal-menu-section">
              <div className="ht-modal-section-heading">
                <div>
                  <span className="ht-modal-eyebrow">
                    Fresh from the kitchen
                  </span>
                  <h3>Our Menu</h3>
                </div>

                <span>{menu.length} dishes</span>
              </div>

              {menu.length > 0 ? (
                <div className="ht-modal-menu-list">
                  {menu.map((dish) => (
                    <article
                      className="ht-modal-menu-item"
                      key={dish.id}
                    >
                      <div className="ht-menu-dish-image">
                        <img
                          src={dish.image || dishImg(dish.name, dish.cat) || mainImage}
                          alt={dish.name}
                          loading="lazy"
                        />
                      </div>

                      <div className="ht-menu-dish-info">
                        <span className="ht-menu-dish-category">
                          {dish.cat}
                        </span>

                        <h4>{dish.name}</h4>

                        <span className="ht-menu-veg">
                          <i className={dish.veg ? 'veg' : 'non-veg'} />
                          {dish.veg
                            ? 'Vegetarian'
                            : 'Non-vegetarian'}
                        </span>
                      </div>

                      <strong className="ht-menu-price">
                        ₹{Number(dish.price).toLocaleString('en-IN')}
                      </strong>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="ht-menu-empty">
                  Menu details are not available yet.
                </p>
              )}
            </section>

            {/* MODAL FOOTER */}
            <div className="ht-modal-footer">
              <button
                type="button"
                onClick={() => {
                  setShowDetails(false);
                  if (go) go('book', r.id);
                }}
              >
                Reserve a table →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
=======
import React from 'react';
import { Tilt } from './Tilt.jsx';
import { Photo } from './Photo.jsx';
import { REST_IMG } from '../data/images.js';

export function RestaurantCard({r,go}) {
  return <Tilt style={{padding:16}}>
    <Photo src={REST_IMG[r.cat]} alt={r.name} emoji={r.emoji} height={190} chip={"★ "+r.rating}/>
    <div style={{padding:"0 8px 8px"}}>
      <div style={{marginTop:18}}><span className="eyebrow">{r.cat}</span></div>
      <h3 style={{fontSize:32,margin:"6px 0 8px"}}>{r.name}</h3>
      <p className="muted" style={{fontSize:14,lineHeight:1.6}}>{r.blurb}</p>
      <div className="meta"><span>{r.area}</span><span>{r.din} min dining</span></div>
      <button className="btn btn-k" style={{marginTop:20,width:"100%",justifyContent:"center"}} onClick={()=>go("book",r.id)}>Reserve a table</button>
    </div>
  </Tilt>;
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
}
