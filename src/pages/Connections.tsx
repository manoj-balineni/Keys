import { useState } from 'react'

export function ConnectionsPage() {
  const [sharePoint, setSharePoint] = useState('')
  const [feed, setFeed] = useState('')
  const [counts, setCounts] = useState({ sharepoint: 0, email: 0, rss: 0 })
  const [emailAddress, setEmailAddress] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const flash = (msg: string) => {
    setNotice(msg)
    window.setTimeout(() => setNotice(null), 2800)
  }

  return (
    <div className="panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Connections</h1>
          <p className="page-sub">
            Bring research in automatically from SharePoint, a forwarding address or an RSS feed.
          </p>
        </div>
      </div>

      {notice && <div className="alert" style={{ marginBottom: 16 }}>{notice}</div>}

      <div className="stack">
        <section className="conn-card">
          <h3>
            SharePoint <span className="badge">{counts.sharepoint}</span>
          </h3>
          <p className="muted">Connect a site and Keys pulls new research documents from it.</p>
          <div className="field-row" style={{ marginTop: 12 }}>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="sp">Site URL</label>
              <input
                id="sp"
                value={sharePoint}
                onChange={(e) => setSharePoint(e.target.value)}
                placeholder="https://bayergroup.sharepoint.com/sites/..."
              />
            </div>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!sharePoint.trim()}
              onClick={() => {
                setCounts((c) => ({ ...c, sharepoint: c.sharepoint + 1 }))
                setSharePoint('')
                flash('SharePoint site connected as a draft source.')
              }}
            >
              Connect site
            </button>
          </div>
        </section>

        <section className="conn-card">
          <h3>
            Email <span className="badge">{counts.email}</span>
          </h3>
          <p className="muted">Generate an address and forward reports to it — they arrive as drafts.</p>
          <div style={{ marginTop: 12 }}>
            {emailAddress ? (
              <div className="alert">
                Forward research to <strong>{emailAddress}</strong>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const addr = `upload-${Math.random().toString(36).slice(2, 8)}@keys.local`
                  setEmailAddress(addr)
                  setCounts((c) => ({ ...c, email: c.email + 1 }))
                  flash('Upload address generated.')
                }}
              >
                Generate my upload address
              </button>
            )}
          </div>
        </section>

        <section className="conn-card">
          <h3>
            Website (RSS) <span className="badge">{counts.rss}</span>
          </h3>
          <p className="muted">Follow a site’s feed and bring new articles in automatically.</p>
          <div className="field-row" style={{ marginTop: 12 }}>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="rss">Feed URL</label>
              <input
                id="rss"
                value={feed}
                onChange={(e) => setFeed(e.target.value)}
                placeholder="https://example.com/feed.xml"
              />
            </div>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!feed.trim()}
              onClick={() => {
                setCounts((c) => ({ ...c, rss: c.rss + 1 }))
                setFeed('')
                flash('RSS feed connected.')
              }}
            >
              Connect feed
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
