import { useNavigate } from 'react-router-dom'

export default function Signup() {
  const navigate = useNavigate()

  async function handleSignup(e) {
    e.preventDefault()
    // TODO: real auth
    navigate('/index')
  }

  return (
    <div className="page-wrap">
      <div className="glass">
        <div className="page-title">Create account</div>
        <div className="page-sub">Get started with SnapSort — it's free.</div>
        <form onSubmit={handleSignup}>
          <div className="field">
            <label>Full Name</label>
            <input type="text" placeholder="Your name" required />
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" placeholder="you@email.com" required />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn">Create account</button>
        </form>
        <div className="form-footer">
          Already have an account? <a onClick={() => navigate('/login')} style={{ cursor: 'pointer' }}>Sign in</a>
        </div>
      </div>
    </div>
  )
}
