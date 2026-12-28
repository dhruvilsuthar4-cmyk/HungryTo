import React, { useState } from 'react';
import { RESTS } from '../data/restaurants.js';

// Customer profile and saved restaurants from the customer use-case diagram.
export function CustomerArea({ mode, user, setUser, favorites = [], setFavorites, go, notify }) {
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const saved = RESTS.filter(r => favorites.includes(r.id));
  if (!user) return <section className="sec"><div className="wrap"><div className="glass" style={{ padding: 32 }}><h2>Log in required</h2><p className="muted">Please log in to view your customer information.</p><button className="btn btn-o" onClick={() => go('login')}>Log in</button></div></div></section>;
  if (mode === 'favorites') return <section className="sec"><div className="wrap"><div className="eyebrow">Customer module</div><h2 style={{ fontSize: 48, margin: '8px 0 24px' }}>My favourites</h2>
    {saved.length ? <div className="grid3">{saved.map(r => <div className="glass" key={r.id} style={{ padding: 22 }}><div style={{ fontSize: 42 }}>{r.emoji}</div><h3 style={{ fontSize: 25, margin: '10px 0 4px' }}>{r.name}</h3><p className="muted">{r.cat} · {r.area}</p><div className="btns" style={{ marginTop: 18 }}><button className="btn btn-o sm" onClick={() => go('book', r.id)}>Book table</button><button className="btn btn-g sm" onClick={() => setFavorites(items => items.filter(id => id !== r.id))}>Remove</button></div></div>)}</div> : <div className="glass" style={{ padding: 30 }}><p className="muted">You have not saved any restaurants yet. Browse restaurants and add them to favourites.</p><button className="btn btn-o" onClick={() => go('restaurants')}>Browse restaurants</button></div>}
  </div></section>;
  return <section className="sec"><div className="wrap"><div className="eyebrow">Customer module</div><h2 style={{ fontSize: 48, margin: '8px 0 24px' }}>Manage my profile</h2><div className="glass" style={{ padding: 28, maxWidth: 620 }}>
    <form onSubmit={e => { e.preventDefault(); setUser(current => ({ ...current, name: name.trim(), phone })); notify('Profile updated in this browser session'); }} style={{ display: 'grid', gap: 16 }}>
      <label className="lbl">Full name<input className="input" value={name} onChange={e => setName(e.target.value.slice(0, 50))} maxLength={50} required /></label>
      <label className="lbl">Email<input className="input" value={user.email} readOnly /></label>
      <label className="lbl">Mobile number<input className="input" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} maxLength={10} inputMode="numeric" /></label>
      <button className="btn btn-o" type="submit">Save profile</button>
    </form>
    <p className="muted" style={{ fontSize: 13, marginTop: 16 }}>Password changes and permanent profile storage require a connected backend.</p>
  </div></div></section>;
}
