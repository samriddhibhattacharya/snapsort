import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '20px 48px', borderBottom: '1px solid rgba(255,255,255,0.05)'
    }}>
      <Link to="/" style={{
        fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800,
        color: '#fff', textDecoration: 'none', letterSpacing: '-0.5px'
      }}>
        Snap<span style={{ color: '#00d4ff' }}>Sort</span>
      </Link>
      <div style={{ display: 'flex', gap: 8 }}>
        <Link to="/login">
          <button style={{
            padding: '8px 16px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)',
            background: 'transparent', color: '#aaa', fontSize: 13,
            fontFamily: 'DM Sans, sans-serif', cursor: 'pointer'
          }}>Sign in</button>
        </Link>
        <Link to="/signup">
          <button style={{
            padding: '8px 16px', borderRadius: 8,
            border: '1px solid rgba(0,212,255,0.3)',
            background: 'rgba(0,212,255,0.1)', color: '#00d4ff', fontSize: 13,
            fontFamily: 'DM Sans, sans-serif', cursor: 'pointer'
          }}>Sign up</button>
        </Link>
      </div>
    </nav>
  )
}