import { cleanText } from '../security/validation.js';
import React, { useState, useRef, useEffect } from 'react';
import { BOT_LOGO } from '../data/images.js';

export function Chat() {
  const bodyRef = useRef(null);
  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight; });
  const [open,setOpen] = useState(false);
  const [v,setV] = useState("");
  const [msgs,setMsgs] = useState([{from:"bot",t:"Hi! I'm your HungryTo assistant. Ask me about bookings, pre-orders, fees or refunds."}]);
  const reply = q => {
    const s = q.toLowerCase();
    if (/coupon|offer|discount|code/.test(s)) return "Enter a coupon code in the payment step. Try HUNGRY20 for 20% off food or FIRST50 for ₹50 off.";
    if (/review|rating|feedback/.test(s)) return "Once your visit is marked completed, open My Bookings to rate it and leave a review.";
    if (/full|alternative|no room/.test(s)) return "If a slot is full for your party size, the booking page suggests other free slots.";
    if (/refund|cancel/.test(s)) return "Cancelling a confirmed booking refunds 85% of the amount paid. The remaining 15% is a cancellation deduction.";
    if (/fee|price|cost|pay/.test(s)) return "A ₹100 booking fee is charged at reservation to reduce no-shows. Pre-orders carry a ₹20 platform fee, and 50% of the total is paid in advance.";
    if (/menu|order|food|dish/.test(s)) return "You can pre-order in step 3 while booking. Add dishes and leave kitchen notes for the chef.";
    if (/table|book|reserve|slot|time/.test(s)) return "Pick a restaurant, date, 30-minute slot and party size, then select one or more free tables.";
    if (/\b(hi|hello|hey)\b/.test(s)) return "Hello! How can I help you plan your visit today?";
    return "I can help with bookings, pre-orders, fees and refunds. Try asking about any of these.";
  };
  const send = () => { if (!v.trim()) return; const q=cleanText(v,300); setMsgs(m=>[...m,{from:"me",t:q},{from:"bot",t:reply(q)}]); setV(""); };
  return <>
    <button className="fab" onClick={()=>setOpen(o=>!o)} aria-label="Open chat">{open ? "✕" : <img className="fab-logo" src={BOT_LOGO} alt="Open HungryTo assistant"/>}</button>
    {open && <div className="glass chat">
      <div className="chat-h"><img className="bot-av" src={BOT_LOGO} alt=""/>HungryTo Assistant</div>
      <div className="chat-b" ref={bodyRef}>{msgs.map((m,i)=><div key={i} className={"msg "+(m.from==="me"?"me":"")}>{m.t}</div>)}</div>
      <div className="chat-f">
        <input className="input" maxLength={300} placeholder="Ask anything…" value={v} onChange={e=>setV(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()}/>
        <button className="btn btn-o sm" onClick={send}>Send</button>
      </div>
    </div>}
  </>;
}