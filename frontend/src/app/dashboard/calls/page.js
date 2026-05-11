'use client';
import { useState, useEffect } from 'react';
import { Phone, Plus, Trash2, X } from 'lucide-react';
import { callsAPI } from '../../../lib/api';

const FREQUENCIES = ['once','daily','weekly','bi-weekly','monthly'];

export default function CallsPage() {
  const [calls, setCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ contactName:'', contactNumber:'', scheduledTime:'10:00', scheduledDate:'', frequency:'once', notes:'', language:'EN' });

  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };

  const load = async () => {
    try { const r = await callsAPI.getAll(); setCalls(r.data.data); }
    catch {} finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try { await callsAPI.create({...form, scheduledDate: form.scheduledDate || new Date().toISOString().split('T')[0]}); showToast('Call scheduled!'); setShowModal(false); load(); }
    catch { showToast('Failed to schedule call','error'); }
  };

  const handleDelete = async (id) => { try { await callsAPI.delete(id); showToast('Call cancelled.'); load(); } catch {} };

  const statusColor = (s) => s === 'scheduled' ? 'var(--accent-green)' : s === 'completed' ? 'var(--text-muted)' : 'var(--accent-amber)';

  return (
    <div>
      {toast && <div className={`toast toast-${toast.type}`}>{toast.msg}</div>}
      <div className="page-header" style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div>
          <h1><Phone size={22} style={{display:'inline',marginRight:'8px',verticalAlign:'middle'}} />Scheduled Calls</h1>
          <p>Your personal call secretary — never miss a call</p>
        </div>
        <button className="btn-primary" id="add-call-btn" onClick={() => setShowModal(true)}><Plus size={16} /> Schedule Call</button>
      </div>

      {loading ? <div style={{textAlign:'center',padding:'60px'}}><div className="spinner" style={{margin:'0 auto'}} /></div> : (
        <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
          {calls.length === 0 && (
            <div className="glass-card" style={{padding:'60px',textAlign:'center',color:'var(--text-muted)'}}>
              <Phone size={40} style={{margin:'0 auto 12px',opacity:0.3}} />
              <p>No calls scheduled. Add your first one!</p>
            </div>
          )}
          {calls.map(call => (
            <div key={call.id} className="glass-card" style={{padding:'20px 24px',display:'flex',alignItems:'center',gap:'16px'}}>
              <div style={{width:'44px',height:'44px',background:'rgba(139,92,246,0.15)',border:'1px solid rgba(139,92,246,0.3)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <Phone size={18} color="var(--accent-secondary)" />
              </div>
              <div style={{flex:1}}>
                <div style={{display:'flex',alignItems:'center',gap:'10px',flexWrap:'wrap',marginBottom:'4px'}}>
                  <span style={{fontSize:'16px',fontWeight:'700'}}>{call.contactName}</span>
                  <span style={{fontSize:'12px',padding:'3px 10px',borderRadius:'10px',background:`${statusColor(call.status)}22`,color:statusColor(call.status),fontWeight:'600'}}>{call.status}</span>
                  <span className="badge badge-purple">{call.frequency}</span>
                </div>
                {call.contactNumber && <div style={{fontSize:'13px',color:'var(--text-secondary)'}}>{call.contactNumber}</div>}
                <div style={{fontSize:'12px',color:'var(--text-muted)',marginTop:'4px'}}>📅 {call.scheduledDate} &nbsp; ⏰ {call.scheduledTime}</div>
                {call.notes && <div style={{fontSize:'12px',color:'var(--text-muted)',marginTop:'3px',fontStyle:'italic'}}>{call.notes}</div>}
              </div>
              <button onClick={() => handleDelete(call.id)} className="btn-ghost" style={{color:'var(--accent-red)',padding:'8px'}}><Trash2 size={15} /></button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">Schedule a Call</h3>
              <button className="btn-ghost" onClick={() => setShowModal(false)} style={{padding:'4px'}}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate} style={{display:'flex',flexDirection:'column',gap:'16px'}}>
              <div className="form-group">
                <label className="form-label">Contact Name *</label>
                <input className="input" id="call-name" placeholder="e.g. Mom, Dr. Ravi" required value={form.contactName} onChange={e=>setForm({...form,contactName:e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input className="input" id="call-number" placeholder="+91-9876543210" value={form.contactNumber} onChange={e=>setForm({...form,contactNumber:e.target.value})} />
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px'}}>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input className="input" id="call-date" type="date" value={form.scheduledDate} onChange={e=>setForm({...form,scheduledDate:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Time *</label>
                  <input className="input" id="call-time" type="time" required value={form.scheduledTime} onChange={e=>setForm({...form,scheduledTime:e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Frequency</label>
                <select className="input" id="call-freq" value={form.frequency} onChange={e=>setForm({...form,frequency:e.target.value})}>
                  {FREQUENCIES.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Notes</label>
                <input className="input" id="call-notes" placeholder="Optional agenda or notes" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} />
              </div>
              <div style={{display:'flex',gap:'12px'}}>
                <button type="button" className="btn-secondary" style={{flex:1}} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" id="call-save" style={{flex:1}}>Schedule</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
