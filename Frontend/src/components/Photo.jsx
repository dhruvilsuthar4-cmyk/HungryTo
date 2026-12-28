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
