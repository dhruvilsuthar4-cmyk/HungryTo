import React from 'react';

export const Stepper = ({v,set,min=0,max=99}) => <div className="stepper"><button onClick={()=>set(Math.max(min,v-1))}>−</button><b>{v}</b><button onClick={()=>set(Math.min(max,v+1))}>+</button></div>;