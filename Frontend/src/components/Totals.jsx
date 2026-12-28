import React from 'react';
import { fmt } from '../utils/helpers.js';

export function Totals({foodTotal,platform,grand,fee,advance,payNow,off}) {
  const row = (l,v,b) => <div className="sumrow" style={b?{fontWeight:700,fontSize:17,borderTop:"1px solid rgba(128,128,128,.3)",paddingTop:12,marginTop:6}:{}}><span>{l}</span><span>{v}</span></div>;
  return <div style={{marginTop:14}}>
    {row("Pre-order",fmt(foodTotal))}{row("Platform fee",fmt(platform))}{row("Pre-order total",fmt(grand))}{off>0 && row("Coupon discount","-"+fmt(off))}
    {row("Booking fee (now)",fmt(fee))}{row("50% advance (now)",fmt(advance))}{row("Pay now",fmt(payNow),true)}
    <p className="muted" style={{fontSize:12,marginTop:8}}>Remaining {fmt(grand-advance)} is settled at the restaurant.</p>
  </div>;
}