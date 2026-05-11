'use client';
import { useState, useEffect } from 'react';
import { Calendar, Plus, Trash2, X } from 'lucide-react';
import { calendarAPI } from '../../../lib/api';

const EVENT_TYPES = ['meeting','appointment','event','task','reminder'];

export default function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [form, setForm] = useState({ title:'', description:'', startTime:'09:00', endTime:'10:00', date:'', type:'meeting', recurring:false, language:'EN' });

  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };

  const load = async () => {
    try { const r = await calendarAPI.getAll(); setEvents(r.data.data); }
    catch {} finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try { await calendarAPI.create({ ...form, date: form.date || selectedDate }); showToast('Event created!'); setShowModal(false); load(); }
    catch { showToast('Failed to create event','error'); }
  };

  const handleDelete = async (id) => { try { await calendarAPI.delete(id); showToast('Event deleted.'); load(); } catch {} };

  const typeColors = { meeting:'var(--accent-primary)',appointment:'var(--accent-pink)',event:'var(--accent-secondary)',task:'var(--accent-amber)',reminder:'var(--accent-green)' };

  const todayEvents = events.filter(e => e.date === selectedDate || e.recurring);
  const upcomingEvents = events.filter(e => e.date > selectedDate).sort((a,b) => a.date.localeCompare(b.date));

  return (
    <div>
      {toast && <div className={`toast toast-${toast.type}`}>{toast.msg}</div>}
      <div className="page-header" style={{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:'12px'}}>
        <div>
          <h1><Calendar size={22} style={{display:'inline',marginRight:'8px',verticalAlign:'middle'}} />Calendar</h1>
          <p>Smart calendar management with AI scheduling</p>
        </div>
        <button className="btn-primary" id="add-event-btn" onClick={() => setShowModal(true)}><Plus size={16} /> Add Event</button>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'auto 1fr',gap:'24px',alignItems:'start',flexWrap:'wrap'}}>
        {/* Date picker */}
        <div className="glass-card" style={{padding:'20px'}}>
          <input type="date" className="input" id="cal-date-picker" value={selectedDate} onChange={e=>setSelectedDate(e.target.value)} style={{minWidth:'180px'}} />
          <div style={{marginTop:'16px',fontSize:'13px',color:'var(--text-muted)'}}>{todayEvents.length} event(s) on this date</div>
        </div>

        {/* Events */}
        <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
          <h3 style={{fontSize:'15px',fontWeight:'700',color:'var(--text-secondary)'}}>
            Events on {new Date(selectedDate+'T00:00:00').toLocaleDateString('en-IN',{weekday:'long',month:'long',day:'numeric'})}
          </h3>
          {loading ? <div><div className="spinner" /></div> : todayEvents.length === 0 ? (
            <div className="glass-card" style={{padding:'40px',textAlign:'center',color:'var(--text-muted)'}}>
              <Calendar size={32} style={{margin:'0 auto 10px',opacity:0.3}} />
              <p>No events on this date</p>
            </div>
          ) : todayEvents.map(evt => (
            <div key={evt.id} className="glass-card" style={{padding:'16px 20px',display:'flex',alignItems:'center',gap:'14px'}}>
              <div style={{width:'4px',height:'48px',borderRadius:'2px',background:typeColors[evt.type]||'var(--accent-primary)',flexShrink:0}} />
              <div style={{flex:1}}>
                <div style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px'}}>
                  <span style={{fontSize:'15px',fontWeight:'600'}}>{evt.title}</span>
                  <span style={{fontSize:'11px',padding:'2px 8px',borderRadius:'10px',background:`${typeColors[evt.type]||'var(--accent-primary)'}22`,color:typeColors[evt.type]||'var(--accent-primary)',fontWeight:'600'}}>{evt.type}</span>
                  {evt.recurring && <span className="badge badge-cyan">recurring</span>}
                </div>
                {evt.description && <div style={{fontSize:'12px',color:'var(--text-muted)'}}>{evt.description}</div>}
                <div style={{fontSize:'12px',color:'var(--text-muted)',marginTop:'3px'}}>⏰ {evt.startTime}{evt.endTime ? ` – ${evt.endTime}` : ''}</div>
              </div>
              <button onClick={()=>handleDelete(evt.id)} className="btn-ghost" style={{color:'var(--accent-red)',padding:'6px'}}><Trash2 size={14} /></button>
            </div>
          ))}

          {upcomingEvents.length > 0 && (
            <>
              <h3 style={{fontSize:'15px',fontWeight:'700',color:'var(--text-secondary)',marginTop:'8px'}}>Upcoming Events</h3>
              {upcomingEvents.slice(0,5).map(evt => (
                <div key={evt.id} className="glass-card" style={{padding:'14px 20px',display:'flex',alignItems:'center',gap:'14px',opacity:0.75}}>
                  <div style={{width:'4px',height:'40px',borderRadius:'2px',background:typeColors[evt.type]||'var(--accent-primary)',flexShrink:0}} />
                  <div style={{flex:1}}>
                    <div style={{fontSize:'14px',fontWeight:'600'}}>{evt.title}</div>
                    <div style={{fontSize:'12px',color:'var(--text-muted)'}}>{evt.date} · {evt.startTime}</div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">New Event</h3>
              <button className="btn-ghost" onClick={() => setShowModal(false)} style={{padding:'4px'}}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate} style={{display:'flex',flexDirection:'column',gap:'16px'}}>
              <div className="form-group">
                <label className="form-label">Event Title *</label>
                <input className="input" id="event-title" placeholder="Meeting with team" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <input className="input" id="event-desc" placeholder="Optional details" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'12px'}}>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input className="input" id="event-date" type="date" value={form.date || selectedDate} onChange={e=>setForm({...form,date:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Start Time *</label>
                  <input className="input" id="event-start" type="time" required value={form.startTime} onChange={e=>setForm({...form,startTime:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">End Time</label>
                  <input className="input" id="event-end" type="time" value={form.endTime} onChange={e=>setForm({...form,endTime:e.target.value})} />
                </div>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr auto',gap:'12px',alignItems:'end'}}>
                <div className="form-group">
                  <label className="form-label">Event Type</label>
                  <select className="input" id="event-type" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                    {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group" style={{flexDirection:'row',alignItems:'center',gap:'8px'}}>
                  <label className="form-label" style={{whiteSpace:'nowrap'}}>Recurring?</label>
                  <input type="checkbox" id="event-recurring" checked={form.recurring} onChange={e=>setForm({...form,recurring:e.target.checked})} style={{width:'16px',height:'16px',cursor:'pointer'}} />
                </div>
              </div>
              <div style={{display:'flex',gap:'12px'}}>
                <button type="button" className="btn-secondary" style={{flex:1}} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" id="event-save" style={{flex:1}}>Save Event</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
