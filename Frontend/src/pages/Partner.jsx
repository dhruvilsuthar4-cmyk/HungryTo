import React, { useState } from 'react';
import { safeExternalUrl } from '../security/validation.js';

// Paste the Google Form link here (https://docs.google.com/forms/...). Leave "" until you have it.
const FORM_URL = "https://forms.gle/DRkahtusaErS7gyN9";
const PARTNER_FORM = safeExternalUrl(FORM_URL, ["forms.gle", "docs.google.com"]);

const POINTS = [["Reach more guests","Get discovered by diners looking for a table near them."],["Fill quiet slots","Bookings and pre-orders bring guests in at off-peak times."],["Manage from one place","Tables, reservations and menu in a single dashboard."]];

const STEPS = ["Restaurant submits the Google form.","HungryTo team reviews the application.","Physical restaurant verification.","Restaurant receives login credentials.","Restaurant manages its dashboard."];

export function Partner({go,notify}) {
  const [rid,setRid] = useState("");
  const [rErr,setRErr] = useState("");
  const restaurantLogin = () => {
    if (!rid.trim()) return setRErr("Enter your restaurant ID.");
    const r = RESTS.find(x => String(x.id) === rid.trim());
    if (!r) return setRErr("Restaurant ID not found. Check the ID and try again.");
    // An ID alone must never sign in a restaurant. Continue to password-based login instead.
    setRErr("Restaurant ID found. Please sign in with your restaurant email and password.");
    go("login");
  };
  const getStarted = PARTNER_FORM
    ? <a className="btn btn-o" href={PARTNER_FORM} target="_blank" rel="noopener noreferrer" style={{width:"100%",justifyContent:"center"}}>Create account</a>
    : <button className="btn btn-o" disabled style={{width:"100%",justifyContent:"center"}}>Create account</button>;
  return <section className="sec"><div className="wrap">
    <div className="grid2" style={{alignItems:"start",gap:56}}>
      <div>
        <div className="eyebrow">Partner with us</div>
        <h1 style={{fontSize:64,margin:"12px 0 20px",color:"#0B0B0B"}}>Grow your restaurant with HungryTo.</h1>
        <p className="muted" style={{fontSize:18,lineHeight:1.7,maxWidth:520}}>Take bookings, pre-orders and table management in one place. Share your details and our team will get in touch.</p>
        <img src="/bfac3a2a3a37e08b436675283001e2df.jpg" alt="Dishes served on a dark wooden table" style={{width:"100%",height:220,objectFit:"cover",borderRadius:18,display:"block",marginTop:28}}/>
        <div style={{marginTop:24,background:"#F7F7F5",borderRadius:18,padding:"26px 26px 24px"}}>
          <div className="eyebrow">Registration process</div>
          <h3 style={{fontSize:28,margin:"8px 0 18px"}}>How registration works</h3>
          <ol style={{listStyle:"none",padding:0,margin:0,display:"grid",gap:14}}>
            {STEPS.map((t,i)=><li key={t} style={{display:"flex",gap:14,alignItems:"center"}}><span className="seq-n">{i+1}</span><span style={{lineHeight:1.5}}>{t}</span></li>)}
          </ol>
        </div>
        <p className="muted" style={{marginTop:14,lineHeight:1.6}}>Bring more guests in on quiet days, and keep every table moving from one dashboard.</p>
        <div style={{display:"grid",gap:22,marginTop:36}}>
          {POINTS.map(([t,d],i)=><div key={t} style={{display:"flex",gap:16}}>
            <span className="seq-n">{i+1}</span>
            <div><h3 style={{fontSize:24,margin:"0 0 4px"}}>{t}</h3><p className="muted" style={{lineHeight:1.6}}>{d}</p></div>
          </div>)}
         
        </div>
        
        <div style={{marginTop:32,maxWidth:360}}>{getStarted}</div>
      </div>
      <div>
        <div className="glass" style={{padding:28}}>
          <h3 style={{fontSize:26,marginBottom:14}}>Restaurant login</h3>
          <input className="input" inputMode="numeric" placeholder="Enter your restaurant ID" value={rid} onChange={e=>{setRid(e.target.value.replace(/\D/g,"").slice(0,6)); setRErr("");}}/>
          {rErr && <p style={{color:"#c0392b",fontSize:14,marginTop:10}}>{rErr}</p>}
          <button className="btn btn-o" style={{width:"100%",justifyContent:"center",marginTop:12}} onClick={restaurantLogin}>Login</button>
        </div>
        <p className="muted" style={{marginTop:16,lineHeight:1.6,fontSize:15}}>Manage your menu, tables and reservations from one dashboard. Our team helps you get started.</p>
      </div>
    </div>
  </div></section>;
}