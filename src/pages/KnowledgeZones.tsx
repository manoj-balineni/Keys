import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  ArrowRight,
  Flame,
  Layers3,
  Search,
  Sparkles,
  Tag,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { knowledgeZones, type KnowledgeZone } from '../data/mock'

type ZoneType = 'All' | KnowledgeZone['type']
type Chip = { left: number; width: number; ready: boolean }

const TYPE_TABS: { id: ZoneType; label: string; icon: LucideIcon }[] = [
  { id: 'All', label: 'All', icon: Layers3 },
  { id: 'CATEGORY', label: 'Category', icon: Layers3 },
  { id: 'BRAND', label: 'Brand', icon: Tag },
  { id: 'HOT TOPIC', label: 'Hot topic', icon: Flame },
]

function typeClass(type: KnowledgeZone['type']) {
  if (type === 'CATEGORY') return 'category'
  if (type === 'BRAND') return 'brand'
  return 'topic'
}

export function KnowledgeZonesPage() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState<ZoneType>('All')
  const [openedId, setOpenedId] = useState<string | null>(null)

  const railRef = useRef<HTMLDivElement>(null)
  const btnRefs = useRef<Map<ZoneType, HTMLButtonElement>>(new Map())
  const [chip, setChip] = useState<Chip>({ left: 0, width: 0, ready: false })
  const [chipTick, setChipTick] = useState(0)

  const zones = useMemo(() => {
    const q = query.trim().toLowerCase()
    return knowledgeZones.filter((z) => {
      const matchesType = type === 'All' || z.type === type
      const matchesQuery =
        !q ||
        z.title.toLowerCase().includes(q) ||
        z.description.toLowerCase().includes(q) ||
        z.tags.some((t) => t.toLowerCase().includes(q))
      return matchesType && matchesQuery
    })
  }, [query, type])

  const counts = useMemo(() => {
    const base = { All: knowledgeZones.length, CATEGORY: 0, BRAND: 0, 'HOT TOPIC': 0 }
    for (const z of knowledgeZones) base[z.type] += 1
    return base
  }, [])

  const opened = zones.find((z) => z.id === openedId) ?? null

  const updateChip = useCallback(() => {
    const btn = btnRefs.current.get(type)
    if (!btn) return
    setChip((prev) => ({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: prev.ready,
    }))
  }, [type])

  useLayoutEffect(() => {
    setChipTick((t) => t + 1)
    updateChip()
    const id = requestAnimationFrame(() => {
      setChip((prev) => (prev.ready ? prev : { ...prev, ready: true }))
    })
    return () => cancelAnimationFrame(id)
  }, [updateChip, type])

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

  useEffect(() => {
    setOpenedId(null)
  }, [type, query])

  return (
    <div className="panel zones-panel">
      <header className="zones-top">
        <div>
          <h1 className="page-title">Knowledge Zones</h1>
          <p className="page-sub">
            Curated mini-sites that pull together everything known about a topic.
          </p>
        </div>
        <div className="zones-top-actions">
          <div className="zones-search">
            <Search size={16} aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search zones…"
              aria-label="Search knowledge zones"
            />
            {query && (
              <button
                type="button"
                className="zones-search-clear"
                aria-label="Clear search"
                onClick={() => setQuery('')}
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="zones-pill" aria-live="polite">
            <span className="zones-pill-icon" aria-hidden>
              <Sparkles size={15} strokeWidth={2.2} />
            </span>
            <div className="zones-pill-copy">
              <strong>{zones.length}</strong>
              <span>zones</span>
            </div>
          </div>
        </div>
      </header>

      <div
        ref={railRef}
        className="zones-type-rail"
        role="tablist"
        aria-label="Zone types"
      >
        <span
          className={`zones-type-chip${chip.ready ? ' ready' : ''}`}
          style={{
            transform: `translate3d(${chip.left}px, 0, 0)`,
            width: chip.width,
          }}
          aria-hidden
        >
          <span key={chipTick} className="zones-type-chip-sheen" />
        </span>
        {TYPE_TABS.map((tab) => {
          const Icon = tab.icon
          const active = type === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              ref={(el) => {
                if (el) btnRefs.current.set(tab.id, el)
                else btnRefs.current.delete(tab.id)
              }}
              className={`zones-type-tab${active ? ' active' : ''}`}
              onClick={() => setType(tab.id)}
            >
              <Icon size={14} strokeWidth={2.1} aria-hidden />
              {tab.label}
              <span className="zones-type-count">{counts[tab.id]}</span>
            </button>
          )
        })}
      </div>

      <div className={`zones-split${opened ? ' has-detail' : ''}`}>
        <section className="zones-browser" aria-label="Knowledge zones">
          {zones.length === 0 ? (
            <div className="zones-empty">
              <Sparkles size={20} aria-hidden />
              <p>No zones match</p>
              <span>Try another type or clear the search.</span>
            </div>
          ) : (
            <div className="zones-grid">
              {zones.map((zone) => {
                const active = openedId === zone.id
                return (
                  <article
                    key={zone.id}
                    className={`zones-card tone-${typeClass(zone.type)}${active ? ' active' : ''}`}
                  >
                    <div className="zones-card-glow" aria-hidden />
                    <div className="zones-card-top">
                      <span className="zones-card-type">{zone.type}</span>
                      <span className="zones-card-files">
                        {zone.files} file{zone.files === 1 ? '' : 's'}
                      </span>
                    </div>
                    <h3>{zone.title}</h3>
                    <p>{zone.description}</p>
                    <div className="zones-card-tags">
                      {zone.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="zones-card-foot">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setOpenedId(zone.id)}
                      >
                        Open zone
                        <ArrowRight size={15} aria-hidden />
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        {opened && (
          <aside className="zones-detail" aria-label={`${opened.title} zone`}>
            <div className="zones-detail-body" key={opened.id}>
              <div className={`zones-detail-banner tone-${typeClass(opened.type)}`}>
                <span>{opened.type}</span>
                <button
                  type="button"
                  className="zones-detail-close"
                  aria-label="Close zone detail"
                  onClick={() => setOpenedId(null)}
                >
                  <X size={15} />
                </button>
              </div>
              <div className="zones-detail-content">
                <h2>{opened.title}</h2>
                <p>{opened.description}</p>
                <div className="zones-card-tags">
                  {opened.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="zones-detail-stats">
                  <div>
                    <strong>{opened.files}</strong>
                    <span>Research files</span>
                  </div>
                  <div>
                    <strong>{opened.tags.length}</strong>
                    <span>Focus tags</span>
                  </div>
                </div>
                <p className="zones-detail-note">
                  <Sparkles size={14} aria-hidden />
                  Pulls matching Library documents into one place for Insights.
                </p>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
