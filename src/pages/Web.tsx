import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function WebPage() {
  const navigate = useNavigate()
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [goal, setGoal] = useState('')
  const [done, setDone] = useState<string | null>(null)

  return (
    <div className="panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Web</h1>
          <p className="page-sub">Import web research as a draft document.</p>
        </div>
      </div>

      <div className="grid-2">
        <section className="section-card">
          <div className="field">
            <label htmlFor="url">URL</label>
            <input
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/market-report"
            />
          </div>
          <div className="field">
            <label htmlFor="title">Title (optional)</label>
            <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="goal">Research goal</label>
            <textarea
              id="goal"
              rows={4}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="What should this source help answer?"
            />
          </div>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!url.trim()}
            onClick={() => {
              const label = title.trim() || url.trim()
              setDone(`Draft created from ${label}`)
              setUrl('')
              setTitle('')
              setGoal('')
            }}
          >
            Import as draft
          </button>
          {done && (
            <div className="alert" style={{ marginTop: 14 }}>
              {done}.{' '}
              <button type="button" className="view-tab active" onClick={() => navigate('/input/files')}>
                Open Files
              </button>
            </div>
          )}
        </section>

        <aside className="section-card" style={{ background: '#f8fafc' }}>
          <h3>What happens</h3>
          <ol className="steps">
            <li>
              <span className="step-num">1</span>
              <span>The page and its sub-pages are captured as one PDF.</span>
            </li>
            <li>
              <span className="step-num">2</span>
              <span>The PDF is added to your drafts.</span>
            </li>
            <li>
              <span className="step-num">3</span>
              <span>The AI assistant enriches it with metadata.</span>
            </li>
            <li>
              <span className="step-num">4</span>
              <span>You review and publish it.</span>
            </li>
          </ol>
          <div className="hint-box">
            Crawling and PDF rendering are not wired up in this prototype — the draft is created from the URL
            and your research goal.
          </div>
        </aside>
      </div>
    </div>
  )
}
