import { useNavigate } from 'react-router-dom'

export default function Index() {
  const navigate = useNavigate()

  return (
    <div className="page-wrap">
      <div className="glass dashboard-glass">
        <div className="page-title">SnapSort Dashboard</div>
        <div className="page-sub">
          Choose what you want to do next for your event workflow.
        </div>

        <div className="dashboard-actions">
          <button
            type="button"
            className="btn"
            onClick={() => navigate('/create-event')}
          >
            Create Event
          </button>

          <button
            type="button"
            className="btn btn-ghost dashboard-btn"
            onClick={() => navigate('/register')}
          >
            Register Participant
          </button>

          <button
            type="button"
            className="btn btn-ghost dashboard-btn"
            onClick={() => navigate('/upload')}
          >
            Upload Photos
          </button>
        </div>
      </div>
    </div>
  )
}
