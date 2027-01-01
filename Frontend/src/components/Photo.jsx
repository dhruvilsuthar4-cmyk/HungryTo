import React, { useState, useEffect } from 'react';
import { crop, FOOD_PHOTO } from '../data/images.js';

export function Photo({
  src,
  alt = 'Food image',
  emoji = '🍽️',
  height = 170,
  chip,
  style = {},
}) {
  const [imageSrc, setImageSrc] = useState(src || FOOD_PHOTO);
  const [bad, setBad] = useState(false);

  // Update image whenever src changes.
  useEffect(() => {
    setImageSrc(src || FOOD_PHOTO);
    setBad(false);
  }, [src]);

  // Generate crop styling for local food photography.
  const cropStyle = crop(alt, imageSrc);

  // Fallback to FOOD_PHOTO if the requested image fails.
  const handleImageError = () => {
    if (imageSrc !== FOOD_PHOTO) {
      setImageSrc(FOOD_PHOTO);
    } else {
      setBad(true);
    }
  };

  return (
    <div className="photo" style={{ height, ...style }}>
      {!bad ? (
        <img
          src={imageSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={cropStyle ? 'photo-crop' : ''}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            ...cropStyle,
          }}
          onError={handleImageError}
        />
      ) : (
        <div className="photo-fallback">
          {emoji}
        </div>
      )}

      <span className="photo-shine" />

      {chip && (
        <span className="photo-chip">{chip}</span>
      )}
    </div>
  );
}

export default Photo;