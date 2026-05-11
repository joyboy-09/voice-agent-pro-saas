'use client';
import { useState, useEffect } from 'react';
import { FileText, Plus, Trash2, Search, X } from 'lucide-react';
import { notesAPI } from '../../../lib/api';

const CATEGORIES = ['work','personal','health','learning','finance','general'];

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ title:'', content:'', category:'general', tags:'', language:'EN' });

  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };

  const load = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (catFilter) params.category = catFilter;
      const r = await notesAPI.getAll(params);
      setNotes(r.data.data);
    } catch {} finally { setLoading(false); }
  };
  useEffect(() => { load(); }, [search, catFilter]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await notesAPI.create({ ...form, tags: form.tags.split(',').map(t=>t.trim()).filter(Boolean) });
      showToast('Note saved!'); setShowModal(false); setForm({ title:'', content:'', category:'general', tags:'', language:'EN' }); load();
    } catch { showToast('Failed to save note','error'); }
  };

  const handleDelete = async (id) => { try { await notesAPI.delete(id); showToast('Note deleted.'); load(); } catch {} };

  const catColors = { work:'var(--accent-primary)',personal:'var(--accent-pink)',health:'var(--accent-green)',learning:'var(--accent-cyan)',finance:'var(--accent-amber)',general:'var(--text-muted)' };

  return (
    <div>
      {toast && <div className={`toast toast-${toast.type}`}>{toast.msg}</div>}
      <div className="page-header" style={{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:'12px'}}>
        <div>
          <h1><FileText size={22} style={{display:'inline',marginRight:'8px',verticalAlign:'middle'}} />Voice Notes</h1>
          <p>Your personal voice-to-text notes vault</p>
        </div>
        <button className="btn-primary" id="add-note-btn" onClick={() => setShowModal(true)}><Plus size={16} /> New Note</button>
      </div>

      {/* Search + Filter */}
      <div style={{display:'flex',gap:'12px',marginBottom:'24px',flexWrap:'wrap'}}>
        <div style={{position:'relative',flex:1,minWidth:'200px'}}>
          <Search size={16} style={{position:'absolute',left:'14px',top:'50%',transform:'translateY(-50%)',color:'var(--text-muted)',pointerEvents:'none'}} />
          <input className="input" id="notes-search" placeholder="Search notes..." style={{paddingLeft:'40px'}} value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <select className="input" id="notes-cat-filter" style={{width:'auto',minWidth:'140px'}} value={catFilter} onChange={e=>setCatFilter(e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading ? <div style={{textAlign:'center',padding:'60px'}}><div className="spinner" style={{margin:'0 auto'}} /></div> : (
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:'16px'}}>
          {notes.length === 0 && (
            <div className="glass-card" style={{padding:'60px',textAlign:'center',color:'var(--text-muted)',gridColumn:'1/-1'}}>
              <FileText size={40} style={{margin:'0 auto 12px',opacity:0.3}} />
              <p>No notes found.</p>
            </div>
          )}
          {notes.map(note => (
            <div key={note.id} className="glass-card" style={{padding:'20px',display:'flex',flexDirection:'column',gap:'10px',position:'relative'}}>
              <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:'10px'}}>
                <h3 style={{fontSize:'15px',fontWeight:'700',lineHeight:1.3}}>{note.title}</h3>
                <button onClick={()=>handleDelete(note.id)} className="btn-ghost" style={{color:'var(--accent-red)',padding:'4px',flexShrink:0}}><Trash2 size={14} /></button>
              </div>
              <p style={{fontSize:'13px',color:'var(--text-secondary)',lineHeight:1.6,flex:1}}>{note.content}</p>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <span style={{fontSize:'11px',padding:'3px 8px',borderRadius:'10px',background:`${catColors[note.category] || 'var(--text-muted)'}22`,color:catColors[note.category]||'var(--text-muted)',fontWeight:'600'}}>{note.category}</span>
                <span style={{fontSize:'11px',color:'var(--text-muted)'}}>{new Date(note.createdAt).toLocaleDateString()}</span>
              </div>
              {note.tags?.length > 0 && (
                <div style={{display:'flex',gap:'4px',flexWrap:'wrap'}}>
                  {note.tags.map(tag => <span key={tag} style={{fontSize:'10px',padding:'2px 8px',background:'rgba(255,255,255,0.05)',borderRadius:'10px',color:'var(--text-muted)'}}># {tag}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">New Note</h3>
              <button className="btn-ghost" onClick={() => setShowModal(false)} style={{padding:'4px'}}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate} style={{display:'flex',flexDirection:'column',gap:'16px'}}>
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input className="input" id="note-title" placeholder="Note title" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Content *</label>
                <textarea className="input" id="note-content" placeholder="Your note content..." required value={form.content} onChange={e=>setForm({...form,content:e.target.value})} style={{minHeight:'120px',resize:'vertical',lineHeight:'1.6'}} />
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px'}}>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="input" id="note-category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Tags (comma-separated)</label>
                  <input className="input" id="note-tags" placeholder="meeting, important" value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})} />
                </div>
              </div>
              <div style={{display:'flex',gap:'12px'}}>
                <button type="button" className="btn-secondary" style={{flex:1}} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" id="note-save" style={{flex:1}}>Save Note</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
