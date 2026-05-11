'use client';
import { useState, useEffect } from 'react';
import { Bell, Plus, Trash2, ToggleLeft, ToggleRight, X } from 'lucide-react';
import { remindersAPI } from '../../../lib/api';

const TYPES = ['medication','meeting','birthday','task','recurring','location','general','health'];
const PRIORITIES = ['high','medium','low'];
const FREQUENCIES = ['once','daily','weekdays','weekly','monthly'];

export default function RemindersPage() {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ title:'', description:'', time:'08:00', frequency:'daily', type:'general', priority:'medium', language:'EN' });

  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(() => setToast(null), 3000); };

  const load = async () => {
    try { const r = await remindersAPI.getAll(); setReminders(r.data.data); }
    catch { } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try { await remindersAPI.create(form); showToast('Reminder created!'); setShowModal(false); setForm({ title:'', description:'', time:'08:00', frequency:'daily', type:'general', priority:'medium', language:'EN' }); load(); }
    catch { showToast('Failed to create reminder', 'error'); }
  };

  const handleToggle = async (id) => {
    try { await remindersAPI.toggle(id); load(); } catch {}
  };

  const handleDelete = async (id) => {
    try { await remindersAPI.delete(id); showToast('Reminder deleted.'); load(); }
    catch { showToast('Failed to delete', 'error'); }
  };

  const priorityColor = (p) => p === 'high' ? 'var(--accent-red)' : p === 'medium' ? 'var(--accent-amber)' : 'var(--accent-green)';

  return (
    <div>
      {toast && <div className={`toast toast-${toast.type}`}>{toast.msg}</div>}

      <div className="page-header" style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div>
          <h1><Bell size={22} style={{display:'inline',marginRight:'8px',verticalAlign:'middle'}} />Reminders</h1>
          <p>Smart voice reminders for medication, meetings, and more</p>
        </div>
        <button className="btn-primary" id="add-reminder-btn" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Add Reminder
        </button>
      </div>

      {loading ? <div style={{textAlign:'center',padding:'60px'}}><div className="spinner" style={{margin:'0 auto'}} /></div> : (
        <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
          {reminders.length === 0 && (
            <div className="glass-card" style={{padding:'60px',textAlign:'center',color:'var(--text-muted)'}}>
              <Bell size={40} style={{margin:'0 auto 12px',opacity:0.3}} />
              <p>No reminders yet. Create your first one!</p>
            </div>
          )}
          {reminders.map(r => (
            <div key={r.id} className="glass-card" style={{padding:'18px 24px',display:'flex',alignItems:'center',gap:'16px'}}>
              <span className="priority-dot" style={{background:priorityColor(r.priority),boxShadow:`0 0 8px ${priorityColor(r.priority)}`,flexShrink:0}} />
              <div style={{flex:1}}>
                <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'4px'}}>
                  <span style={{fontSize:'15px',fontWeight:'600'}}>{r.title}</span>
                  <span className={`badge badge-${r.priority === 'high' ? 'red' : r.priority === 'medium' ? 'amber' : 'green'}`}>{r.priority}</span>
                  <span className="badge badge-purple">{r.type}</span>
                </div>
                {r.description && <div style={{fontSize:'13px',color:'var(--text-secondary)'}}>{r.description}</div>}
                <div style={{fontSize:'12px',color:'var(--text-muted)',marginTop:'4px'}}>⏰ {r.time} • {r.frequency} • {r.language}</div>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                <button onClick={() => handleToggle(r.id)} style={{background:'none',border:'none',cursor:'pointer',color: r.active ? 'var(--accent-green)' : 'var(--text-muted)'}} title={r.active ? 'Deactivate' : 'Activate'}>
                  {r.active ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                </button>
                <button onClick={() => handleDelete(r.id)} className="btn-ghost" style={{color:'var(--accent-red)',padding:'6px'}}>
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">New Reminder</h3>
              <button className="btn-ghost" onClick={() => setShowModal(false)} style={{padding:'4px'}}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate} style={{display:'flex',flexDirection:'column',gap:'16px'}}>
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input className="input" id="reminder-title" placeholder="e.g. Take blood pressure medicine" required
                  value={form.title} onChange={e => setForm({...form,title:e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <input className="input" id="reminder-desc" placeholder="Optional details"
                  value={form.description} onChange={e => setForm({...form,description:e.target.value})} />
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px'}}>
                <div className="form-group">
                  <label className="form-label">Time *</label>
                  <input className="input" id="reminder-time" type="time" required value={form.time} onChange={e => setForm({...form,time:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Frequency</label>
                  <select className="input" id="reminder-freq" value={form.frequency} onChange={e => setForm({...form,frequency:e.target.value})}>
                    {FREQUENCIES.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select className="input" id="reminder-type" value={form.type} onChange={e => setForm({...form,type:e.target.value})}>
                    {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="input" id="reminder-priority" value={form.priority} onChange={e => setForm({...form,priority:e.target.value})}>
                    {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div style={{display:'flex',gap:'12px',marginTop:'8px'}}>
                <button type="button" className="btn-secondary" style={{flex:1}} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" id="reminder-save" style={{flex:1}}>Save Reminder</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
