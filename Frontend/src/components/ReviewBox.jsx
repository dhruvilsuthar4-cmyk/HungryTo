import React, { useState } from 'react';

export function ReviewBox({b, onSubmit}) {
  const [r,setR] = useState(5); const [c,setC] = useState(""); const [ve,setVe] = useState("");
  return <div style={{display:"grid",gap:10,marginTop:12}}>
    <div className="chips">{[1,2,3,4,5].map(n => <button key={n} className={"chip "+(r>=n?"o":"")} onClick={()=>setR(n)}>{n} ★</button>)}</div>
    <input className="input" placeholder="Share your experience (required, at least 10 characters)" maxLength={300} value={c} onChange={e=>{setC(e.target.value); setVe("");}}/>{ve && <p style={{color:"#c0392b",fontSize:13}}>{ve}</p>}
    <button className="btn btn-k sm" style={{justifySelf:"start"}} onClick={()=>{ if (c.trim().length < 10) { setVe("Please write at least 10 characters."); return; } onSubmit({bid:b.id, rid:b.rid, rating:r, comment:c.trim()}); }}>Submit review</button>
  </div>;
}