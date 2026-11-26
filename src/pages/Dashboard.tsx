import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { docTypes, geoTags, signals } from '../data/mock'

export function DashboardPage() {
  const [refreshedAt, setRefreshedAt] = useState(new Date())
  const maxGeo = Math.max(...geoTags.map((g) => g.count))
  const totalDocs = docTypes.reduce((s, d) => s + d.count, 0)

  return (
    <div className="panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Your research pulse</h1>
          <p className="page-sub">A live view of the Library. Find the patterns worth exploring next.</p>
          <p className="muted" style={{ marginTop: 8, fontSize: '0.85rem' }}>
            Library at a glance <span className="live-dot" /> Live Library data · refreshed{' '}
            {refreshedAt.toLocaleTimeString()}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => setRefreshedAt(new Date())}
        >
          <RefreshCw size={15} /> Refresh data
        </button>
      </div>

      <div className="metrics">
        <section className="metric-card">
          <div className="eyebrow">AVAILABLE TO EXPLORE</div>
          <div className="big">{totalDocs}</div>
          <div className="muted">documents in your Library.</div>
          <div className="bar-row">
            {docTypes.map((d) => (
              <span
                key={d.label}
                style={{ width: `${(d.count / totalDocs) * 100}%`, background: d.color }}
                title={`${d.label}: ${d.count}`}
              />
            ))}
          </div>
          <div className="legend">
            {docTypes.map((d) => (
              <div key={d.label} className="legend-item">
                <span className="dot" style={{ background: d.color }} />
                {d.label}: {d.count}
              </div>
            ))}
          </div>
        </section>

        <section className="metric-card">
          <div className="eyebrow">NEW IN THE LAST 30 DAYS</div>
          <div className="big">+{totalDocs}</div>
          <div className="muted">No uploads in the preceding 30 days.</div>
          <div className="spark" aria-hidden style={{ marginTop: 18 }} />
          <div className="muted" style={{ fontSize: '0.8rem' }}>
            Uploads per day — last 30 days (UTC).
          </div>
        </section>

        <section className="metric-card">
          <div className="eyebrow">WHERE THE RESEARCH IS</div>
          <div className="big">{geoTags.length}</div>
          <div className="muted" style={{ marginBottom: 12 }}>
            country / geography tags represented.
          </div>
          {geoTags.map((g) => (
            <div key={g.label} className="geo-row">
              <span>{g.label}</span>
              <div className="geo-bar">
                <span style={{ width: `${(g.count / maxGeo) * 100}%` }} />
              </div>
              <strong>{g.count}</strong>
            </div>
          ))}
          <p className="muted" style={{ fontSize: '0.78rem', marginTop: 10 }}>
            3 documents without geography tags. Research coverage, not uploader location.
          </p>
        </section>
      </div>

      <section className="signals">
        <div className="signals-head">
          <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Signals across the research</h2>
          <span className="demo-tag">Demo data — not generated yet</span>
        </div>
        <p className="muted" style={{ fontSize: '0.88rem' }}>
          An illustration of future cross-document insights. Every number and trend below is fictional,
          independent of your Library.
        </p>
        <div className="signal-grid">
          {signals.map((s) => (
            <article key={s.title} className="signal-card">
              <span className="demo">Demo</span>
              <h3 style={{ margin: '0 0 4px', fontSize: '1rem' }}>{s.title}</h3>
              <div style={{ fontSize: '1.8rem', fontWeight: 750, letterSpacing: '-0.03em' }}>{s.value}</div>
              <div className="muted" style={{ fontSize: '0.82rem' }}>
                illustrative signals in {s.docs} example documents.
              </div>
              <div className="spark" aria-hidden />
              <p style={{ margin: 0, fontSize: '0.88rem', color: '#334155' }}>{s.blurb}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
