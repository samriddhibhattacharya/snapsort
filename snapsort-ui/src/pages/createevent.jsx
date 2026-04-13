import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function CreateEvent() {
  const navigate = useNavigate()
  const [eventId, setEventId] = useState('')
  const [message, setMessage] = useState('')

  async function createEvent(e) {
    e.preventDefault()
    const fd = new FormData()
    fd.append('event_title', e.target.event_title.value)
    fd.append('event_date', e.target.event_date.value)
    const res = await fetch('http://127.0.0.1:8000/create-event', { method: 'POST', body: fd })
    const data = await res.json()

    if (data.event_id) {
      localStorage.setItem('eventId', data.event_id)
      setEventId(data.event_id)
      setMessage('Event created successfully. Redirecting to upload photos...')
      setTimeout(() => navigate('/upload'), 600)
      return
    }

    setMessage(data.error || 'Event creation failed.')
  }

  return (
    <div className="page-wrap">
      <div className="glass">
        <div className="page-title">Create event</div>
        <div className="page-sub">Set up a new event to collect and sort photos.</div>
        <form onSubmit={createEvent}>
          <div className="field">
            <label>Event title</label>
            <input name="event_title" placeholder="e.g. Diwali Night 2025" required />
          </div>
          <div className="field">
            <label>Event date</label>
            <input name="event_date" type="date" required />
          </div>
          <button type="submit" className="btn">Create Event</button>
        </form>
        {message ? <div className="form-footer">{message}</div> : null}
        {eventId ? <div className="form-footer">Event ID: {eventId}</div> : null}
      </div>
    </div>
  )
}
