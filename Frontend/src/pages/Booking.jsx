
import React, { useState } from 'react';
import { MAXD, TODAY, fmt, isBooked, slotsFor } from '../utils/helpers.js';
import { COUPONS, FOOD, RESTS, TABLES } from '../data/restaurants.js';
import { LoginGate } from '../components/LoginGate.jsx';
import { Stepper } from '../components/Stepper.jsx';
import { Tilt } from '../components/Tilt.jsx';
import { Totals } from '../components/Totals.jsx';

export function Booking({user,pick,go,bookings,setBookings,avail,notify}) {
  const [rid,setRid] = useState(pick ?? null);
  const [date,setDate] = useState(TODAY);
  const [slot,setSlot] = useState("19:00");
  const [party,setParty] = useState(2);
  const [tables,setTables] = useState([]);
  const [cart,setCart] = useState({});
  const [note,setNote] = useState("");
  const [method,setMethod] = useState("UPI");
  const [step,setStep] = useState(1);
  const [done,setDone] = useState(null);
  const [code,setCode] = useState("");
  const [coupon,setCoupon] = useState(null);
  const [cmsg,setCmsg] = useState("");
  const [paymentVerified,setPaymentVerified] = useState(false);
  const [bookingError,setBookingError] = useState("");

  const r = RESTS.find(x=>x.id===rid);

  // Any booking/payment change invalidates the previous demo verification.
  const invalidatePayment = () => {
    setPaymentVerified(false);
    setBookingError("");
  };

  const chooseRest = id => {
    setRid(id);
    setTables([]);
    setCart({});
    setSlot("19:00");
    setCoupon(null);
    setCode("");
    setCmsg("");
    invalidatePayment();
  };

  const changeDate = value => {
    setDate(value);
    setTables([]);
    invalidatePayment();
  };

  const changeParty = value => {
    setParty(value);
    setTables([]);
    invalidatePayment();
  };

  const changeSlot = value => {
    setSlot(value);
    setTables([]);
    invalidatePayment();
  };

  const toggleT = no => {
    const table = TABLES.find(t=>t[0]===no);
    if (!table || isBooked(rid,date,slot,no)) return;

    setTables(current => {
      if (current.includes(no)) {
        return current.filter(x=>x!==no);
      }

      const currentSeats = current.reduce((sum,n)=>{
        const t = TABLES.find(x=>x[0]===n);
        return sum + (t ? t[1] : 0);
      },0);

      // Do not add unnecessary extra tables once the party is seated.
      if (currentSeats >= party) return current;

      return [...current,no];
    });

    invalidatePayment();
  };

  // Food selection: only the current restaurant's available menu can be added.
  const setQty = (id,q) => {
    const food = FOOD.find(f=>f.id===Number(id));

    if (!food || food.rid!==rid || avail?.[food.id]) return;

    const quantity = Math.max(0,Math.min(10,Math.floor(Number(q)||0)));

    setCart(current => {
      const next = {...current};

      if (quantity===0) delete next[id];
      else next[id] = quantity;

      return next;
    });

    invalidatePayment();
  };

  const cap = tables.reduce((sum,no)=>{
    const table = TABLES.find(t=>t[0]===no);
    return sum + (table ? table[1] : 0);
  },0);

  // Ignore invalid IDs and food belonging to another restaurant.
  const cartItems = Object.entries(cart)
    .map(([id,q])=>({
      food:FOOD.find(f=>f.id===Number(id)),
      q:Number(q)
    }))
    .filter(x=>x.food && x.food.rid===rid && x.q>0);

  const unavailableItems = cartItems.filter(x=>avail?.[x.food.id]);
  const selectedItems = cartItems.filter(x=>!avail?.[x.food.id]);

  const foodTotal = selectedItems.reduce(
    (sum,x)=>sum+x.food.price*x.q,0
  );

  const platform = foodTotal ? 20 : 0;
  const grand = foodTotal + platform;
  const advance = Math.round(grand*.5);
  const fee = 100;

  const off = coupon
    ? coupon.pct
      ? Math.round(foodTotal*coupon.pct/100)
      : Math.min(coupon.flat,foodTotal)
    : 0;

  const grandD = grand-off;
  const advanceD = Math.round(grandD*.5);
  const payD = fee+advanceD;

  const T = {
    foodTotal,
    platform,
    grand:grandD,
    fee,
    advance:advanceD,
    payNow:payD,
    off
  };

  const verifyPayment = () => {
    if (!["UPI","Card","Net Banking"].includes(method)) {
      setBookingError("Choose a valid payment method.");
      return;
    }

    if (unavailableItems.length) {
      setBookingError("Remove unavailable food items before payment.");
      setStep(3);
      return;
    }

    if (!r || !tables.length || cap<party) {
      setBookingError("Please select enough available tables first.");
      setStep(2);
      return;
    }

    setPaymentVerified(true);
    setBookingError("");
    notify("Advance payment verified in demo mode");
  };

  const confirm = () => {
    // Recheck table availability at the final confirmation stage.
    const invalidTable = tables.some(table=>
      !TABLES.some(t=>t[0]===table) ||
      isBooked(rid,date,slot,table)
    );

    if (!r || !tables.length || cap<party || invalidTable) {
      setBookingError(
        "One or more selected tables are no longer available. Please go back and choose again."
      );
      setPaymentVerified(false);
      setStep(2);
      return;
    }

    if (unavailableItems.length) {
      setBookingError("Some selected dishes are no longer available.");
      setPaymentVerified(false);
      setStep(3);
      return;
    }

    if (!paymentVerified) {
      setBookingError("Verify the advance payment before confirming the booking.");
      return;
    }

    const b = {
      id:"BK-"+(6001+bookings.length),
      owner:user.email,
      rid,
      name:r.name,
      date,
      slot,
      party,
      tables:[...tables],
      items:selectedItems.map(({food,q})=>({
        name:food.name,
        q,
        sub:food.price*q
      })),
      ...T,
      paid:T.payNow,
      status:"Pending",
      method,
      note
    };

    setBookings(bs=>[b,...bs]);
    setDone(b);
    notify("Booking confirmation message sent · "+b.id);
  };

  const applyCoupon = () => {
    if (!code.trim()) {
      setCoupon(null);
      setCmsg("Enter a coupon code first");
      invalidatePayment();
      return;
    }

    const found = COUPONS[code.trim()];

    if (!found) {
      setCoupon(null);
      setCmsg("That code is not valid");
    } else if (!foodTotal) {
      setCoupon(null);
      setCmsg("Add food items before applying a coupon");
    } else {
      setCoupon({...found});
      setCmsg("Coupon applied: "+found.label);
    }

    invalidatePayment();
  };

  if (!user) return <LoginGate
    go={go}
    title="Log in to book a table"
    text="Your booking and pre-order are saved to your account, so you can track or cancel them later."
  />;

  if (done) return (
    <section className="sec">
      <div className="wrap">
        <div className="glass" style={{padding:48,textAlign:"center",maxWidth:620,margin:"0 auto"}}>
          <div className="check">✓</div>
          <h2 style={{fontSize:44,marginTop:16}}>Request sent to the restaurant</h2>
          <p className="muted" style={{marginTop:10}}>
            Booking <b>{done.id}</b> at {done.name} · {done.date}, {done.slot} · {done.party} guests · Tables {done.tables.join(", ")}
          </p>
          <div className="btns">
            <button className="btn btn-k" onClick={()=>go("bookings")}>View my bookings</button>
            <button className="btn btn-g" onClick={()=>{
              setDone(null);
              setStep(1);
              setTables([]);
              setCart({});
              setNote("");
              setCoupon(null);
              setCode("");
              setCmsg("");
              setPaymentVerified(false);
              setBookingError("");
            }}>Book another</button>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <section className="sec">
      <div className="wrap">
        <div className="eyebrow">Book a table</div>
        <h2 style={{fontSize:52,margin:"8px 0 28px"}}>Reserve & pre-order</h2>

        <div className="steps">
          {["Restaurant & slot","Choose table","Pre-order food","Review & pay"].map((s,i)=>
            <div key={s} className={"step "+(step===i+1?"on":step>i+1?"done":"")}>
              <i>{i+1}</i>{s}
            </div>
          )}
        </div>

        {step===1 && (
          <div className="glass" style={{padding:32}}>
            <h3 style={{fontSize:32}}>1 · Choose restaurant, date & time</h3>

            <div className="chips" style={{marginTop:20}}>
              {RESTS.map(x=>
                <button key={x.id} className={"chip "+(rid===x.id?"o":"")} onClick={()=>chooseRest(x.id)}>
                  {x.emoji} {x.name}
                </button>
              )}
            </div>

            <div className="grid2" style={{marginTop:28}}>
              <div>
                <label className="lbl">Date</label>
                <input
                  type="date"
                  className="input"
                  min={TODAY}
                  max={MAXD}
                  value={date}
                  onChange={e=>changeDate(e.target.value)}
                />
              </div>
              <div>
                <label className="lbl">Party size</label>
                <Stepper v={party} set={changeParty} min={1} max={12}/>
              </div>
            </div>

            {r && <>
              <label className="lbl" style={{marginTop:24}}>Time slot · 30-minute intervals</label>
              <div className="slots">
                {slotsFor(r).map(s=>{
                  const n=TABLES.filter(t=>!isBooked(rid,date,s,t[0])).length;
                  return (
                    <button
                      key={s}
                      disabled={!n || (date===TODAY && new Date(date+"T"+s)<new Date())}
                      className={"slot "+(slot===s?"on":"")}
                      onClick={()=>changeSlot(s)}
                    >
                      <b>{s}</b><small>{n} free</small>
                    </button>
                  );
                })}
              </div>
            </>}

            {r && (() => {
              const seats = t=>TABLES.filter(x=>!isBooked(rid,date,t,x[0]))
                .reduce((sum,x)=>sum+x[1],0);

              if (seats(slot)>=party) return null;

              const alt=slotsFor(r).filter(s=>seats(s)>=party).slice(0,6);

              return (
                <div style={{marginTop:22}}>
                  <p className="muted" style={{fontSize:14,marginBottom:10}}>
                    {slot} does not have room for {party} guests. Try another slot:
                  </p>
                  <div className="chips">
                    {alt.length ? alt.map(s=>
                      <button key={s} className="chip" onClick={()=>changeSlot(s)}>{s}</button>
                    ) : <span className="muted">No free slots for this party on {date}. Try another date.</span>}
                  </div>
                </div>
              );
            })()}

            <div style={{marginTop:32,textAlign:"right"}}>
              <button className="btn btn-o" disabled={!r || !date} onClick={()=>setStep(2)}>
                Continue to tables →
              </button>
              {!r && <p className="muted" style={{fontSize:13,marginTop:10}}>Required: choose a restaurant first.</p>}
            </div>
          </div>
        )}

        {step===2 && r && (
          <div className="glass" style={{padding:32}}>
            <h3 style={{fontSize:32}}>2 · Select your table{party>1?"s":""}</h3>
            <p className="muted" style={{marginTop:6}}>
              {r.name} · {date} at {slot} · party of {party}. Combine tables to seat everyone.
            </p>

            <div className="tgrid" style={{marginTop:24}}>
              {TABLES.map(t=>{
                const busy=isBooked(rid,date,slot,t[0]);
                const on=tables.includes(t[0]);
                const icon={Window:"🪟",Family:"🍽️",Booth:"🛋️",Private:"🥂"}[t[2]];

                return (
                  <Tilt
                    key={t[0]}
                    onClick={()=>!busy&&toggleT(t[0])}
                    className={"tbl "+(busy?"busy ":"")+(on?"on":"")}
                    style={{padding:22,cursor:busy?"not-allowed":"pointer"}}
                  >
                    <div style={{fontSize:34}}>{icon}</div>
                    <h4 style={{fontSize:26,marginTop:8}}>{t[0]}</h4>
                    <small className="muted">{t[2]} · seats {t[1]}</small>
                    <div><span className="tag">{busy?"Reserved":on?"Selected":"Available"}</span></div>
                  </Tilt>
                );
              })}
            </div>

            <div className="bar">
              <span>Seats selected: <b>{cap}</b> / {party} needed</span>
              <span style={{display:"flex",gap:10}}>
                <button className="btn btn-g" onClick={()=>setStep(1)}>Back</button>
                <span className="muted" style={{fontSize:13}}>
                  {cap<party ? "Required: select tables for "+party+" guests" : ""}
                </span>
                <button className="btn btn-o" disabled={cap<party} onClick={()=>setStep(3)}>
                  Continue to pre-order →
                </button>
              </span>
            </div>
          </div>
        )}

        {step===3 && r && (
          <div className="split">
            <div className="glass" style={{padding:28}}>
              <h3 style={{fontSize:32}}>
                3 · Pre-order food{" "}
                <span className="muted" style={{fontSize:14,fontFamily:"Inter,sans-serif"}}>optional</span>
              </h3>

              <div style={{marginTop:14}}>
                {FOOD.filter(f=>f.rid===rid).map(f=>{
                  const unavailable=!!avail?.[f.id];
                  const quantity=cart[f.id]||0;

                  return (
                    <div key={f.id} className={"dish "+(unavailable?"off":"")}>
                      <div>
                        <span className={"veg "+(f.veg?"v":"n")}/>
                        <b>{f.name}</b>
                        <div className="muted" style={{fontSize:13}}>
                          {f.cat} · {fmt(f.price)}
                          {unavailable?" · Unavailable today":""}
                        </div>
                      </div>

                      {unavailable ? (
                        <div style={{display:"flex",alignItems:"center",gap:8}}>
                          <span className="muted">Unavailable</span>
                          {quantity>0 && (
                            <button className="btn btn-g sm" onClick={()=>setQty(f.id,0)}>
                              Remove
                            </button>
                          )}
                        </div>
                      ) : (
                        <Stepper
                          v={quantity}
                          set={q=>setQty(f.id,q)}
                          min={0}
                          max={10}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <label className="lbl" style={{marginTop:22}}>Kitchen notes</label>
              <textarea
                className="input"
                rows={2}
                maxLength={200}
                placeholder="e.g. less spicy, birthday candle…"
                value={note}
                onChange={e=>setNote(e.target.value)}
              />

              {unavailableItems.length>0 && (
                <p style={{color:"#ffb3a8",fontSize:13,marginTop:12}}>
                  Remove unavailable dishes before continuing.
                </p>
              )}

              {bookingError && (
                <p style={{color:"#ffb3a8",fontSize:13,marginTop:10}}>{bookingError}</p>
              )}

              <div className="bar">
                <button className="btn btn-g" onClick={()=>setStep(2)}>Back</button>
                <button
                  className="btn btn-o"
                  disabled={unavailableItems.length>0}
                  onClick={()=>{
                    invalidatePayment();
                    setStep(4);
                  }}
                >
                  Review booking →
                </button>
              </div>
            </div>

            <aside className="glass-dark side">
              <div className="eyebrow">Your summary</div>
              <p className="muted" style={{marginTop:10,fontSize:14}}>
                {r.name} · {date} · {slot} · {party} guests · {tables.join(", ")}
              </p>

              <div style={{marginTop:14}}>
                {selectedItems.length ? selectedItems.map(({food,q})=>(
                  <div key={food.id} className="sumrow">
                    <span>{q}× {food.name}</span>
                    <span>{fmt(food.price*q)}</span>
                  </div>
                )) : (
                  <p className="muted" style={{fontSize:14}}>
                    No dishes yet. You can skip pre-ordering.
                  </p>
                )}
              </div>

              <Totals {...T}/>
            </aside>
          </div>
        )}

        {step===4 && r && (
          <div className="split">
            <div className="glass" style={{padding:28}}>
              <h3 style={{fontSize:32}}>4 · Review your booking</h3>
              <div className="dish"><span className="muted">Restaurant</span><b>{r.name}</b></div>
              <div className="dish"><span className="muted">When</span><b>{date} · {slot}</b></div>
              <div className="dish"><span className="muted">Guests & tables</span><b>{party} guests · {tables.join(", ")}</b></div>
              <div className="dish" style={{borderBottom:0}}><span className="muted">Kitchen notes</span><b>{note||"None"}</b></div>

              <div className="muted" style={{fontSize:14,marginTop:16}}>
                Pre-ordered: {selectedItems.length
                  ? selectedItems.map(({food,q})=>`${q}× ${food.name}`).join(", ")
                  : "nothing"}
              </div>
            </div>

            <aside className="glass-dark side">
              <div className="eyebrow">Payment</div>

              <div style={{display:"flex",gap:8,marginTop:14}}>
                <input
                  className="input"
                  placeholder="Coupon code"
                  value={code}
                  onChange={e=>{
                    setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,20));
                    invalidatePayment();
                  }}
                />
                <button className="btn btn-d sm" onClick={applyCoupon}>Apply</button>
              </div>

              {cmsg && <p style={{fontSize:13,color:"#ccc",marginTop:8}}>{cmsg}</p>}

              <div className="chips" style={{marginTop:14}}>
                {["UPI","Card","Net Banking"].map(m=>(
                  <button
                    key={m}
                    className={"chip "+(method===m?"o":"")}
                    onClick={()=>{
                      setMethod(m);
                      invalidatePayment();
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <Totals {...T}/>

              <p className="muted" style={{fontSize:12,marginTop:14}}>
                Demo payment only: no money is collected. The required payment-verification step is simulated.
              </p>

              {bookingError && (
                <p style={{color:"#ffb3a8",fontSize:13,marginTop:10}}>{bookingError}</p>
              )}

              {!paymentVerified ? (
                <button
                  className="btn btn-o"
                  style={{width:"100%",justifyContent:"center",marginTop:20}}
                  onClick={verifyPayment}
                >
                  Verify advance payment · {fmt(T.payNow)}
                </button>
              ) : (
                <>
                  <p style={{color:"#9ee0ad",fontSize:13,marginTop:14}}>
                    ✓ Advance payment verified
                  </p>
                  <button
                    className="btn btn-o"
                    style={{width:"100%",justifyContent:"center",marginTop:10}}
                    onClick={confirm}
                  >
                    Confirm booking
                  </button>
                </>
              )}
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
