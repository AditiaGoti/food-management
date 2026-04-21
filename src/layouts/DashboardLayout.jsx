import { useNavigate, useLocation } from 'react-router-dom'
import {
  Dashboard,
  MenuBook,
  CalendarMonth,
  FolderOpen,
  Forum,
  Assignment,
  Settings,
  Search,
  Notifications,
  Mail,
  KeyboardArrowDown,
  Logout,
  Person,
} from '@mui/icons-material'
import FastfoodIcon from '@mui/icons-material/Fastfood';
const menus = [
  { name: 'Dashboard',   path: '/dashboard',   icon: Dashboard },
  { name: 'Foods',     path: '/foods',      icon: MenuBook },
  { name: 'User',    path: '/users',     icon: Person },
]

export default function DashboardLayout({ children }) {
  const navigate  = useNavigate()
  const location  = useLocation()

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f1f5f9', fontFamily: 'Inter, sans-serif' }}>

      <aside style={{
        width: 220,
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #3b5bdb 0%, #2f4ac0 100%)',
        display: 'flex',
        flexDirection: 'column',
        padding: '28px 16px 20px',
        flexShrink: 0,
        boxShadow: '4px 0 24px rgba(59,91,219,0.18)',
      }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 36, paddingLeft: 8 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18,
          }}><FastfoodIcon sx={{color:"white"}}/></div>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: 17, letterSpacing: '-0.3px' }}>GOTS - FOOD</span>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {menus.map(({ name, path, icon: Icon }) => {
  const isActive = location.pathname === path;
  return (
    <div
      key={path}
      onClick={() => navigate(path)}
      className={isActive ? 'nav-item active' : 'nav-item'}
      style={{
        display: 'flex', 
        alignItems: 'center', 
        gap: 12,
        padding: '12px 20px',
        cursor: 'pointer',
        fontSize: 14,
        position: 'relative',
        color: isActive ? '#3b5bdb' : 'rgba(255,255,255,0.7)',
        backgroundColor: isActive ? '#f1f5f9' : 'transparent',
        borderRadius: isActive ? '30px 0 0 30px' : '10px',
        marginLeft: isActive ? '15px' : '0', // Memberikan efek "masuk" sedikit
      }}
    >
      <Icon style={{ fontSize: 20 }} />
      <span style={{ fontWeight: isActive ? 700 : 400 }}>{name}</span>
    </div>
  )
})}
        </nav>

        {/* Logout */}
        <div
          onClick={() => navigate('/login')}
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 14px',
            borderRadius: 12,
            cursor: 'pointer',
            color: 'rgba(255,255,255,0.55)',
            fontSize: 14,
            transition: 'all 0.18s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = '#fff'
            e.currentTarget.style.background = 'rgba(255,255,255,0.09)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'rgba(255,255,255,0.55)'
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <Logout style={{ fontSize: 18 }} />
          Log Out
        </div>

      </aside>

      {/* ── MAIN AREA ────────────────────────────────────────── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>

        {/* HEADER */}
        <header style={{
          height: 64,
          background: '#fff',
          borderBottom: '1px solid #e8ecf0',
          display: 'flex',
          alignItems: 'center',
          padding: '0 28px',
          gap: 16,
          position: 'sticky', top: 0, zIndex: 50,
        }}>

          {/* Search */}
          {/* <div style={{
            flex: 1, maxWidth: 320,
            display: 'flex', alignItems: 'center', gap: 8,
            background: '#f4f6f9',
            borderRadius: 10,
            padding: '0 14px',
            height: 38,
          }}>
            <Search style={{ fontSize: 18, color: '#94a3b8' }} />
            <input
              placeholder="Search..."
              style={{
                border: 'none', background: 'transparent',
                outline: 'none', fontSize: 13, color: '#334155',
                width: '100%',
              }}
            />
          </div> */}

          <div style={{ flex: 1 }} />

          {/* Lang */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4,
            fontSize: 13, fontWeight: 500, color: '#475569',
            cursor: 'pointer',
          }}>
            ENG <KeyboardArrowDown style={{ fontSize: 16 }} />
          </div>

          {/* Icons */}
          {[Mail, Notifications].map((Icon, i) => (
            <div key={i} style={{
              position: 'relative',
              width: 36, height: 36,
              borderRadius: 10,
              background: '#f4f6f9',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}>
              <Icon style={{ fontSize: 18, color: '#64748b' }} />
              <span style={{
                position: 'absolute', top: 6, right: 6,
                width: 7, height: 7,
                background: '#ef4444',
                borderRadius: '50%',
                border: '1.5px solid #fff',
              }} />
            </div>
          ))}

          {/* User */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '6px 12px',
            borderRadius: 12,
            background: '#f4f6f9',
            cursor: 'pointer',
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b5bdb, #7c3aed)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: 12, fontWeight: 700,
            }}>GS</div>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Grace Stanley</span>
            <KeyboardArrowDown style={{ fontSize: 16, color: '#94a3b8' }} />
          </div>

        </header>

        {/* PAGE CONTENT */}
        <main style={{ flex: 1, padding: 28, overflow: 'auto' }}>
          {children}
        </main>

      </div>
    </div>
  )
}