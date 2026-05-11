'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mic, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { authAPI } from '../../lib/api';
import styles from '../auth.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const { data } = await authAPI.login(form);
      localStorage.setItem('vap_token', data.token);
      localStorage.setItem('vap_user', JSON.stringify(data.user));
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please check your credentials.');
    } finally { setLoading(false); }
  };

  const demoLogin = async () => {
    setForm({ email: 'priya@example.com', password: 'password' });
    setLoading(true);
    try {
      const { data } = await authAPI.login({ email: 'priya@example.com', password: 'password' });
      localStorage.setItem('vap_token', data.token);
      localStorage.setItem('vap_user', JSON.stringify(data.user));
      router.push('/dashboard');
    } catch (err) { setError('Demo login failed.'); } finally { setLoading(false); }
  };

  return (
    <div className={styles.page}>
      <div className={styles.orb1} /><div className={styles.orb2} />
      <div className={styles.card}>
        <div className={styles.logoWrap}>
          <div className={styles.logoIcon}><Mic size={22} /></div>
          <h1 className={styles.logoText}>Voice Agent Pro</h1>
        </div>
        <h2 className={styles.title}>Welcome Back</h2>
        <p className={styles.subtitle}>Sign in to your voice assistant</p>

        <button id="demo-login" className={styles.demoBtn} onClick={demoLogin} type="button">
          ✨ Try Demo Account
        </button>

        {error && <div className={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className={styles.inputWrap}>
              <Mail size={16} className={styles.inputIcon} />
              <input id="login-email" className={`input ${styles.inputPadded}`} type="email" placeholder="you@example.com"
                value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className={styles.inputWrap}>
              <Lock size={16} className={styles.inputIcon} />
              <input id="login-password" className={`input ${styles.inputPadded} ${styles.inputPaddedRight}`}
                type={showPass ? 'text' : 'password'} placeholder="Your password"
                value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button id="login-submit" type="submit" className="btn-primary" style={{width:'100%',justifyContent:'center'}} disabled={loading}>
            {loading ? <span className="spinner" style={{width:'18px',height:'18px',borderWidth:'2px'}} /> : <><ArrowRight size={16} /> Sign In</>}
          </button>
        </form>
        <p className={styles.switchText}>Don&apos;t have an account? <Link href="/register">Sign up free</Link></p>
      </div>
    </div>
  );
}
