import React from 'react';

export function Field({label, ...p}) { return <div style={{marginBottom:14}}><label className="lbl">{label} <span style={{color:"var(--o)"}}>*</span></label><input className="input" {...p}/></div>; }