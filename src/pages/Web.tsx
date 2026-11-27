import { Fragment, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  FileUp,
  Globe2,
  Sparkles,
  Tags,
} from 'lucide-react'

type Phase = 'idle' | 'importing' | 'success'

const INFO_STEPS = [
  {
    icon: Globe2,
    title: 'Capture',
    copy: 'Page → PDF',
  },
  {
    icon: FileUp,
    title: 'Draft',
    copy: 'Private first',
  },
  {
    icon: Tags,
    title: 'Enrich',
    copy: 'AI metadata',
  },
  {
    icon: Sparkles,
    title: 'Review',
    copy: 'Then publish',
  },
] as const

export function WebPage() {
  const navigate = useNavigate()
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [goal, setGoal] = useState('')
  const [phase, setPhase] = useState<Phase>('idle')
  const [successLabel, setSuccessLabel] = useState('')
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const resetForm = () => {
    setUrl('')
    setTitle('')
    setGoal('')
  }

  const importDraft = () => {
    const href = url.trim()
    if (!href || phase !== 'idle') return
    const label = title.trim() || href
    setPhase('importing')
    timer.current = window.setTimeout(() => {
      setSuccessLabel(label)
      resetForm()
      setPhase('success')
    }, 700)
  }

  const importAnother = () => {
    setPhase('idle')
    setSuccessLabel('')
  }

  return (
    <div className="panel web-panel">
      <header className="web-top">
        <div>
          <h1 className="page-title">Web</h1>
          <p className="page-sub">Import web research as a draft document.</p>
        </div>
        <div className="web-pill" aria-hidden>
          <span className="web-pill-icon">
            <Globe2 size={15} strokeWidth={2.2} />
          </span>
          <div className="web-pill-copy">
            <strong>URL → draft</strong>
            <span>private first</span>
          </div>
        </div>
      </header>

      <div className="web-split">
        <section
          className={`web-stage${phase === 'success' ? ' is-success' : ''}`}
          aria-label="Import web page"
        >
          <div className="web-stage-glow" aria-hidden />

          {phase === 'success' ? (
            <div className="web-success" role="status">
              <div className="web-success-burst" aria-hidden>
                <span />
                <span />
                <span />
              </div>
              <span className="web-success-mark" aria-hidden>
                <span className="web-success-ring" />
                <span className="web-success-ring web-success-ring--delayed" />
                <Check size={28} strokeWidth={2.4} />
              </span>
              <h2>Draft ready</h2>
              <p>
                <strong>{successLabel}</strong> is in your private drafts.
              </p>
              <div className="web-success-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => navigate('/input/files')}
                >
                  Open Files
                  <ArrowRight size={16} aria-hidden />
                </button>
                <button type="button" className="btn btn-ghost" onClick={importAnother}>
                  Import another
                </button>
              </div>
            </div>
          ) : (
            <div className="web-stage-core">
              <span className="web-stage-mark" aria-hidden>
                <Globe2 size={22} strokeWidth={1.9} />
              </span>

              <div className="web-stage-copy">
                <h2>Import a page</h2>
                <p>Paste a URL — Keys turns it into a private draft you can review.</p>
              </div>

              <div className="web-composer">
                <div className="field web-field">
                  <label htmlFor="web-url">URL</label>
                  <input
                    id="web-url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com/market-report"
                    disabled={phase === 'importing'}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') importDraft()
                    }}
                  />
                </div>

                <div className="field web-field">
                  <label htmlFor="web-title">Title (optional)</label>
                  <input
                    id="web-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Market report"
                    disabled={phase === 'importing'}
                  />
                </div>

                <div className="field web-field">
                  <label htmlFor="web-goal">Research goal</label>
                  <textarea
                    id="web-goal"
                    rows={3}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="What should this source help answer?"
                    disabled={phase === 'importing'}
                  />
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!url.trim() || phase === 'importing'}
                  onClick={importDraft}
                >
                  {phase === 'importing' ? (
                    <>
                      <span className="web-btn-spin" aria-hidden />
                      Importing…
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} aria-hidden />
                      Import as draft
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </section>

        <aside className="web-info" aria-labelledby="web-info-heading">
          <div className="web-info-head">
            <h2 id="web-info-heading">What happens</h2>
            <p>URL → publishable draft</p>
          </div>

          <ol className="web-info-rail" aria-label="Import steps">
            {INFO_STEPS.map((step, index) => {
              const Icon = step.icon
              return (
                <Fragment key={step.title}>
                  <li className="web-info-stage">
                    <span className="web-info-node" aria-hidden>
                      <Icon size={15} strokeWidth={2.1} />
                    </span>
                    <span className="web-info-copy">
                      <span className="web-info-label">{step.title}</span>
                      <span className="web-info-hint">{step.copy}</span>
                    </span>
                  </li>
                  {index < INFO_STEPS.length - 1 && (
                    <span className="web-info-link" aria-hidden />
                  )}
                </Fragment>
              )
            })}
          </ol>

          <p className="web-info-note">
            Prototype note: crawling isn’t wired yet — drafts use the URL and research goal.
          </p>
        </aside>
      </div>
    </div>
  )
}
