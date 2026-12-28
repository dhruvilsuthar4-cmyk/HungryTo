import React, { useState } from 'react';
<<<<<<< HEAD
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
=======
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
>>>>>>> 2142fdaedf82b537b5e998d0e1d225a08eafcd1a
