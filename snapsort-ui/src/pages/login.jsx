import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    // TODO: real auth
    navigate('/index')
  }

  return (
    <div className="page-wrap">
      <div className="glass">
        <div className="page-title">Welcome back</div>
        <div className="page-sub">Sign in to access your events and photos.</div>
        <form onSubmit={handleLogin}>
          <div className="field">
            <label>Email</label>
            <input type="email" id="email" placeholder="you@email.com" required />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" id="password" placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn">Sign in</button>
        </form>
        <div className="form-footer">
          No account? <a onClick={() => navigate('/signup')} style={{ cursor: 'pointer' }}>Sign up</a>
        </div>
      </div>
    </div>
  )
}
