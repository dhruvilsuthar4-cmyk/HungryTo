
import {
  checkEmail,
  checkName,
  checkPhone,
  checkPassword
} from '../security/validation.js';

import {
  AUTH_MODE,
  DEMO_AUTH_ALLOWED,
  apiSignIn,
  apiSignUp
} from '../security/auth.js';

import React, { useState } from 'react';
import { AUTH_PHOTOS } from '../data/images.js';
import { Field } from '../components/Field.jsx';

export function Auth({ start, go, users, setUsers, onAuth }) {
  const [mode, setMode] = useState(start);

  const [f, setF] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: ''
  });

  const [err, setErr] = useState('');
  const [success, setSuccess] = useState('');
  const [role, setRole] = useState('customer');
  const [loading, setLoading] = useState(false);

  const set = key => e => {
    const raw = e.target.value;

    const value =
      key === 'phone'
        ? raw.replace(/\D/g, '').slice(0, 10)
        : key === 'name'
          ? raw.replace(/[^A-Za-z .'\-]/g, '').slice(0, 50)
          : raw;

    setF(prev => ({ ...prev, [key]: value }));
    setErr('');
    setSuccess('');
  };

  const runApi = async (request, isLogin) => {
    setLoading(true);

    try {
      const user = await request();
      onAuth(user);
    } catch (e) {
      setErr(
        isLogin && e.status === 401
          ? 'Email or password is incorrect.'
          : e.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const submit = async e => {
    e?.preventDefault();

    if (loading) return;

    setErr('');
    setSuccess('');

    const email = f.email.trim().toLowerCase();

    const emailErr = checkEmail(email);
    if (emailErr) return setErr(emailErr);

    if (mode === 'forgot') {
      setSuccess(
        'If this email belongs to an account, password reset instructions will be sent. (Demo UI only)'
      );
      return;
    }

    if (!f.password) {
      return setErr('Password is required.');
    }

    if (mode === 'register') {
      const nameErr = checkName(f.name);
      if (nameErr) return setErr(nameErr);

      const phoneErr = checkPhone(f.phone);
      if (phoneErr) return setErr(phoneErr);

      const pwErr = checkPassword(f.password);
      if (pwErr) return setErr(pwErr);

      if (f.password !== f.confirm) {
        return setErr('Passwords do not match.');
      }

      if (AUTH_MODE === 'api') {
        return runApi(
          () => apiSignUp({
            name: f.name.trim(),
            email,
            phone: f.phone,
            password: f.password
          }),
          false
        );
      }

      if (!DEMO_AUTH_ALLOWED) {
        return setErr('Sign-up is not available yet.');
      }

      if (users.some(u => u.email === email)) {
        return setErr('An account with this email already exists.');
      }

      const user = {
        name: f.name.trim(),
        email,
        phone: f.phone,
        password: f.password,
        role: 'customer'
      };

      setUsers([...users, user]);
      onAuth(user);
      return;
    }

    if (AUTH_MODE === 'api') {
      return runApi(
        () => apiSignIn({
          email,
          password: f.password
        }),
        true
      );
    }

    if (!DEMO_AUTH_ALLOWED) {
      return setErr('Sign-in is not available yet.');
    }

    const user = users.find(
      u => u.email === email && u.password === f.password
    );

    if (!user) {
      const demoAccounts = {
        'admin@hungryto.demo': {
          password: 'HungryToAdmin2026',
          name: 'HungryTo Admin',
          role: 'admin'
        }
      };

      const demo = demoAccounts[email];

      if (!demo || demo.password !== f.password) {
        return setErr('Email or password is incorrect.');
      }

      if (demo.role !== role) {
        return setErr('This account is not a ' + role + ' account.');
      }

      onAuth({
        name: demo.name,
        email,
        role: demo.role
      });

      return;
    }

    if (user.role !== role) {
      return setErr('This account is not a ' + role + ' account.');
    }

    onAuth(user);
  };

  const changeMode = nextMode => {
    setMode(nextMode);
    setErr('');
    setSuccess('');
  };

  return (
    <section className="sec">
      <div className="wrap">
        <div className="auth">

          {/* LEFT IMAGE SECTION */}
          <div
            className="auth-side glass-dark"
            style={{
              backgroundImage:
                'linear-gradient(90deg,rgba(11,11,11,.92),rgba(11,11,11,.55)),url(' +
                (AUTH_PHOTOS[mode] || AUTH_PHOTOS.login) +
                ')',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
<<<<<<< HEAD
          
=======
            <img
              className="logo-img"
              src="/hungryto-logo.png"
              alt="HungryTo logo"
              style={{ height: 56, width: 'auto' }}
            />
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d

            <h2
              style={{
                color: '#fff',
                fontSize: 46,
                marginTop: 32
              }}
            >
              {mode === 'login'
                ? 'Welcome back.'
                : mode === 'forgot'
                  ? 'Reset your password.'
                  : 'Join HungryTo.'}
            </h2>

            <p
              style={{
                color: '#b9b9b9',
                marginTop: 16,
                lineHeight: 1.7
              }}
            >
              Log in to book tables, pre-order your favourite dishes,
              and manage your reservations.
            </p>
          </div>

          {/* RIGHT AUTH FORM */}
          <div className="auth-form glass">

            {/* LOGIN / REGISTER */}
            <div className="chips" style={{ marginBottom: 28 }}>
              <button
                type="button"
                className={'chip ' + (mode === 'login' ? 'on' : '')}
                onClick={() => changeMode('login')}
              >
                Log in
              </button>

              <button
                type="button"
                className={'chip ' + (mode === 'register' ? 'on' : '')}
                onClick={() => changeMode('register')}
              >
                Create account
              </button>
            </div>

            {/* CUSTOMER / ADMIN ONLY */}
            {mode === 'login' && (
              <div className="chips" style={{ marginBottom: 20 }}>
                {[
                  ['customer', 'Customer'],
                  ['admin', 'Admin']
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={'chip ' + (role === key ? 'on' : '')}
                    onClick={() => setRole(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            {/* REGISTER MESSAGE */}
            {mode === 'register' && (
              <p className="muted" style={{ marginBottom: 16 }}>
                Restaurant registration is available through Partner with us.
              </p>
            )}

            <form onSubmit={submit}>

              {/* NAME */}
              {mode === 'register' && (
                <Field
                  label="Full name"
                  placeholder="e.g. Ravi Patel"
                  autoComplete="name"
                  maxLength={50}
                  value={f.name}
                  onChange={set('name')}
                />
              )}

              {/* EMAIL */}
              <Field
                label="Email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                maxLength={100}
                value={f.email}
                onChange={set('email')}
              />

              {/* PHONE */}
              {mode === 'register' && (
                <Field
                  label="Mobile number"
                  placeholder="10-digit mobile number"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  value={f.phone}
                  onChange={set('phone')}
                />
              )}

              {/* PASSWORD */}
              {mode !== 'forgot' && (
                <Field
                  label="Password"
                  type="password"
                  placeholder={
                    mode === 'login'
                      ? 'Enter your password'
                      : 'At least 8 characters, with letters and numbers'
                  }
                  autoComplete={
                    mode === 'login'
                      ? 'current-password'
                      : 'new-password'
                  }
                  maxLength={64}
                  value={f.password}
                  onChange={set('password')}
                />
              )}

              {/* CONFIRM PASSWORD */}
              {mode === 'register' && (
                <Field
                  label="Confirm password"
                  type="password"
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  maxLength={64}
                  value={f.confirm}
                  onChange={set('confirm')}
                />
              )}

              {/* FORGOT PASSWORD */}
              {mode === 'login' && (
                <div style={{ textAlign: 'right', marginBottom: 12 }}>
                  <button
                    type="button"
                    className="auth-btn"
                    onClick={() => changeMode('forgot')}
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {/* ERROR */}
              {err && (
                <p
                  style={{
                    color: '#c0392b',
                    fontSize: 14,
                    marginBottom: 10
                  }}
                >
                  {err}
                </p>
              )}

              {/* SUCCESS */}
              {success && (
                <p
                  style={{
                    color: '#237a43',
                    fontSize: 14,
                    marginBottom: 10
                  }}
                >
                  {success}
                </p>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="btn btn-o"
                disabled={loading}
                style={{
                  display: 'flex',
                  width: '100%',
                  minHeight: 48,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 12,
                  padding: '12px 20px',
                  position: 'relative',
                  zIndex: 2,
                  cursor: loading ? 'wait' : 'pointer'
                }}
              >
                {loading
                  ? 'Please wait...'
                  : mode === 'login'
                    ? 'Log in'
                    : mode === 'forgot'
                      ? 'Send reset instructions'
                      : 'Create account'}
              </button>

              {/* BACK TO LOGIN */}
              {mode === 'forgot' && (
                <button
                  type="button"
                  className="auth-btn"
                  style={{ marginTop: 12 }}
                  onClick={() => changeMode('login')}
                >
                  Back to login
                </button>
              )}

            </form>

            {/* ADMIN DEMO INFORMATION */}
            {mode === 'login' && role === 'admin' && (
              <p
                className="muted"
                style={{
                  fontSize: 13,
                  marginTop: 18,
                  textAlign: 'center'
                }}
              >
                Local demo admin: admin@hungryto.demo
              </p>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
