'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Bell, Phone, CheckSquare, FileText, Calendar,
  Settings, LogOut, Mic, Menu, X, ChevronRight, User
} from 'lucide-react';

const NAV = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/reminders', icon: Bell, label: 'Reminders' },
  { href: '/dashboard/calls', icon: Phone, label: 'Calls' },
  { href: '/dashboard/tasks', icon: CheckSquare, label: 'Tasks' },
  { href: '/dashboard/notes', icon: FileText, label: 'Notes' },
  { href: '/dashboard/calendar', icon: Calendar, label: 'Calendar' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('vap_token');
    if (!token) { router.push('/login'); return; }
    const u = localStorage.getItem('vap_user');
    if (u) setUser(JSON.parse(u));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('vap_token');
    localStorage.removeItem('vap_user');
    router.push('/');
  };

  return (
    <div style={{display:'flex',minHeight:'100vh'}}>
      {/* Mobile overlay */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)}
        style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.6)',zIndex:99,display:'none'}} className="mobile-overlay" />}

      {/* Sidebar */}
      <aside className="sidebar" style={{sidebarOpen}}>
        {/* Logo */}
        <div style={{display:'flex',alignItems:'center',gap:'10px',padding:'8px 8px 20px',borderBottom:'1px solid var(--border)',marginBottom:'8px'}}>
          <div style={{width:'36px',height:'36px',background:'var(--gradient-primary)',borderRadius:'10px',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'var(--shadow-glow)',flexShrink:0}}>
            <Mic size={18} />
          </div>
          <div>
            <div style={{fontFamily:'Space Grotesk',fontWeight:'700',fontSize:'14px'}}>Voice Agent Pro</div>
            <div style={{fontSize:'11px',color:'var(--text-muted)'}}>v1.0</div>
          </div>
        </div>

        {/* Nav links */}
        <nav style={{flex:1,display:'flex',flexDirection:'column',gap:'2px'}}>
          {NAV.map(({href, icon: Icon, label}) => (
            <Link key={href} href={href} className={`sidebar-link ${pathname === href ? 'active' : ''}`} id={`nav-${label.toLowerCase()}`}>
              <Icon size={17} />
              <span>{label}</span>
              {pathname === href && <ChevronRight size={14} style={{marginLeft:'auto',opacity:0.5}} />}
            </Link>
          ))}
        </nav>

        {/* User + logout */}
        {user && (
          <div style={{borderTop:'1px solid var(--border)',paddingTop:'16px',marginTop:'8px'}}>
            <div style={{display:'flex',alignItems:'center',gap:'10px',padding:'8px 10px',borderRadius:'var(--radius-md)',background:'rgba(255,255,255,0.04)'}}>
              <div style={{width:'32px',height:'32px',background:'var(--gradient-primary)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <User size={14} />
              </div>
              <div style={{overflow:'hidden',flex:1}}>
                <div style={{fontSize:'13px',fontWeight:'600',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{user.name}</div>
                <div style={{fontSize:'11px',color:'var(--text-muted)',textTransform:'uppercase'}}>{user.plan || 'basic'}</div>
              </div>
            </div>
            <button onClick={handleLogout} className="btn-ghost" style={{width:'100%',marginTop:'8px',justifyContent:'flex-start',color:'var(--text-muted)'}} id="logout-btn">
              <LogOut size={15} /> Logout
            </button>
          </div>
        )}
      </aside>

      {/* Main */}
      <main className="main-content">
        {/* Mobile header */}
        <div style={{display:'none',alignItems:'center',gap:'12px',marginBottom:'24px',padding:'12px 16px',background:'var(--bg-secondary)',borderRadius:'var(--radius-md)',border:'1px solid var(--border)'}} className="mobile-header">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{background:'none',border:'none',color:'var(--text-primary)',cursor:'pointer'}}>
            <Menu size={20} />
          </button>
          <span style={{fontFamily:'Space Grotesk',fontWeight:'700'}}>Voice Agent Pro</span>
        </div>
        {children}
      </main>
    </div>
  );
}
