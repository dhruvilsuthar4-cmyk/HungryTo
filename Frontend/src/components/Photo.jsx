<<<<<<< HEAD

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

  useEffect(() => {
    setImageSrc(src || FOOD_PHOTO);
    setBad(false);
  }, [src]);

  const cropStyle = crop(alt, imageSrc);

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
=======
import React, { useState } from 'react';
import { crop } from '../data/images.js';

// Image with glass caption chip. Falls back to the emoji tile if the image is missing or fails.
export function Photo({src, alt, emoji, height=170, chip, style}) {
  const [bad,setBad] = useState(false);
  return <div className="photo" style={{height, ...style}}>
    {src && !bad
      ? <img src={src} alt={alt} loading="lazy" className={crop(alt,src) ? "photo-crop" : undefined} style={crop(alt,src)} onError={()=>setBad(true)}/>
      : <div className="photo-fallback">{emoji}</div>}
    <span className="photo-shine"/>
    {chip && <span className="photo-chip">{chip}</span>}
  </div>;
}
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
