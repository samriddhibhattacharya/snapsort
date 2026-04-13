import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: 'calc(100vh - 81px)', padding: '28px 24px 20px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', textAlign: 'center' }}>
        <div style={{
          display: 'inline-block', fontSize: 11, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: '#00d4ff', opacity: 0.8, marginBottom: 14
        }}>
          Face Recognition · Auto-Delivery · Zero Manual Work
        </div>

        <h1 style={{
          fontFamily: 'Syne, sans-serif', fontSize: 'clamp(42px, 5.8vw, 68px)', fontWeight: 800,
          lineHeight: 1.12, letterSpacing: '-1.2px', marginBottom: 14, color: '#fff',
          maxWidth: 1120, marginInline: 'auto'
        }}>
          Every photo,<br />
          <span style={{ color: 'rgba(255,255,255,0.25)' }}>delivered to the right</span> person.
        </h1>

        <p style={{
          fontSize: 16, color: 'rgba(255,255,255,0.38)', maxWidth: 620,
          margin: '0 auto 38px', lineHeight: 1.6, fontWeight: 300
        }}>
          Upload your event shoot. SnapSort finds every face and emails each person exactly their photos.
        </p>

        {/* Camera hero */}
        <div style={{ position: 'relative', width: 'min(100%, 760px)', height: 280, margin: '0 auto 26px' }}>

        {/* glow */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 320, height: 320, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)'
        }} />

        {/* floating stat chips */}
        <Chip style={{ top: 12, left: 48 }}>
          <div style={{ color: '#00d4ff', fontWeight: 500 }}>247 faces matched</div>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 9, marginTop: 2 }}>Diwali Night 2025</div>
        </Chip>
        <Chip style={{ top: 12, right: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
            <span style={{ color: '#00d4ff', fontWeight: 500 }}>Sending emails...</span>
          </div>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 9, marginTop: 2 }}>138 / 247 sent</div>
        </Chip>
        <Chip style={{ bottom: 16, left: 84 }}>
          <div style={{ color: '#00d4ff', fontWeight: 500 }}>ArcFace · 98.2%</div>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 9, marginTop: 2 }}>Accuracy</div>
        </Chip>
        <Chip style={{ bottom: 16, right: 84 }}>
          <div style={{ color: '#00d4ff', fontWeight: 500 }}>1,840 photos</div>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 9, marginTop: 2 }}>processed in 4m 12s</div>
        </Chip>

        {/* Camera body */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 290, height: 190,
          background: '#111118',
          border: '1.5px solid rgba(255,255,255,0.1)',
          borderRadius: 22, display: 'flex', alignItems: 'center',
          justifyContent: 'center', zIndex: 2, overflow: 'hidden'
        }}>
          {/* top bump */}
          <div style={{
            position: 'absolute', top: -1, left: '50%', transform: 'translateX(-50%)',
            width: 88, height: 28, background: '#111118',
            border: '1.5px solid rgba(255,255,255,0.1)',
            borderRadius: '8px 8px 0 0',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
          }}>
            <div style={{ width: 26, height: 12, borderRadius: 3, background: '#0a0a14', border: '1px solid rgba(255,255,255,0.12)' }} />
            <div style={{
              width: 7, height: 7, borderRadius: '50%', background: '#00d4ff', opacity: 0.7,
              animation: 'pulse 2s ease-in-out infinite'
            }} />
          </div>
          {/* shutter */}
          <div style={{
            position: 'absolute', top: 12, right: 16,
            width: 24, height: 24, borderRadius: '50%',
            background: '#1a1a26', border: '1.5px solid rgba(255,255,255,0.1)'
          }} />
          {/* lens */}
          <div style={{
            width: 118, height: 118, borderRadius: '50%',
            background: '#090912', border: '2px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'
          }}>
            {/* spinning ring */}
            <div style={{
              position: 'absolute', inset: -8, borderRadius: '50%',
              border: '1px dashed rgba(0,212,255,0.18)',
              animation: 'spin 12s linear infinite'
            }} />
            <div style={{
              width: 82, height: 82, borderRadius: '50%',
              background: '#060609', border: '1.5px solid rgba(0,212,255,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <div style={{ width: 54, height: 54, borderRadius: '50%', background: '#00d4ff', opacity: 0.08 }} />
            </div>
          </div>
          {/* scan line */}
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            <div style={{
              position: 'absolute', left: 0, width: '100%', height: 1.5,
              background: 'linear-gradient(90deg,transparent,rgba(0,212,255,0.55),transparent)',
              animation: 'scanmove 2.5s ease-in-out infinite'
            }} />
          </div>
        </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate('/signup')}
          style={{
            padding: '14px 52px', border: 'none', borderRadius: 12,
            background: '#00d4ff', color: '#080810',
            fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700,
            cursor: 'pointer', letterSpacing: '0.01em', marginBottom: 10
          }}
        >
          Start Now
        </button>

        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.28)', marginTop: 6 }}>
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            style={{ color: 'rgba(0,212,255,0.75)', cursor: 'pointer' }}
          >
            Sign in
          </span>
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:0.45} 50%{opacity:1} }
        @keyframes spin { to{transform:rotate(360deg)} }
        @keyframes scanmove { 0%{top:10%} 50%{top:88%} 100%{top:10%} }
      `}</style>
    </div>
  )
}

function Chip({ children, style }) {
  return (
    <div style={{
      position: 'absolute',
      background: '#111118',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 12, padding: '10px 15px',
      fontSize: 11, color: 'rgba(255,255,255,0.5)',
      zIndex: 3, fontFamily: 'DM Sans, sans-serif',
      ...style
    }}>
      {children}
    </div>
  )
}
