import { journeyStages } from '../data/mock'

export function JourneysPage() {
  return (
    <div className="panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Journeys</h1>
          <p className="page-sub">Path-to-purchase maps built from published library metadata</p>
        </div>
      </div>

      <div className="alert">
        Coming next — journeys will be assembled from the documents already in your library.
      </div>

      <div className="journey-track">
        {journeyStages.map((stage) => (
          <div key={stage.id} className="journey-step" style={{ background: stage.tone }}>
            <strong>{stage.label}</strong>
            <span className="muted" style={{ fontSize: '0.82rem' }}>
              No data yet
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
