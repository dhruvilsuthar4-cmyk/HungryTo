import React from 'react';

// Card wrapper. The old 3D tilt and glare were removed: they fight the hover lift,
// cost a layout read on every mouse move and are noisy on a page full of cards.
// The name and props are unchanged so existing imports keep working.
export function Tilt({children, className="", onClick, style}) {
  return <div className={"glass tilt "+className} style={style} onClick={onClick}>{children}</div>;
}
