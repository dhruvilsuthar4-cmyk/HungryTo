import React from 'react';

export function Alerts({notes}) {
  return <section className="sec"><div className="wrap">
    <div className="eyebrow">Notifications</div>
    <h2 style={{fontSize:52,margin:"8px 0 28px"}}>Your alerts</h2>
    {notes.length ? <div className="stack">{notes.map((n,i) => <div key={i} className="glass row"><span>{n.t}</span><span className="muted" style={{fontSize:13}}>{n.at}</span></div>)}</div> : <p className="muted">No notifications yet.</p>}
  </div></section>;
}