'use client';
import { useState, useEffect } from 'react';
import { Bell, Phone, CheckSquare, FileText, Calendar, TrendingUp, Clock, Mic, Sun, Zap } from 'lucide-react';
import { dashboardAPI } from '../../lib/api';

function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <div className="stat-card" style={{display:'flex',alignItems:'flex-start',gap:'16px'}}>
      <div style={{width:'44px',height:'44px',borderRadius:'12px',background:`${color}22`,border:`1px solid ${color}44`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
        <Icon size={20} color={color} />
      </div>
      <div>
        <div style={{fontSize:'28px',fontWeight:'800',fontFamily:'Space Grotesk',lineHeight:1}}>{value}</div>
        <div style={{fontSize:'13px',color:'var(--text-secondary)',marginTop:'4px'}}>{label}</div>
        {sub && <div style={{fontSize:'11px',color:'var(--text-muted)',marginTop:'2px'}}>{sub}</div>}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem('vap_user');
    if (u) setUser(JSON.parse(u));
    dashboardAPI.summary().then(r => { setData(r.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? '🌅 Good Morning' : hour < 17 ? '☀️ Good Afternoon' : '🌙 Good Evening';

  if (loading) return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',minHeight:'60vh',flexDirection:'column',gap:'16px'}}>
      <div className="spinner" style={{width:'48px',height:'48px'}} />
      <p style={{color:'var(--text-muted)'}}>Loading your dashboard...</p>
    </div>
  );

  const stats = data?.stats || {};

  return (
    <div>
      {/* Header */}
      <div className="page-header" style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',flexWrap:'wrap',gap:'16px'}}>
        <div>
          <div style={{color:'var(--text-muted)',fontSize:'14px',marginBottom:'4px'}}>{greeting}</div>
          <h1 style={{fontSize:'28px',fontWeight:'800',fontFamily:'Space Grotesk'}}>
            {data?.user?.name || user?.name || 'Welcome'} 👋
          </h1>
          <p style={{color:'var(--text-secondary)',marginTop:'6px'}}>
            {new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
          </p>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:'10px',padding:'10px 16px',background:'rgba(99,102,241,0.1)',border:'1px solid rgba(99,102,241,0.25)',borderRadius:'var(--radius-md)'}}>
          <div style={{width:'8px',height:'8px',background:'var(--accent-green)',borderRadius:'50%',boxShadow:'0 0 8px var(--accent-green)'}} />
          <Mic size={15} color="var(--accent-primary)" />
          <span style={{fontSize:'13px',fontWeight:'600',color:'var(--accent-primary)'}}>Agent Active</span>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'16px',marginBottom:'32px'}}>
        <StatCard icon={Bell} label="Active Reminders" value={stats.activeReminders ?? 0} color="#6366f1" sub={`${stats.totalReminders ?? 0} total`} />
        <StatCard icon={CheckSquare} label="Tasks Done" value={stats.completedTasks ?? 0} color="#10b981" sub={`${stats.pendingTasks ?? 0} pending`} />
        <StatCard icon={Phone} label="Today's Calls" value={stats.todayCalls ?? 0} color="#8b5cf6" sub={`${stats.scheduledCalls ?? 0} scheduled`} />
        <StatCard icon={Calendar} label="Today's Events" value={stats.todayEvents ?? 0} color="#06b6d4" sub={`${stats.totalEvents ?? 0} total`} />
        <StatCard icon={FileText} label="Notes Saved" value={stats.totalNotes ?? 0} color="#ec4899" sub="voice & text" />
        <StatCard icon={TrendingUp} label="Completion Rate" value={`${stats.completionRate ?? 0}%`} color="#f59e0b" sub="task completion" />
      </div>

      {/* Two column */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'24px',flexWrap:'wrap'}}>

        {/* Today's Schedule */}
        <div className="glass-card" style={{padding:'24px'}}>
          <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'20px'}}>
            <Clock size={18} color="var(--accent-primary)" />
            <h2 style={{fontSize:'16px',fontWeight:'700',fontFamily:'Space Grotesk'}}>Today&apos;s Schedule</h2>
          </div>
          {data?.todaySchedule?.length > 0 ? (
            <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
              {data.todaySchedule.map(evt => (
                <div key={evt.id} style={{display:'flex',gap:'14px',alignItems:'flex-start'}}>
                  <div style={{width:'44px',textAlign:'center',flexShrink:0}}>
                    <div style={{fontSize:'13px',fontWeight:'700',color:'var(--accent-primary)'}}>{evt.startTime}</div>
                  </div>
                  <div style={{flex:1,padding:'10px 14px',background:'rgba(255,255,255,0.03)',borderRadius:'var(--radius-sm)',borderLeft:'2px solid var(--accent-primary)'}}>
                    <div style={{fontSize:'14px',fontWeight:'600'}}>{evt.title}</div>
                    {evt.description && <div style={{fontSize:'12px',color:'var(--text-muted)',marginTop:'2px'}}>{evt.description}</div>}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{textAlign:'center',color:'var(--text-muted)',padding:'24px',fontSize:'14px'}}>
              <Calendar size={32} style={{margin:'0 auto 8px',opacity:0.3}} />
              <p>No events today</p>
            </div>
          )}
        </div>

        {/* High Priority Tasks */}
        <div className="glass-card" style={{padding:'24px'}}>
          <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'20px'}}>
            <Zap size={18} color="var(--accent-amber)" />
            <h2 style={{fontSize:'16px',fontWeight:'700',fontFamily:'Space Grotesk'}}>Priority Tasks</h2>
          </div>
          {data?.highPriorityTasks?.length > 0 ? (
            <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
              {data.highPriorityTasks.map(task => (
                <div key={task.id} style={{display:'flex',alignItems:'center',gap:'12px',padding:'10px 14px',background:'rgba(255,255,255,0.03)',borderRadius:'var(--radius-sm)'}}>
                  <span className={`priority-dot priority-${task.priority}`} />
                  <div style={{flex:1}}>
                    <div style={{fontSize:'14px',fontWeight:'500'}}>{task.title}</div>
                    <div style={{fontSize:'11px',color:'var(--text-muted)'}}>{task.category}</div>
                  </div>
                  <span className="badge badge-red" style={{fontSize:'10px'}}>{task.priority}</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{textAlign:'center',color:'var(--text-muted)',padding:'24px',fontSize:'14px'}}>
              <CheckSquare size={32} style={{margin:'0 auto 8px',opacity:0.3}} />
              <p>No high priority tasks</p>
            </div>
          )}
        </div>

        {/* Recent Notes */}
        <div className="glass-card" style={{padding:'24px'}}>
          <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'20px'}}>
            <FileText size={18} color="var(--accent-pink)" />
            <h2 style={{fontSize:'16px',fontWeight:'700',fontFamily:'Space Grotesk'}}>Recent Notes</h2>
          </div>
          {data?.recentNotes?.map(note => (
            <div key={note.id} style={{padding:'12px 0',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>
              <div style={{fontSize:'14px',fontWeight:'600',marginBottom:'4px'}}>{note.title}</div>
              <div style={{fontSize:'12px',color:'var(--text-muted)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{note.content}</div>
            </div>
          ))}
        </div>

        {/* Upcoming Calls */}
        <div className="glass-card" style={{padding:'24px'}}>
          <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'20px'}}>
            <Phone size={18} color="var(--accent-secondary)" />
            <h2 style={{fontSize:'16px',fontWeight:'700',fontFamily:'Space Grotesk'}}>Upcoming Calls</h2>
          </div>
          {data?.upcomingCalls?.length > 0 ? (
            <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
              {data.upcomingCalls.map(call => (
                <div key={call.id} style={{display:'flex',alignItems:'center',gap:'12px',padding:'10px 14px',background:'rgba(255,255,255,0.03)',borderRadius:'var(--radius-sm)'}}>
                  <div style={{width:'36px',height:'36px',background:'rgba(139,92,246,0.2)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                    <Phone size={14} color="var(--accent-secondary)" />
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:'14px',fontWeight:'600'}}>{call.contactName}</div>
                    <div style={{fontSize:'12px',color:'var(--text-muted)'}}>{call.scheduledDate} at {call.scheduledTime}</div>
                  </div>
                  <span className="badge badge-purple">{call.frequency}</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{textAlign:'center',color:'var(--text-muted)',padding:'24px',fontSize:'14px'}}>
              <Phone size={32} style={{margin:'0 auto 8px',opacity:0.3}} />
              <p>No upcoming calls</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
