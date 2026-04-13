import { useEffect, useState } from 'react'

export default function Results() {
  const [groupedPhotos, setGroupedPhotos] = useState({})
  const [mailStatus, setMailStatus] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const eventId = localStorage.getItem('eventId') || ''

  useEffect(() => {
    if (!eventId) {
      setLoading(false)
      setError('No event ID found. Please create an event and upload photos first.')
      return
    }

    fetch(`http://127.0.0.1:8000/get-event-results/${eventId}`)
      .then(r => r.json())
      .then((data) => {
        if (data.error) {
          setError(data.error)
          return
        }

        setGroupedPhotos(data.grouped_photos || {})
        setMailStatus(data.mail_status || '')
      })
      .catch(() => {
        setError('Could not load results.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [eventId])

  if (loading) {
    return (
      <div className="page-wrap">
        <div className="glass">
          <div className="page-title">Processing results</div>
          <div className="page-sub">Sorting photos and sending emails.</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page-wrap">
        <div className="glass">
          <div className="page-title">Results</div>
          <div className="page-sub">{error}</div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="page-wrap" style={{ marginBottom: 24 }}>
        <div className="glass">
          <div className="page-title">Results</div>
          <div className="page-sub">Event ID: {eventId}</div>
          {mailStatus ? <div className="form-footer" style={{ textAlign: 'left', marginTop: 0 }}>{mailStatus}</div> : null}
          {!Object.keys(groupedPhotos).length ? <div className="form-footer" style={{ textAlign: 'left' }}>No matched photos found.</div> : null}
        </div>
      </div>
      <div className="results-grid">
        {Object.entries(groupedPhotos).map(([email, images]) => (
          <div key={email} className="result-card">
            <h3>{email}</h3>
            <div className="result-images-row">
              {images.map((img, i) => (
                <img key={i} src={`http://127.0.0.1:8000/${img}`} alt={email} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
