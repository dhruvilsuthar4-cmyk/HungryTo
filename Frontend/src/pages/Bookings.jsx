import React from 'react';
import { LoginGate } from '../components/LoginGate.jsx';
import { fmt } from '../utils/helpers.js';
import { ReviewBox } from '../components/ReviewBox.jsx';

export function Bookings({user,bookings,setBookings,go,notify,reviews,addReview}) {
  if (!user) return <LoginGate go={go} title="Log in to see your bookings" text="Your reservations and pre-orders appear here once you are logged in."/>;
  const mine = bookings.filter(b => b.owner === user.email);
  const cancel = b => {
    const hrs = (new Date(b.date+"T"+b.slot) - new Date()) / 3600000; const refund = b.status==="Pending" ? b.paid : hrs >= 2 ? Math.round(b.paid*.85) : 0;
    setBookings(bs=>bs.map(x=>x.id===b.id?{...x,status:"Cancelled",refund}:x));
    notify(`Cancelled ${b.id} · refund ${fmt(refund)}`);
  };
  return <section className="sec"><div className="wrap">
    <div className="eyebrow">My bookings</div>
    <h2 style={{fontSize:52,margin:"8px 0 28px"}}>Your reservations</h2>
    {!mine.length ? <div className="glass" style={{padding:40,textAlign:"center"}}>
      <p className="muted">No bookings yet.</p>
      <button className="btn btn-o" style={{marginTop:18}} onClick={()=>go("book")}>Make your first booking</button>
    </div> : <div className="stack">{mine.map(b=><div key={b.id} className="glass row">
      <div>
        <span className="eyebrow">{b.id} · {b.status}</span>
        <h3 style={{fontSize:28}}>{b.name}</h3>
        <p className="muted">{b.date} · {b.slot} · {b.party} guests · Tables {b.tables.join(", ")}</p>
        {b.items.length>0 && <p className="muted" style={{fontSize:14,marginTop:6}}>Pre-order: {b.items.map(i=>`${i.q}× ${i.name}`).join(", ")}</p>}
      </div>
      <div style={{textAlign:"right"}}>
        <div className="muted" style={{fontSize:13}}>Paid now</div>
        <b style={{fontSize:22}}>{fmt(b.paid)}</b>
        {b.refund!=null && <div className="muted" style={{fontSize:13}}>Refunded {fmt(b.refund)}</div>}
        {(b.status==="Confirmed" || b.status==="Pending") && <div><button className="btn btn-g sm" style={{marginTop:10}} onClick={()=>cancel(b)}>Cancel booking</button></div>}
        {b.status==="Completed" && !reviews.some(x=>x.bid===b.id) && <div style={{minWidth:260}}><ReviewBox b={b} onSubmit={addReview}/></div>}
      </div>
    </div>)}</div>}
  </div></section>;
}