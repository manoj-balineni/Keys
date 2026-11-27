import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  Check,
  Copy,
  Link2,
  Mail,
  Plus,
  Rss,
  Share2,
  Sparkles,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Channel = 'sharepoint' | 'email' | 'rss'

type ConnItem = {
  id: string
  channel: Channel
  title: string
  detail: string
}

type Chip = { left: number; width: number; ready: boolean }

const CHANNELS: {
  id: Channel
  label: string
  hint: string
  lead: string
  cta: string
  icon: LucideIcon
}[] = [
  {
    id: 'sharepoint',
    label: 'SharePoint',
    hint: 'Pull docs from a site',
    lead: 'Paste a site URL — Keys watches it and opens new research as private drafts.',
    cta: 'Connect site',
    icon: Share2,
  },
  {
    id: 'email',
    label: 'Email',
    hint: 'Forward reports in',
    lead: 'Generate a private address, forward PDFs and reports, and watch them land as drafts.',
    cta: 'Generate address',
    icon: Mail,
  },
  {
    id: 'rss',
    label: 'Website',
    hint: 'Follow an RSS feed',
    lead: 'Follow a feed URL — fresh articles stream in automatically as draft research.',
    cta: 'Connect feed',
    icon: Rss,
  },
]

function uid() {
  return `conn-${Math.random().toString(36).slice(2, 9)}`
}

function shortHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url.replace(/^https?:\/\//, '').split('/')[0] || url
  }
}

export function ConnectionsPage() {
  const [channel, setChannel] = useState<Channel>('sharepoint')
  const [sharePoint, setSharePoint] = useState('')
  const [feed, setFeed] = useState('')
  const [emailAddress, setEmailAddress] = useState<string | null>(null)
  const [items, setItems] = useState<ConnItem[]>([])
  const [notice, setNotice] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [justAdded, setJustAdded] = useState<string | null>(null)

  const railRef = useRef<HTMLDivElement>(null)
  const btnRefs = useRef<Map<Channel, HTMLButtonElement>>(new Map())
  const [chip, setChip] = useState<Chip>({ left: 0, width: 0, ready: false })
  const [chipTick, setChipTick] = useState(0)
  const noticeTimer = useRef<number | null>(null)

  const counts = useMemo(() => {
    const base = { sharepoint: 0, email: 0, rss: 0 }
    for (const item of items) base[item.channel] += 1
    return base
  }, [items])

  const total = items.length
  const activeMeta = CHANNELS.find((c) => c.id === channel)!
  const ActiveIcon = activeMeta.icon

  const flash = useCallback((msg: string) => {
    setNotice(msg)
    if (noticeTimer.current) window.clearTimeout(noticeTimer.current)
    noticeTimer.current = window.setTimeout(() => setNotice(null), 2600)
  }, [])

  useEffect(() => {
    return () => {
      if (noticeTimer.current) window.clearTimeout(noticeTimer.current)
    }
  }, [])

  const updateChip = useCallback(() => {
    const btn = btnRefs.current.get(channel)
    if (!btn) return
    setChip((prev) => ({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: prev.ready,
    }))
  }, [channel])

  useLayoutEffect(() => {
    setChipTick((t) => t + 1)
    updateChip()
    const id = requestAnimationFrame(() => {
      setChip((prev) => (prev.ready ? prev : { ...prev, ready: true }))
    })
    return () => cancelAnimationFrame(id)
  }, [updateChip, channel])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    const ro = new ResizeObserver(() => updateChip())
    ro.observe(rail)
    for (const btn of btnRefs.current.values()) ro.observe(btn)
    window.addEventListener('resize', updateChip)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateChip)
    }
  }, [updateChip])

  const addItem = (item: ConnItem, msg: string) => {
    setItems((list) => [item, ...list])
    setJustAdded(item.id)
    window.setTimeout(() => setJustAdded((id) => (id === item.id ? null : id)), 900)
    flash(msg)
  }

  const removeItem = (id: string) => {
    setItems((list) => list.filter((i) => i.id !== id))
  }

  const connectSharePoint = () => {
    const url = sharePoint.trim()
    if (!url) return
    addItem(
      {
        id: uid(),
        channel: 'sharepoint',
        title: shortHost(url),
        detail: url,
      },
      'SharePoint site connected.',
    )
    setSharePoint('')
  }

  const connectFeed = () => {
    const url = feed.trim()
    if (!url) return
    addItem(
      {
        id: uid(),
        channel: 'rss',
        title: shortHost(url),
        detail: url,
      },
      'RSS feed connected.',
    )
    setFeed('')
  }

  const generateEmail = () => {
    const addr = `upload-${Math.random().toString(36).slice(2, 8)}@keys.local`
    setEmailAddress(addr)
    addItem(
      {
        id: uid(),
        channel: 'email',
        title: 'Upload address',
        detail: addr,
      },
      'Upload address ready.',
    )
  }

  const copyEmail = async () => {
    if (!emailAddress) return
    try {
      await navigator.clipboard.writeText(emailAddress)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      flash('Could not copy — select the address manually.')
    }
  }

  const filteredLive = items.filter((i) => i.channel === channel)

  return (
    <div className="panel connections-panel">
      <header className="connections-top">
        <div>
          <h1 className="page-title">Connections</h1>
          <p className="page-sub">
            Bring research in automatically from SharePoint, email, or an RSS feed.
          </p>
        </div>
        <div className="connections-total" aria-live="polite">
          <span className="connections-total-icon" aria-hidden>
            <Link2 size={15} strokeWidth={2.2} />
          </span>
          <div className="connections-total-copy">
            <strong>{total}</strong>
            <span>live source{total === 1 ? '' : 's'}</span>
          </div>
        </div>
      </header>

      <div
        ref={railRef}
        className="connections-channel-rail"
        role="tablist"
        aria-label="Connection channels"
      >
        <span
          className={`connections-channel-chip${chip.ready ? ' ready' : ''}`}
          style={{
            transform: `translate3d(${chip.left}px, 0, 0)`,
            width: chip.width,
          }}
          aria-hidden
        >
          <span key={chipTick} className="connections-channel-chip-sheen" />
        </span>
        {CHANNELS.map((c) => {
          const Icon = c.icon
          const active = channel === c.id
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              ref={(el) => {
                if (el) btnRefs.current.set(c.id, el)
                else btnRefs.current.delete(c.id)
              }}
              className={`connections-channel-tab${active ? ' active' : ''}`}
              onClick={() => setChannel(c.id)}
            >
              <span className="connections-channel-icon" aria-hidden>
                <Icon size={16} strokeWidth={2.1} />
              </span>
              <span className="connections-channel-copy">
                <span className="connections-channel-label">{c.label}</span>
                <span className="connections-channel-hint">{c.hint}</span>
              </span>
              <span className="connections-channel-count">{counts[c.id]}</span>
            </button>
          )
        })}
      </div>

      <div className="connections-split">
        <section
          className={`connections-stage connections-stage--${channel}`}
          aria-label={`${activeMeta.label} setup`}
          key={channel}
        >
          <div className="connections-stage-glow" aria-hidden />

          <div className="connections-stage-core">
            <span className="connections-stage-mark" aria-hidden>
              <ActiveIcon size={22} strokeWidth={1.9} />
            </span>

            <div className="connections-stage-copy">
              <h2>{activeMeta.label}</h2>
              <p className="connections-stage-lead">{activeMeta.lead}</p>
            </div>

            {channel === 'sharepoint' && (
              <div className="connections-composer">
                <div className="field connections-field">
                  <label htmlFor="sp-url">Site URL</label>
                  <input
                    id="sp-url"
                    value={sharePoint}
                    onChange={(e) => setSharePoint(e.target.value)}
                    placeholder="https://bayergroup.sharepoint.com/sites/..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') connectSharePoint()
                    }}
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!sharePoint.trim()}
                  onClick={connectSharePoint}
                >
                  <Plus size={16} aria-hidden />
                  {activeMeta.cta}
                </button>
              </div>
            )}

            {channel === 'email' && (
              <div className="connections-composer connections-composer--email">
                {emailAddress ? (
                  <div className="connections-email-card">
                    <p className="connections-email-kicker">Forward research to</p>
                    <code className="connections-email-addr">{emailAddress}</code>
                    <div className="connections-email-actions">
                      <button type="button" className="btn btn-nav" onClick={copyEmail}>
                        {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
                        {copied ? 'Copied' : 'Copy address'}
                      </button>
                      <button type="button" className="btn btn-ghost" onClick={generateEmail}>
                        Generate another
                      </button>
                    </div>
                  </div>
                ) : (
                  <button type="button" className="btn btn-primary" onClick={generateEmail}>
                    <Sparkles size={16} aria-hidden />
                    Generate my upload address
                  </button>
                )}
              </div>
            )}

            {channel === 'rss' && (
              <div className="connections-composer">
                <div className="field connections-field">
                  <label htmlFor="rss-url">Feed URL</label>
                  <input
                    id="rss-url"
                    value={feed}
                    onChange={(e) => setFeed(e.target.value)}
                    placeholder="https://example.com/feed.xml"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') connectFeed()
                    }}
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!feed.trim()}
                  onClick={connectFeed}
                >
                  <Plus size={16} aria-hidden />
                  {activeMeta.cta}
                </button>
              </div>
            )}
          </div>
        </section>

        <aside className="connections-live" aria-labelledby="connections-live-heading">
          <div className="connections-live-head">
            <div>
              <h2 id="connections-live-heading">Live</h2>
              <p>
                {filteredLive.length} {activeMeta.label.toLowerCase()}
                {filteredLive.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>

          {filteredLive.length === 0 ? (
            <div className="connections-live-empty">
              <span className="connections-live-empty-mark" aria-hidden>
                <ActiveIcon size={18} strokeWidth={1.9} />
              </span>
              <p>No {activeMeta.label.toLowerCase()} sources yet.</p>
              <span>Connect one on the left — it shows up here.</span>
            </div>
          ) : (
            <ul className="connections-live-list">
              {filteredLive.map((item) => (
                <li
                  key={item.id}
                  className={`connections-live-item${justAdded === item.id ? ' is-new' : ''}`}
                >
                  <span className="connections-live-item-icon" aria-hidden>
                    <ActiveIcon size={15} strokeWidth={2.1} />
                  </span>
                  <div className="connections-live-item-copy">
                    <strong>{item.title}</strong>
                    <span title={item.detail}>{item.detail}</span>
                  </div>
                  <button
                    type="button"
                    className="connections-live-remove"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => removeItem(item.id)}
                  >
                    <X size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>

      {notice && (
        <div className="connections-toast" role="status">
          <Check size={15} aria-hidden />
          {notice}
        </div>
      )}
    </div>
  )
}
