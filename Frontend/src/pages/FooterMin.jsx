import React from 'react';

export function FooterMin({go}) {
  const link = (l,k) => <button key={l} onClick={()=>go(k)} style={{color:"#bdbdbd",textAlign:"left",fontSize:15}}>{l}</button>;
  return <footer className="foot"><div className="wrap">
    <div className="foot-grid" style={{gridTemplateColumns:"1.2fr 1fr 1fr"}}>
      <div><img src="/hungryto-logo.png" alt="HungryTo" className="logo-img"/><p style={{color:"#9a9a9a",lineHeight:1.7,marginTop:18,maxWidth:300}}>Book a table, pre-order your favourite dishes, and walk in to a ready meal.</p></div>
      <div><h4>Explore</h4><div style={{display:"grid",gap:10}}>{[link("Home","home"),link("Restaurants","restaurants"),link("Menu","menu"),link("Book a table","book")]}</div></div>
      <div><h4>Account</h4><div style={{display:"grid",gap:10}}>{[link("My bookings","bookings"),link("Dashboard","dash")]}</div></div>
    </div>
    <div className="foot-bottom"><span>© 2026 HungryTo</span></div>
  </div></footer>;
}