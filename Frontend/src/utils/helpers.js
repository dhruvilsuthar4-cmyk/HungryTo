

export const fmt = n => "₹" + Number(n).toLocaleString("en-IN");

export const ymd = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");

export const TODAY = ymd(new Date());

export const MAXD = ymd(new Date(Date.now() + 60*864e5));

export const isBooked = (rid,date,slot,no) => { let h=0; for (const c of rid+date+slot+no) h=(h*31+c.charCodeAt(0))%997; return h%4===0; };

export const slotsFor = r => { const o=[]; for (let h=r.open; h<=r.close-2; h++) for (const m of [0,30]) o.push(String(h).padStart(2,"0")+":"+(m?"30":"00")); return o; };

export function countUp(el) { el.querySelectorAll(".kpi b").forEach(b => { const m = b.textContent.match(/^([^\d]*)([\d,]+)(.*)$/); if (!m) return; const target = +m[2].replace(/,/g, ""), comma = m[2].includes(","), t0 = performance.now(); const tick = now => { const p = Math.min((now - t0) / 1200, 1); const v = Math.round(target * (1 - Math.pow(1 - p, 3))); b.textContent = m[1] + (comma ? v.toLocaleString("en-IN") : v) + m[3]; if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }); }