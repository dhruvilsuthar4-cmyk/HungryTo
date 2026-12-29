import React, { useState } from 'react';
import { FOOD, RESTS } from '../data/restaurants.js';

const initialRestaurants = () => RESTS.map((r) => ({ ...r, category: r.cat, status: 'Approved' }));

export function Partner({ go, notify, onAuth, users = [], setUsers }) {
  const [form, setForm] = useState({
    owner: '', name: '', email: '', phone: '', password: '',
    category: 'Gujarati Thali', area: '', address: '', blurb: '',
    images: '', menu: ''
  });
  const [error, setError] = useState('');
  const [uploadedPhotos, setUploadedPhotos] = useState([]);

  const handlePhotoUpload = async (event) => {
    const files = Array.from(event.target.files || []).slice(0, 3);
    try {
      const compressed = await Promise.all(files.map((file) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('A photo could not be read.'));
        reader.onload = () => {
          const image = new Image();
          image.onerror = () => reject(new Error('Please choose valid image files.'));
          image.onload = () => {
            const scale = Math.min(1, 1000 / Math.max(image.width, image.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(image.width * scale));
            canvas.height = Math.max(1, Math.round(image.height * scale));
            canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.68));
          };
          image.src = reader.result;
        };
        reader.readAsDataURL(file);
      })));
      setUploadedPhotos(compressed);
      setError('');
    } catch (uploadError) {
      setError(uploadError.message || 'Unable to process the selected photos.');
    }
  };

  const update = (key) => (event) => {
    setForm((old) => ({ ...old, [key]: event.target.value }));
    setError('');
  };

  const submit = (event) => {
    event.preventDefault();
    const email = form.email.trim().toLowerCase();
    if (!form.owner.trim() || !form.name.trim() || !email || !form.phone.trim() ||
        !form.password || !form.area.trim() || !form.address.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (!/^\d{10}$/.test(form.phone.trim())) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }
    if (users.some((u) => u.email?.toLowerCase() === email)) {
      setError('An account with this email already exists. Please log in.');
      return;
    }

    const id = Date.now();
    const imageLinks = form.images.split(/\n|,/).map((x) => x.trim()).filter(Boolean);
    const images = [...uploadedPhotos, ...imageLinks].slice(0, 6);
    const menu = form.menu.split('\n').map((line, index) => {
      const [name, price, category = 'Main course'] = line.split('|').map((x) => x.trim());
      return name && Number(price) > 0
        ? { id: `${id}-${index}`, name, price: Number(price), cat: category, veg: true }
        : null;
    }).filter(Boolean);

    let saved = [];
    try {
      const raw = localStorage.getItem('hungryto:dashboard:restaurants');
      saved = raw ? JSON.parse(raw) : initialRestaurants();
    } catch {
      saved = initialRestaurants();
    }

    const restaurant = {
      id, name: form.name.trim(), cat: form.category, category: form.category,
      area: form.area.trim(), address: form.address.trim(),
      rating: 0, din: 90, emoji: '🍽️', blurb: form.blurb.trim(),
      status: 'Pending', ownerEmail: email, ownerName: form.owner.trim(),
      phone: form.phone.trim(), gallery: images, menu
    };
    localStorage.setItem(
      'hungryto:dashboard:restaurants',
      JSON.stringify([...saved.filter((r) => r.ownerEmail !== email), restaurant])
    );
    let savedMenu = [];
    try {
      const rawMenu = localStorage.getItem('hungryto:dashboard:menu-items');
      savedMenu = rawMenu ? JSON.parse(rawMenu) : FOOD.map((item) => ({ ...item, active: true }));
    } catch {
      savedMenu = FOOD.map((item) => ({ ...item, active: true }));
    }
    localStorage.setItem(
      'hungryto:dashboard:menu-items',
      JSON.stringify([...savedMenu, ...menu.map((item) => ({ ...item, rid: id, active: true }))])
    );

    const account = {
      name: form.owner.trim(), email, phone: form.phone.trim(),
      password: form.password, role: 'restaurant', restaurantId: id
    };
    setUsers?.((old) => [...old, account]);
    onAuth?.(account);
    notify?.('Restaurant application submitted. Waiting for admin approval.');
  };

  return (
    <section className="sec">
      <div className="wrap" style={{ maxWidth: 900 }}>
        <div className="eyebrow">HungryTo restaurant partner</div>
        <h1 style={{ fontSize: 'clamp(36px, 6vw, 58px)', margin: '10px 0 12px' }}>
          Register your restaurant.
        </h1>
        <p className="muted" style={{ lineHeight: 1.7, maxWidth: 700 }}>
          Submit your restaurant details, photos and menu. Your restaurant will stay
          hidden from customers until the HungryTo admin approves the application.
        </p>

        <form className="glass" onSubmit={submit} style={{ padding: 26, marginTop: 28, display: 'grid', gap: 16 }}>
          <h3 style={{ margin: 0 }}>Owner details</h3>
          <div className="grid2">
            <label>Owner name *<input className="input" value={form.owner} onChange={update('owner')} required /></label>
            <label>Restaurant name *<input className="input" value={form.name} onChange={update('name')} required /></label>
            <label>Email *<input className="input" type="email" value={form.email} onChange={update('email')} required /></label>
            <label>Mobile number *<input className="input" type="tel" maxLength={10} value={form.phone} onChange={update('phone')} required /></label>
            <label>Password *<input className="input" type="password" minLength={8} value={form.password} onChange={update('password')} required /></label>
            <label>Restaurant category *
              <select className="input" value={form.category} onChange={update('category')}>
                {['Gujarati Thali','Punjabi','Hyderabadi','Himachali Tandoor & Kebab','Maharashtrian Chaat','South Indian','Other'].map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label>Area / locality *<input className="input" value={form.area} onChange={update('area')} required /></label>
            <label>Full address *<input className="input" value={form.address} onChange={update('address')} required /></label>
          </div>

          <label>About restaurant<textarea className="input" rows={3} value={form.blurb} onChange={update('blurb')} placeholder="Describe your restaurant and speciality..." /></label>
          <label>Upload restaurant photos
            <input className="input" type="file" accept="image/*" multiple onChange={handlePhotoUpload} />
          </label>
          {uploadedPhotos.length > 0 && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {uploadedPhotos.map((photo, index) => (
                <img key={index} src={photo} alt={`Restaurant preview ${index + 1}`} style={{ width: 92, height: 72, objectFit: 'cover', borderRadius: 9 }} />
              ))}
            </div>
          )}
          <label>Or add photo URLs<textarea className="input" rows={2} value={form.images} onChange={update('images')} placeholder="Paste image URLs, one per line" /></label>
          <p className="muted" style={{ fontSize: 12, marginTop: -10 }}>Up to 3 uploaded photos are resized for this browser demo. Persistent cloud storage will need the backend.</p>
          <label>Menu items<textarea className="input" rows={5} value={form.menu} onChange={update('menu')} placeholder={'One item per line: Dish name | Price | Category\nPaneer Tikka | 240 | Starter'} /></label>
          <p className="muted" style={{ fontSize: 12, marginTop: -10 }}>Format: Dish name | Price | Category. Example: Paneer Tikka | 240 | Starter</p>

          {error && <p role="alert" style={{ color: '#c0392b', margin: 0 }}>{error}</p>}
          <button className="btn btn-o" type="submit" style={{ justifyContent: 'center' }}>Submit for admin approval →</button>
          <p className="muted" style={{ fontSize: 12, margin: 0 }}>
            Demo note: this application is saved in this browser only. Connect the backend before using real customer accounts or passwords.
          </p>
        </form>
        <p style={{ marginTop: 20 }}>
          Already registered? <button className="btn btn-g" type="button" onClick={() => go('login')}>Restaurant login</button>
        </p>
      </div>
    </section>
  );
}
