'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Mic, Star, Zap, Shield, Globe, ChevronRight, Play, Check, Menu, X, Bell, Phone, FileText, Calendar, CheckSquare, Volume2 } from 'lucide-react';
import styles from './landing.module.css';

const LANGUAGES = [
  { code: 'EN', name: 'English', native: 'English', wake: 'Hey Agent' },
  { code: 'TE', name: 'Telugu', native: 'తెలుగు', wake: 'అరె ఏజంట్' },
  { code: 'TA', name: 'Tamil', native: 'தமிழ்', wake: 'வணக்கம் ஏஜென்ட்' },
  { code: 'HI', name: 'Hindi', native: 'हिंदी', wake: 'नमस्ते एजेंट' },
  { code: 'ML', name: 'Malayalam', native: 'മലയാളം', wake: 'ഹലോ ഏജന്റ്' },
];

const FEATURES = [
  { icon: Bell, title: 'Smart Reminders', desc: 'Medication, meetings, birthdays — never miss anything', color: '#6366f1' },
  { icon: Phone, title: 'Call Manager', desc: 'Schedule and auto-dial calls in your language', color: '#8b5cf6' },
  { icon: FileText, title: 'File Access', desc: 'Voice-activated document reading & notes', color: '#06b6d4' },
  { icon: Calendar, title: 'Calendar Sync', desc: 'Google Calendar & Outlook integration', color: '#ec4899' },
  { icon: CheckSquare, title: 'Task Manager', desc: 'Pomodoro, goals, priorities — all by voice', color: '#10b981' },
  { icon: Volume2, title: 'Sweet AI Voice', desc: 'Natural female TTS in all 5 languages', color: '#f59e0b' },
];

const PLANS = [
  { name: 'Basic', price: 'Free', features: ['3 Languages', '5 Reminders/day', '10 Tasks', 'Basic voice commands'], cta: 'Get Started Free' },
  { name: 'Pro', price: '₹299', sub: '/month', features: ['All 5 Languages', 'Unlimited reminders', 'File access', 'Calendar sync', 'Priority support'], cta: 'Start Pro Trial', popular: true },
  { name: 'Business', price: '₹799', sub: '/month', features: ['Everything in Pro', 'Team collaboration', 'API access', 'Analytics dashboard', 'Dedicated support'], cta: 'Contact Sales' },
];

export default function LandingPage() {
  const [langIdx, setLangIdx] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setLangIdx(i => (i + 1) % LANGUAGES.length), 2500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setIsListening(v => !v), 3000);
    return () => clearInterval(t);
  }, []);

  const lang = LANGUAGES[langIdx];

  return (
    <div className={styles.page}>
      {/* Orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />

      {/* Navbar */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}><Mic size={18} /></div>
            <span>Voice Agent Pro</span>
          </div>
          <div className={styles.navLinks}>
            <a href="#features">Features</a>
            <a href="#languages">Languages</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
          </div>
          <div className={styles.navActions}>
            <Link href="/login" className="btn-secondary" style={{padding:'9px 18px',fontSize:'13px'}}>Login</Link>
            <Link href="/register" className="btn-primary" style={{padding:'9px 18px',fontSize:'13px'}}>Get Started</Link>
          </div>
          <button className={styles.menuBtn} onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {mobileMenu && (
          <div className={styles.mobileMenu}>
            <a href="#features" onClick={() => setMobileMenu(false)}>Features</a>
            <a href="#languages" onClick={() => setMobileMenu(false)}>Languages</a>
            <a href="#pricing" onClick={() => setMobileMenu(false)}>Pricing</a>
            <Link href="/login" onClick={() => setMobileMenu(false)}>Login</Link>
            <Link href="/register" onClick={() => setMobileMenu(false)} className="btn-primary">Get Started</Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>
          <Star size={12} /> AI-Powered • 5 Languages • Sweet Female Voice
        </div>
        <h1 className={styles.heroTitle}>
          Your Intelligent<br />
          <span className="gradient-text">Multilingual Voice</span><br />
          Assistant
        </h1>
        <p className={styles.heroDesc}>
          Voice Agent Pro understands and speaks English, Telugu, Tamil, Hindi & Malayalam.
          Manage your life hands-free with human-like AI intelligence.
        </p>

        {/* Animated voice orb */}
        <div className={styles.voiceOrb}>
          <div className={`${styles.voiceOrbRing} ${isListening ? styles.listening : ''}`} />
          <div className={styles.voiceOrbInner}>
            <Mic size={32} color="white" />
          </div>
          <div className={styles.wakeWord}>
            <span style={{color:'var(--text-muted)',fontSize:'12px'}}>Say:</span>
            <span className={styles.wakeWordText}>&ldquo;{lang.wake}&rdquo;</span>
            <span className={styles.langBadge}>{lang.native}</span>
          </div>
        </div>

        {/* Voice wave */}
        {isListening && (
          <div className="voice-wave" style={{justifyContent:'center',margin:'0 auto'}}>
            <span style={{height:'10px'}} /><span style={{height:'20px'}} /><span style={{height:'30px'}} />
            <span style={{height:'20px'}} /><span style={{height:'10px'}} />
          </div>
        )}

        <div className={styles.heroActions}>
          <Link href="/register" className="btn-primary" id="hero-get-started">
            <Zap size={16} /> Start Free Today
          </Link>
          <Link href="/login" className="btn-secondary" id="hero-demo">
            <Play size={16} /> View Demo
          </Link>
        </div>

        <div className={styles.heroStats}>
          {[['5', 'Languages'], ['95%+', 'Accuracy'], ['12+', 'Features'], ['₹0', 'To Start']].map(([n, l]) => (
            <div key={l} className={styles.heroStat}>
              <span className={styles.heroStatNum}>{n}</span>
              <span className={styles.heroStatLabel}>{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}><Zap size={12} /> Features</span>
          <h2 className={styles.sectionTitle}>Everything You Need, <span className="gradient-text">By Voice</span></h2>
          <p className={styles.sectionDesc}>12 powerful features that manage your entire day hands-free</p>
        </div>
        <div className={styles.featuresGrid}>
          {FEATURES.map((f) => (
            <div key={f.title} className={`${styles.featureCard} glass-card`}>
              <div className={styles.featureIcon} style={{background:`${f.color}22`, border:`1px solid ${f.color}44`}}>
                <f.icon size={22} color={f.color} />
              </div>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
              <div className={styles.featureArrow}><ChevronRight size={16} color={f.color} /></div>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section id="languages" className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}><Globe size={12} /> Multilingual</span>
          <h2 className={styles.sectionTitle}>Speak Your <span className="gradient-text">Own Language</span></h2>
          <p className={styles.sectionDesc}>Full AI intelligence in all 5 languages with native-accent voices</p>
        </div>
        <div className={styles.langGrid}>
          {LANGUAGES.map((l, i) => (
            <div key={l.code} className={`${styles.langCard} glass-card ${i === langIdx ? styles.langCardActive : ''}`}
              onClick={() => setLangIdx(i)}>
              <div className={styles.langNative}>{l.native}</div>
              <div className={styles.langName}>{l.name}</div>
              <div className={styles.langWake}>&ldquo;{l.wake}&rdquo;</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Pricing</span>
          <h2 className={styles.sectionTitle}>Simple, <span className="gradient-text">Transparent Pricing</span></h2>
        </div>
        <div className={styles.pricingGrid}>
          {PLANS.map((p) => (
            <div key={p.name} className={`${styles.planCard} glass-card ${p.popular ? styles.planPopular : ''}`}>
              {p.popular && <div className={styles.popularBadge}><Star size={11} /> Most Popular</div>}
              <div className={styles.planName}>{p.name}</div>
              <div className={styles.planPrice}>
                {p.price}<span className={styles.planSub}>{p.sub}</span>
              </div>
              <ul className={styles.planFeatures}>
                {p.features.map(f => (
                  <li key={f}><Check size={14} color="var(--accent-green)" /> {f}</li>
                ))}
              </ul>
              <Link href="/register" className={p.popular ? 'btn-primary' : 'btn-secondary'} style={{width:'100%',marginTop:'auto'}} id={`plan-${p.name.toLowerCase()}`}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Security */}
      <section id="about" className={styles.section}>
        <div className={`${styles.securityCard} glass-card`}>
          <Shield size={40} color="var(--accent-primary)" />
          <h2 style={{fontSize:'24px',fontWeight:'700',fontFamily:'Space Grotesk'}}>Your Privacy is Sacred</h2>
          <p style={{color:'var(--text-secondary)',maxWidth:'500px',textAlign:'center'}}>
            AES-256 encryption, on-device processing, zero ads, zero tracking.
            Your conversations never leave your device without permission.
          </p>
          <div className={styles.securityBadges}>
            {['AES-256 Encrypted', 'On-Device Processing', 'No Ads Ever', 'GDPR Compliant'].map(b => (
              <span key={b} className="badge badge-purple">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerLogo}>
          <div className={styles.logoIcon}><Mic size={16} /></div>
          <span>Voice Agent Pro</span>
        </div>
        <p style={{color:'var(--text-muted)',fontSize:'13px'}}>
          English • తెలుగు • தமிழ் • हिंदी • മലയാളം
        </p>
        <p style={{color:'var(--text-muted)',fontSize:'12px'}}>
          support@voiceagentpro.in | www.voiceagentpro.in
        </p>
        <p style={{color:'var(--text-muted)',fontSize:'12px',marginTop:'8px'}}>
          © 2024 Voice Agent Pro. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
