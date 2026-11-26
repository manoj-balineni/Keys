import { useMemo, useRef, useState } from 'react'
import { FileUp, Lock } from 'lucide-react'
import type { Draft } from '../data/mock'

type Filter = 'all' | 'in_progress' | 'ready' | 'failed'

export function FilesPage() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [drafts, setDrafts] = useState<Draft[]>([])
  const [filter, setFilter] = useState<Filter>('all')
  const [dragover, setDragover] = useState(false)

  const counts = useMemo(
    () => ({
      all: drafts.length,
      in_progress: drafts.filter((d) => d.status === 'in_progress').length,
      ready: drafts.filter((d) => d.status === 'ready').length,
      failed: drafts.filter((d) => d.status === 'failed').length,
    }),
    [drafts],
  )

  const visible = drafts.filter((d) => (filter === 'all' ? true : d.status === filter))

  const addFiles = (files: FileList | null) => {
    if (!files?.length) return
    const next: Draft[] = Array.from(files).map((file, i) => ({
      id: `${Date.now()}-${i}`,
      name: file.name,
      status: 'in_progress' as const,
      createdAt: new Date().toISOString(),
    }))
    setDrafts((prev) => [...next, ...prev])

    next.forEach((draft, idx) => {
      window.setTimeout(() => {
        setDrafts((prev) =>
          prev.map((d) =>
            d.id === draft.id
              ? { ...d, status: Math.random() > 0.12 ? 'ready' : 'failed' }
              : d,
          ),
        )
      }, 900 + idx * 400)
    })
  }

  return (
    <div className="panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Files</h1>
          <p className="page-sub">
            Add research files as drafts, review the metadata the AI assistant suggests, then publish.
          </p>
        </div>
      </div>

      <div
        className={`upload-zone${dragover ? ' dragover' : ''}`}
        onDragOver={(e) => {
          e.preventDefault()
          setDragover(true)
        }}
        onDragLeave={() => setDragover(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragover(false)
          addFiles(e.dataTransfer.files)
        }}
      >
        <button type="button" className="btn btn-outline" onClick={() => inputRef.current?.click()}>
          <FileUp size={16} />
          Select files
        </button>
        <p className="muted" style={{ marginTop: 12 }}>
          or drag and drop them here · PDF, PPTX, DOCX, TXT, MD
        </p>
        <input
          ref={inputRef}
          className="sr-only"
          type="file"
          multiple
          accept=".pdf,.pptx,.docx,.txt,.md"
          onChange={(e) => {
            addFiles(e.target.files)
            e.currentTarget.value = ''
          }}
        />
      </div>

      <div className="grid-2">
        <section className="section-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <h3>Drafts</h3>
            <span className="muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem' }}>
              <Lock size={14} /> Only you can see these
            </span>
          </div>

          <div className="pill-row">
            {(
              [
                ['all', 'All'],
                ['in_progress', 'In progress'],
                ['ready', 'Ready'],
                ['failed', 'Failed'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`pill${filter === key ? ' active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {label} {counts[key]}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="empty">No drafts yet — add files above.</p>
          ) : (
            <div>
              {visible.map((draft) => (
                <div key={draft.id} className="draft-item">
                  <div>
                    <strong>{draft.name}</strong>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>
                      {draft.status === 'in_progress'
                        ? 'AI is reading and suggesting metadata…'
                        : draft.status === 'ready'
                          ? 'Ready to review and publish'
                          : 'Processing failed — try again'}
                    </div>
                  </div>
                  <span
                    className={`status ${
                      draft.status === 'ready'
                        ? 'ready'
                        : draft.status === 'failed'
                          ? 'failed'
                          : 'progress'
                    }`}
                  >
                    {draft.status === 'in_progress' ? 'In progress' : draft.status === 'ready' ? 'Ready' : 'Failed'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <aside className="section-card">
          <h3>How this works</h3>
          <ol className="steps">
            <li>
              <span className="step-num">1</span>
              <span>Add files above — each one becomes a draft.</span>
            </li>
            <li>
              <span className="step-num">2</span>
              <span>The AI assistant reads it and suggests metadata.</span>
            </li>
            <li>
              <span className="step-num">3</span>
              <span>Review the metadata and choose a PII removal level.</span>
            </li>
            <li>
              <span className="step-num">4</span>
              <span>Publish to the Library.</span>
            </li>
          </ol>
        </aside>
      </div>
    </div>
  )
}
