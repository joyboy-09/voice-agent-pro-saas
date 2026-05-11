'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mic, Mail, Lock, User, Globe, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { authAPI } from '../../lib/api';
import styles from '../auth.module.css';

const LANGUAGES = [
  { code: 'EN', label: 'English' }, { code: 'TE', label: 'Telugu (తెలుగు)' },
  { code: 'TA', label: 'Tamil (தமிழ்)' }, { code: 'HI', label: 'Hindi (हिंदी)' },
  { code: 'ML', label: 'Malayalam (മലയാളം)' }
];

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', primaryLanguage: 'EN' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const { data } = await authAPI.register(form);
      localStorage.setItem('vap_token', data.token);
      localStorage.setItem('vap_user', JSON.stringify(data.user));
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <div className={styles.page}>
      <div className={styles.orb1} /><div className={styles.orb2} />
      <div className={styles.card}>
        <div className={styles.logoWrap}>
          <div className={styles.logoIcon}><Mic size={22} /></div>
          <h1 className={styles.logoText}>Voice Agent Pro</h1>
        </div>
        <h2 className={styles.title}>Create Your Account</h2>
        <p className={styles.subtitle}>Start your multilingual voice assistant journey</p>

        {error && <div className={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div className={styles.inputWrap}>
              <User size={16} className={styles.inputIcon} />
              <input id="reg-name" className={`input ${styles.inputPadded}`} placeholder="Your name" value={form.name}
                onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className={styles.inputWrap}>
              <Mail size={16} className={styles.inputIcon} />
              <input id="reg-email" className={`input ${styles.inputPadded}`} type="email" placeholder="you@example.com" value={form.email}
                onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className={styles.inputWrap}>
              <Lock size={16} className={styles.inputIcon} />
              <input id="reg-password" className={`input ${styles.inputPadded} ${styles.inputPaddedRight}`} type={showPass ? 'text' : 'password'}
                placeholder="Min 6 characters" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required minLength={6} />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label"><Globe size={13} style={{display:'inline',marginRight:'4px'}} />Primary Language</label>
            <select id="reg-language" className="input" value={form.primaryLanguage}
              onChange={e => setForm({...form, primaryLanguage: e.target.value})}>
              {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
          </div>
          <button id="reg-submit" type="submit" className="btn-primary" style={{width:'100%',justifyContent:'center'}} disabled={loading}>
            {loading ? <span className="spinner" style={{width:'18px',height:'18px',borderWidth:'2px'}} /> : <><ArrowRight size={16} /> Create Account</>}
          </button>
        </form>
        <p className={styles.switchText}>Already have an account? <Link href="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
