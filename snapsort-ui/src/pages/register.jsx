import { useState } from 'react'

export default function Register() {
  const [message, setMessage] = useState('')

  async function register(e) {
    e.preventDefault()
    const fd = new FormData()
    fd.append('name', e.target.name.value)
    fd.append('email', e.target.email.value.trim().toLowerCase())
    fd.append('photo', e.target.photo.files[0])
    const res = await fetch('http://127.0.0.1:8000/add-participant', { method: 'POST', body: fd })
    const data = await res.json()

    if (data.error) {
      setMessage(data.error)
      return
    }

    setMessage('Participant registered successfully!')
    e.target.reset()
  }

  return (
    <div className="page-wrap">
      <div className="glass">
        <div className="page-title">Register participant</div>
        <div className="page-sub">Add a face to the recognition database.</div>
        <form onSubmit={register}>
          <div className="field"><label>Full name</label><input name="name" placeholder="Priya Sharma" required /></div>
          <div className="field"><label>Email</label><input name="email" type="email" placeholder="priya@email.com" required /></div>
          <div className="field"><label>Clear face photo</label><input name="photo" type="file" accept="image/*" required /></div>
          <button type="submit" className="btn">Register</button>
        </form>
        {message ? <div className="form-footer">{message}</div> : null}
      </div>
    </div>
  )
}
