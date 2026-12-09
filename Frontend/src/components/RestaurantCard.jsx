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
}
