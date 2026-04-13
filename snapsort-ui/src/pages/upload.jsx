import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Upload() {
  const navigate = useNavigate()
  const [eventId, setEventId] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    setEventId(localStorage.getItem('eventId') || '')
  }, [])

  async function upload(e) {
    e.preventDefault()
    const fd = new FormData()
    const files = e.target.files.files
    const currentEventId = e.target.event_id.value.trim()

    fd.append('event_id', currentEventId)
    for (let i = 0; i < files.length; i++) fd.append('files', files[i])
    localStorage.setItem('eventId', currentEventId)

    const res = await fetch('http://127.0.0.1:8000/upload-event', { method: 'POST', body: fd })
    const data = await res.json()

    if (!res.ok || data.error) {
      setMessage(data.error || 'Upload failed.')
      return
    }

    navigate('/results')
  }

  return (
    <div className="page-wrap">
      <div className="glass">
        <div className="page-title">Upload photos</div>
        <div className="page-sub">Select all event photos to sort and deliver.</div>
        <form onSubmit={upload}>
          <div className="field">
            <label>Event ID</label>
            <input
              name="event_id"
              placeholder="Paste event ID"
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              required
            />
          </div>
          <div className="field"><label>Photos</label><input name="files" type="file" multiple accept="image/*" required /></div>
          <button type="submit" className="btn">Upload &amp; Sort</button>
        </form>
        {message ? <div className="form-footer">{message}</div> : null}
      </div>
    </div>
  )
}
