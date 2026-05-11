'use client';
import { useState, useEffect } from 'react';
import { CheckSquare, Plus, Trash2, Check, X } from 'lucide-react';
import { tasksAPI } from '../../../lib/api';

const PRIORITIES = ['high','medium','low'];
const CATEGORIES = ['work','personal','health','learning','finance','general'];

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ title:'', description:'', priority:'medium', category:'general', dueDate:'', language:'EN' });

  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(() => setToast(null), 3000); };

  const load = async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const r = await tasksAPI.getAll(params);
      setTasks(r.data.data);
    } catch { } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, [filter]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try { await tasksAPI.create(form); showToast('Task created!'); setShowModal(false); setForm({ title:'', description:'', priority:'medium', category:'general', dueDate:'', language:'EN' }); load(); }
    catch { showToast('Failed to create task', 'error'); }
  };

  const handleComplete = async (id) => { try { await tasksAPI.complete(id); load(); } catch {} };
  const handleDelete = async (id) => { try { await tasksAPI.delete(id); showToast('Task deleted.'); load(); } catch {} };

  const completed = tasks.filter(t => t.status === 'completed').length;
  const pct = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <div>
      {toast && <div className={`toast toast-${toast.type}`}>{toast.msg}</div>}
      <div className="page-header" style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div>
          <h1><CheckSquare size={22} style={{display:'inline',marginRight:'8px',verticalAlign:'middle'}} />Tasks</h1>
          <p>Voice-managed daily task automation</p>
        </div>
        <button className="btn-primary" id="add-task-btn" onClick={() => setShowModal(true)}><Plus size={16} /> Add Task</button>
      </div>

      {/* Progress */}
      <div className="glass-card" style={{padding:'20px 24px',marginBottom:'24px',display:'flex',alignItems:'center',gap:'20px'}}>
        <div style={{flex:1}}>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:'8px'}}>
            <span style={{fontSize:'14px',fontWeight:'600'}}>Today&apos;s Progress</span>
            <span style={{fontSize:'14px',fontWeight:'700',color:'var(--accent-primary)'}}>{pct}%</span>
          </div>
          <div style={{height:'8px',background:'rgba(255,255,255,0.06)',borderRadius:'4px',overflow:'hidden'}}>
            <div style={{height:'100%',width:`${pct}%`,background:'var(--gradient-primary)',borderRadius:'4px',transition:'width 0.5s ease'}} />
          </div>
          <div style={{fontSize:'12px',color:'var(--text-muted)',marginTop:'6px'}}>{completed} of {tasks.length} tasks completed</div>
        </div>
      </div>

      {/* Filter */}
      <div style={{display:'flex',gap:'8px',marginBottom:'20px',flexWrap:'wrap'}}>
        {['all','pending','completed'].map(f => (
          <button key={f} id={`filter-${f}`} onClick={() => setFilter(f)}
            className={filter === f ? 'btn-primary' : 'btn-secondary'}
            style={{padding:'7px 16px',fontSize:'13px',textTransform:'capitalize'}}>
            {f}
          </button>
        ))}
      </div>

      {loading ? <div style={{textAlign:'center',padding:'60px'}}><div className="spinner" style={{margin:'0 auto'}} /></div> : (
        <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
          {tasks.length === 0 && (
            <div className="glass-card" style={{padding:'60px',textAlign:'center',color:'var(--text-muted)'}}>
              <CheckSquare size={40} style={{margin:'0 auto 12px',opacity:0.3}} />
              <p>No tasks found.</p>
            </div>
          )}
          {tasks.map(task => (
            <div key={task.id} className="glass-card" style={{padding:'16px 20px',display:'flex',alignItems:'center',gap:'14px',opacity:task.status==='completed'?0.6:1}}>
              <button onClick={() => handleComplete(task.id)} style={{width:'22px',height:'22px',borderRadius:'6px',border:`2px solid ${task.status==='completed'?'var(--accent-green)':'var(--border-hover)'}`,background:task.status==='completed'?'var(--accent-green)':'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,transition:'all 0.2s'}}>
                {task.status === 'completed' && <Check size={12} color="white" />}
              </button>
              <div style={{flex:1}}>
                <div style={{display:'flex',alignItems:'center',gap:'8px',flexWrap:'wrap'}}>
                  <span style={{fontSize:'15px',fontWeight:'500',textDecoration:task.status==='completed'?'line-through':'none'}}>{task.title}</span>
                  <span className={`badge badge-${task.priority==='high'?'red':task.priority==='medium'?'amber':'green'}`}>{task.priority}</span>
                  <span className="badge badge-purple">{task.category}</span>
                </div>
                {task.description && <div style={{fontSize:'12px',color:'var(--text-muted)',marginTop:'3px'}}>{task.description}</div>}
                {task.dueDate && <div style={{fontSize:'11px',color:'var(--text-muted)',marginTop:'3px'}}>Due: {new Date(task.dueDate).toLocaleString()}</div>}
              </div>
              <button onClick={() => handleDelete(task.id)} className="btn-ghost" style={{color:'var(--accent-red)',padding:'6px'}}><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">New Task</h3>
              <button className="btn-ghost" onClick={() => setShowModal(false)} style={{padding:'4px'}}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate} style={{display:'flex',flexDirection:'column',gap:'16px'}}>
              <div className="form-group">
                <label className="form-label">Task Title *</label>
                <input className="input" id="task-title" placeholder="What needs to be done?" required value={form.title} onChange={e => setForm({...form,title:e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <input className="input" id="task-desc" placeholder="Optional details" value={form.description} onChange={e => setForm({...form,description:e.target.value})} />
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px'}}>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="input" id="task-priority" value={form.priority} onChange={e => setForm({...form,priority:e.target.value})}>
                    {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="input" id="task-category" value={form.category} onChange={e => setForm({...form,category:e.target.value})}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Due Date & Time</label>
                <input className="input" id="task-due" type="datetime-local" value={form.dueDate} onChange={e => setForm({...form,dueDate:e.target.value})} />
              </div>
              <div style={{display:'flex',gap:'12px'}}>
                <button type="button" className="btn-secondary" style={{flex:1}} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" id="task-save" style={{flex:1}}>Save Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
