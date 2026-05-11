'use client';
import { useState, useEffect } from 'react';
import { Settings, Save, Globe, Volume2, Moon, Bell } from 'lucide-react';
import { settingsAPI } from '../../../lib/api';

const LANGUAGES = [
  { code: 'EN', label: 'English' }, { code: 'TE', label: 'Telugu (తెలుగు)' },
  { code: 'TA', label: 'Tamil (தமிழ்)' }, { code: 'HI', label: 'Hindi (हिंदी)' },
  { code: 'ML', label: 'Malayalam (മലയാളം)' }
];
const SPEEDS = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
const PITCHES = ['Low', 'Medium', 'High'];
const THEMES = ['dark', 'light', 'auto'];
const NOTIF_STYLES = ['Voice only', 'Voice + Visual', 'Silent mode'];

export default function SettingsPage() {
  const [settings, setSettings] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };

  useEffect(() => {
    Promise.all([settingsAPI.get(), settingsAPI.plans()]).then(([s, p]) => {
      setSettings(s.data.settings); setPlans(p.data.data);
    }).catch(()=>{}).finally(()=>setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await settingsAPI.update(settings);
      localStorage.setItem('vap_user', JSON.stringify(settings));
      showToast('Settings saved!');
    } catch { showToast('Failed to save settings','error'); } finally { setSaving(false); }
  };

  const upd = (key, val) => setSettings(s => ({...s, [key]: val}));

  if (loading) return <div style={{textAlign:'center',padding:'80px'}}><div className="spinner" style={{margin:'0 auto'}} /></div>;

  return (
    <div>
      {toast && <div className={`toast toast-${toast.type}`}>{toast.msg}</div>}
      <div className="page-header" style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div>
          <h1><Settings size={22} style={{display:'inline',marginRight:'8px',verticalAlign:'middle'}} />Settings</h1>
          <p>Personalize your voice assistant experience</p>
        </div>
        <button className="btn-primary" id="save-settings-btn" onClick={handleSave} disabled={saving}>
          {saving ? <span className="spinner" style={{width:'16px',height:'16px',borderWidth:'2px'}} /> : <><Save size={15}/> Save Changes</>}
        </button>
      </div>

      <div style={{display:'flex',flexDirection:'column',gap:'24px',maxWidth:'720px'}}>

        {/* Profile */}
        <div className="glass-card" style={{padding:'28px'}}>
          <h2 style={{fontSize:'16px',fontWeight:'700',marginBottom:'20px',display:'flex',alignItems:'center',gap:'8px'}}><Globe size={17} color="var(--accent-primary)" /> Profile & Language</h2>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'16px'}}>
            <div className="form-group">
              <label className="form-label">Display Name</label>
              <input className="input" id="set-name" value={settings?.name||''} onChange={e=>upd('name',e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="input" value={settings?.email||''} disabled style={{opacity:0.5}} />
            </div>
            <div className="form-group">
              <label className="form-label">Primary Language</label>
              <select className="input" id="set-lang-primary" value={settings?.primaryLanguage||'EN'} onChange={e=>upd('primaryLanguage',e.target.value)}>
                {LANGUAGES.map(l=><option key={l.code} value={l.code}>{l.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Secondary Language</label>
              <select className="input" id="set-lang-secondary" value={settings?.secondaryLanguage||''} onChange={e=>upd('secondaryLanguage',e.target.value)}>
                <option value="">None</option>
                {LANGUAGES.map(l=><option key={l.code} value={l.code}>{l.label}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Voice */}
        <div className="glass-card" style={{padding:'28px'}}>
          <h2 style={{fontSize:'16px',fontWeight:'700',marginBottom:'20px',display:'flex',alignItems:'center',gap:'8px'}}><Volume2 size={17} color="var(--accent-secondary)" /> Voice Settings</h2>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'16px'}}>
            <div className="form-group">
              <label className="form-label">Voice Speed</label>
              <select className="input" id="set-voice-speed" value={settings?.voiceSpeed||1.0} onChange={e=>upd('voiceSpeed',parseFloat(e.target.value))}>
                {SPEEDS.map(s=><option key={s} value={s}>{s}x</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Voice Pitch</label>
              <select className="input" id="set-voice-pitch" value={settings?.voicePitch||'Medium'} onChange={e=>upd('voicePitch',e.target.value)}>
                {PITCHES.map(p=><option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Wake Word</label>
              <input className="input" id="set-wake-word" placeholder="Hey Agent" value={settings?.wakeWord||''} onChange={e=>upd('wakeWord',e.target.value)} />
            </div>
          </div>
          <div style={{marginTop:'16px'}}>
            <label className="form-label">Briefing Time</label>
            <input className="input" id="set-briefing-time" type="time" value={settings?.briefingTime||'06:00'} onChange={e=>upd('briefingTime',e.target.value)} style={{maxWidth:'150px',marginTop:'6px'}} />
          </div>
        </div>

        {/* Appearance */}
        <div className="glass-card" style={{padding:'28px'}}>
          <h2 style={{fontSize:'16px',fontWeight:'700',marginBottom:'20px',display:'flex',alignItems:'center',gap:'8px'}}><Moon size={17} color="var(--accent-cyan)" /> Appearance & Notifications</h2>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'16px'}}>
            <div className="form-group">
              <label className="form-label">Theme</label>
              <select className="input" id="set-theme" value={settings?.theme||'dark'} onChange={e=>upd('theme',e.target.value)}>
                {THEMES.map(t=><option key={t} value={t} style={{textTransform:'capitalize'}}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Notification Style</label>
              <select className="input" id="set-notif" value={settings?.notificationStyle||'Voice + Visual'} onChange={e=>upd('notificationStyle',e.target.value)}>
                {NOTIF_STYLES.map(n=><option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Subscription */}
        <div className="glass-card" style={{padding:'28px'}}>
          <h2 style={{fontSize:'16px',fontWeight:'700',marginBottom:'20px',display:'flex',alignItems:'center',gap:'8px'}}><Bell size={17} color="var(--accent-amber)" /> Subscription Plans</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'16px'}}>
            {plans.map(plan => (
              <div key={plan.id} style={{padding:'20px',borderRadius:'var(--radius-md)',border:`1px solid ${settings?.plan===plan.name.toLowerCase()?'var(--accent-primary)':'var(--border)'}`,background:settings?.plan===plan.name.toLowerCase()?'rgba(99,102,241,0.08)':'transparent',position:'relative'}}>
                {plan.popular && <div style={{position:'absolute',top:'10px',right:'10px',fontSize:'10px',padding:'2px 8px',background:'var(--gradient-primary)',borderRadius:'10px',fontWeight:'700'}}>Popular</div>}
                <div style={{fontSize:'16px',fontWeight:'700',fontFamily:'Space Grotesk'}}>{plan.name}</div>
                <div style={{fontSize:'22px',fontWeight:'900',color:'var(--accent-primary)',margin:'6px 0'}}>{plan.price === 0 ? 'Free' : `₹${plan.price}`}<span style={{fontSize:'12px',color:'var(--text-muted)',fontWeight:'400'}}>{plan.price > 0 ? '/mo' : ''}</span></div>
                <ul style={{listStyle:'none',fontSize:'12px',color:'var(--text-secondary)',display:'flex',flexDirection:'column',gap:'4px'}}>
                  {plan.features.map(f=><li key={f} style={{display:'flex',gap:'6px',alignItems:'flex-start'}}>✓ {f}</li>)}
                </ul>
                {settings?.plan !== plan.name.toLowerCase() && (
                  <button className="btn-primary" id={`upgrade-${plan.name.toLowerCase()}`} style={{width:'100%',marginTop:'14px',padding:'8px',fontSize:'12px'}}>Upgrade</button>
                )}
                {settings?.plan === plan.name.toLowerCase() && (
                  <div style={{textAlign:'center',marginTop:'14px',fontSize:'12px',color:'var(--accent-green)',fontWeight:'600'}}>✓ Current Plan</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
