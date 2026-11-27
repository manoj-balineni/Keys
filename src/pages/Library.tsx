import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  ChevronRight,
  FileText,
  Filter,
  Globe2,
  LayoutGrid,
  List,
  Search,
  Sparkles,
  Tag,
  X,
} from 'lucide-react'
import { libraryDocuments, type LibraryDoc } from '../data/mock'

type GroupBy = 'year' | 'brand' | 'type' | 'category'
type LayoutMode = 'cards' | 'list'

type Chip = { left: number; width: number; ready: boolean }

const GROUP_OPTIONS: { id: GroupBy; label: string; icon: typeof Calendar }[] = [
  { id: 'year', label: 'Year', icon: Calendar },
  { id: 'brand', label: 'Brand', icon: Tag },
  { id: 'type', label: 'Type', icon: FileText },
  { id: 'category', label: 'Category', icon: LayoutGrid },
]

function groupKey(doc: LibraryDoc, by: GroupBy) {
  if (by === 'year') return doc.year || 'Not set'
  if (by === 'brand') return doc.brand || 'Not set'
  if (by === 'type') return doc.type
  return doc.category || 'Not set'
}

function typeTone(type: LibraryDoc['type']) {
  switch (type) {
    case 'Interview':
      return 'interview'
    case 'Report':
      return 'report'
    case 'Study':
      return 'study'
    case 'Analysis':
      return 'analysis'
    default:
      return 'notes'
  }
}

export function LibraryPage() {
  const [query, setQuery] = useState('')
  const [groupBy, setGroupBy] = useState<GroupBy>('year')
  const [layout, setLayout] = useState<LayoutMode>('cards')
  const [activeGroup, setActiveGroup] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const groupRailRef = useRef<HTMLDivElement>(null)
  const groupBtnRefs = useRef<Map<GroupBy, HTMLButtonElement>>(new Map())
  const [chip, setChip] = useState<Chip>({ left: 0, width: 0, ready: false })
  const [chipTick, setChipTick] = useState(0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return libraryDocuments
    return libraryDocuments.filter((doc) => {
      const hay = [
        doc.title,
        doc.brand,
        doc.category,
        doc.type,
        doc.year,
        doc.country,
        doc.excerpt,
        ...doc.personas,
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [query])

  const groups = useMemo(() => {
    const map = new Map<string, LibraryDoc[]>()
    for (const doc of filtered) {
      const key = groupKey(doc, groupBy)
      const list = map.get(key) ?? []
      list.push(doc)
      map.set(key, list)
    }
    return [...map.entries()]
      .map(([name, docs]) => ({
        name,
        docs,
        count: docs.length,
        brands: [...new Set(docs.map((d) => d.brand).filter((b) => b && b !== '—'))].slice(0, 3),
        types: [...new Set(docs.map((d) => d.type))].slice(0, 3),
      }))
      .sort((a, b) => {
        if (a.name === 'Not set') return 1
        if (b.name === 'Not set') return -1
        return b.count - a.count || a.name.localeCompare(b.name)
      })
  }, [filtered, groupBy])

  const activeDocs = useMemo(() => {
    if (!activeGroup) return []
    return groups.find((g) => g.name === activeGroup)?.docs ?? []
  }, [activeGroup, groups])

  const selected = useMemo(
    () => filtered.find((d) => d.id === selectedId) ?? activeDocs.find((d) => d.id === selectedId) ?? null,
    [filtered, activeDocs, selectedId],
  )

  const total = libraryDocuments.length
  const visibleCount = activeGroup ? activeDocs.length : filtered.length

  const typeBreakdown = useMemo(() => {
    const source = activeGroup ? activeDocs : filtered
    const map = new Map<string, number>()
    for (const doc of source) map.set(doc.type, (map.get(doc.type) ?? 0) + 1)
    return [...map.entries()]
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
  }, [activeGroup, activeDocs, filtered])

  const recentDocs = useMemo(() => {
    return [...filtered]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 4)
  }, [filtered])

  const activeGroupMeta = useMemo(
    () => groups.find((g) => g.name === activeGroup) ?? null,
    [groups, activeGroup],
  )

  const updateChip = useCallback(() => {
    const btn = groupBtnRefs.current.get(groupBy)
    if (!btn) return
    setChip((prev) => ({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: prev.ready,
    }))
  }, [groupBy])

  useLayoutEffect(() => {
    setChipTick((t) => t + 1)
    updateChip()
    const id = requestAnimationFrame(() => {
      setChip((prev) => (prev.ready ? prev : { ...prev, ready: true }))
    })
    return () => cancelAnimationFrame(id)
  }, [updateChip, groupBy])

  useEffect(() => {
    const rail = groupRailRef.current
    if (!rail) return
    const ro = new ResizeObserver(() => updateChip())
    ro.observe(rail)
    for (const btn of groupBtnRefs.current.values()) ro.observe(btn)
    window.addEventListener('resize', updateChip)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateChip)
    }
  }, [updateChip])

  useEffect(() => {
    setActiveGroup(null)
    setSelectedId(null)
  }, [groupBy, query])

  const openGroup = (name: string) => {
    const docs = groups.find((g) => g.name === name)?.docs ?? []
    setActiveGroup(name)
    setSelectedId(docs[0]?.id ?? null)
  }

  const backToGroups = () => {
    setActiveGroup(null)
    setSelectedId(null)
  }

  return (
    <div className="panel library-panel">
      <header className="library-top">
        <div>
          <h1 className="page-title">Library</h1>
          <p className="page-sub">
            Published research that powers Insights — browse, filter, and open source detail.
          </p>
        </div>
        <div className="library-top-actions">
          <div className="library-search">
            <Search size={16} aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, brand, persona, country…"
              aria-label="Search library"
            />
            {query && (
              <button
                type="button"
                className="library-search-clear"
                aria-label="Clear search"
                onClick={() => setQuery('')}
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="library-pill" aria-live="polite">
            <span className="library-pill-icon" aria-hidden>
              <BookOpen size={15} strokeWidth={2.2} />
            </span>
            <div className="library-pill-copy">
              <strong>{total}</strong>
              <span>published</span>
            </div>
          </div>
        </div>
      </header>

      <div className="library-toolbar">
        <div ref={groupRailRef} className="library-group-rail" role="tablist" aria-label="Group by">
          <span
            className={`library-group-chip${chip.ready ? ' ready' : ''}`}
            style={{
              transform: `translate3d(${chip.left}px, 0, 0)`,
              width: chip.width,
            }}
            aria-hidden
          >
            <span key={chipTick} className="library-group-chip-sheen" />
          </span>
          {GROUP_OPTIONS.map((opt) => {
            const Icon = opt.icon
            const active = groupBy === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                ref={(el) => {
                  if (el) groupBtnRefs.current.set(opt.id, el)
                  else groupBtnRefs.current.delete(opt.id)
                }}
                className={`library-group-tab${active ? ' active' : ''}`}
                onClick={() => setGroupBy(opt.id)}
              >
                <Icon size={14} strokeWidth={2.1} aria-hidden />
                {opt.label}
              </button>
            )
          })}
        </div>

        <div className="library-toolbar-right">
          <span className="library-result-count">
            <Filter size={13} aria-hidden />
            {visibleCount} result{visibleCount === 1 ? '' : 's'}
          </span>
          <div className="library-layout-toggle" role="group" aria-label="Layout">
            <button
              type="button"
              className={layout === 'cards' ? 'active' : ''}
              aria-pressed={layout === 'cards'}
              aria-label="Card layout"
              onClick={() => setLayout('cards')}
            >
              <LayoutGrid size={15} />
            </button>
            <button
              type="button"
              className={layout === 'list' ? 'active' : ''}
              aria-pressed={layout === 'list'}
              aria-label="List layout"
              onClick={() => setLayout('list')}
            >
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      <div className={`library-split${selected ? ' has-detail' : ''}`}>
        <section className="library-browser" aria-label="Library browser">
          <div className="library-crumb">
            <button type="button" className={!activeGroup ? 'active' : ''} onClick={backToGroups}>
              All
            </button>
            <ChevronRight size={14} aria-hidden />
            <span>Grouped by {GROUP_OPTIONS.find((g) => g.id === groupBy)?.label}</span>
            {activeGroup && (
              <>
                <ChevronRight size={14} aria-hidden />
                <strong>{activeGroup}</strong>
              </>
            )}
          </div>

          {!activeGroup ? (
            groups.length === 0 ? (
              <div className="library-empty">
                <Sparkles size={20} aria-hidden />
                <p>No collections match that search.</p>
                <span>Try a brand, year, or persona keyword.</span>
              </div>
            ) : (
              <div className={`library-collections library-collections--${layout}`}>
                {groups.map((group) => (
                  <button
                    key={group.name}
                    type="button"
                    className="library-collection"
                    onClick={() => openGroup(group.name)}
                  >
                    <span className="library-collection-mark" aria-hidden>
                      <BookOpen size={18} strokeWidth={1.9} />
                    </span>
                    <span className="library-collection-copy">
                      <strong>{group.name}</strong>
                      <span>
                        {group.count} document{group.count === 1 ? '' : 's'}
                        {group.brands.length > 0 ? ` · ${group.brands.join(', ')}` : ''}
                      </span>
                    </span>
                    <span className="library-collection-meta">
                      {group.types.slice(0, 2).map((t) => (
                        <span key={t} className={`library-type-chip tone-${typeTone(t as LibraryDoc['type'])}`}>
                          {t}
                        </span>
                      ))}
                      <ChevronRight size={16} aria-hidden />
                    </span>
                  </button>
                ))}
              </div>
            )
          ) : (
            <div className="library-docs-pane">
              <button type="button" className="library-back" onClick={backToGroups}>
                <ArrowLeft size={15} aria-hidden />
                All collections
              </button>

              {activeDocs.length === 0 ? (
                <div className="library-empty">
                  <p>No documents in this collection.</p>
                </div>
              ) : (
                <ul className={`library-docs library-docs--${layout}`}>
                  {activeDocs.map((doc) => {
                    const active = selectedId === doc.id
                    return (
                      <li key={doc.id}>
                        <button
                          type="button"
                          className={`library-doc${active ? ' active' : ''}`}
                          onClick={() => setSelectedId(doc.id)}
                        >
                          <span className={`library-doc-mark tone-${typeTone(doc.type)}`} aria-hidden>
                            <FileText size={16} strokeWidth={2} />
                          </span>
                          <span className="library-doc-copy">
                            <strong>{doc.title}</strong>
                            <span>
                              {doc.type} · {doc.brand} · {doc.country}
                            </span>
                          </span>
                          <span className="library-doc-year">{doc.year}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )}
        </section>

        <aside className="library-detail" aria-label="Document detail">
          {selected ? (
            <div className="library-detail-body" key={selected.id}>
              <div className="library-detail-head">
                <span className={`library-doc-mark tone-${typeTone(selected.type)}`} aria-hidden>
                  <FileText size={18} strokeWidth={2} />
                </span>
                <div>
                  <p className="library-detail-kicker">{selected.type}</p>
                  <h2>{selected.title}</h2>
                </div>
              </div>

              <div className="library-preview" aria-label="Document preview">
                <div className="library-preview-sheet">
                  <span className="library-preview-badge">{selected.type}</span>
                  <p className="library-preview-title">{selected.title}</p>
                  <p className="library-preview-body">{selected.excerpt}</p>
                  <div className="library-preview-lines" aria-hidden>
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>

              <dl className="library-meta-grid">
                <div>
                  <dt>Year</dt>
                  <dd>{selected.year}</dd>
                </div>
                <div>
                  <dt>Brand</dt>
                  <dd>{selected.brand}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{selected.category}</dd>
                </div>
                <div>
                  <dt>Country</dt>
                  <dd>
                    <Globe2 size={13} aria-hidden />
                    {selected.country}
                  </dd>
                </div>
                <div className="library-meta-span">
                  <dt>Personas</dt>
                  <dd>
                    {selected.personas.length === 0
                      ? '—'
                      : selected.personas.map((p) => (
                          <span key={p} className="library-persona-chip">
                            {p}
                          </span>
                        ))}
                  </dd>
                </div>
                <div className="library-meta-span">
                  <dt>Updated</dt>
                  <dd>{selected.updatedAt}</dd>
                </div>
              </dl>

              <div className="library-detail-foot">
                <p>
                  <Sparkles size={14} aria-hidden />
                  Available to Insights chat, news, and dashboards.
                </p>
              </div>
            </div>
          ) : activeGroup && activeGroupMeta ? (
            <div className="library-detail-body library-detail-body--overview" key={`group-${activeGroup}`}>
              <div className="library-overview-head">
                <span className="library-collection-mark" aria-hidden>
                  <BookOpen size={18} strokeWidth={1.9} />
                </span>
                <div>
                  <p className="library-detail-kicker">Collection</p>
                  <h2>{activeGroupMeta.name}</h2>
                  <p className="library-overview-sub">
                    {activeGroupMeta.count} document{activeGroupMeta.count === 1 ? '' : 's'} in this{' '}
                    {GROUP_OPTIONS.find((g) => g.id === groupBy)?.label.toLowerCase()} group.
                  </p>
                </div>
              </div>

              <div className="library-stat-row">
                {typeBreakdown.map((row) => (
                  <div key={row.label} className="library-stat">
                    <strong>{row.count}</strong>
                    <span>{row.label}</span>
                  </div>
                ))}
              </div>

              {activeGroupMeta.brands.length > 0 && (
                <div className="library-overview-block">
                  <p className="library-overview-label">Brands in view</p>
                  <div className="library-chip-row">
                    {activeGroupMeta.brands.map((brand) => (
                      <span key={brand} className="library-persona-chip">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="library-overview-block">
                <p className="library-overview-label">Pick a document</p>
                <ul className="library-quick-list">
                  {activeDocs.slice(0, 5).map((doc) => (
                    <li key={doc.id}>
                      <button type="button" onClick={() => setSelectedId(doc.id)}>
                        <span className={`library-doc-mark tone-${typeTone(doc.type)}`} aria-hidden>
                          <FileText size={14} strokeWidth={2} />
                        </span>
                        <span>
                          <strong>{doc.title}</strong>
                          <em>
                            {doc.brand} · {doc.country}
                          </em>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="library-detail-body library-detail-body--overview">
              <div className="library-overview-head">
                <span className="library-collection-mark" aria-hidden>
                  <Sparkles size={18} strokeWidth={1.9} />
                </span>
                <div>
                  <p className="library-detail-kicker">Library pulse</p>
                  <h2>Ready for Insights</h2>
                  <p className="library-overview-sub">
                    {filtered.length} document{filtered.length === 1 ? '' : 's'} in the current view —
                    open a collection to preview source detail.
                  </p>
                </div>
              </div>

              <div className="library-stat-row">
                {typeBreakdown.slice(0, 4).map((row) => (
                  <div key={row.label} className="library-stat">
                    <strong>{row.count}</strong>
                    <span>{row.label}</span>
                  </div>
                ))}
              </div>

              <div className="library-overview-block">
                <p className="library-overview-label">Largest collections</p>
                <ul className="library-quick-list">
                  {groups.slice(0, 4).map((group) => (
                    <li key={group.name}>
                      <button type="button" onClick={() => openGroup(group.name)}>
                        <span className="library-doc-mark" aria-hidden>
                          <BookOpen size={14} strokeWidth={2} />
                        </span>
                        <span>
                          <strong>{group.name}</strong>
                          <em>
                            {group.count} doc{group.count === 1 ? '' : 's'}
                            {group.brands[0] ? ` · ${group.brands[0]}` : ''}
                          </em>
                        </span>
                        <ChevronRight size={14} aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="library-overview-block">
                <p className="library-overview-label">Recently updated</p>
                <ul className="library-quick-list">
                  {recentDocs.map((doc) => (
                    <li key={doc.id}>
                      <button
                        type="button"
                        onClick={() => {
                          openGroup(groupKey(doc, groupBy))
                          setSelectedId(doc.id)
                        }}
                      >
                        <span className={`library-doc-mark tone-${typeTone(doc.type)}`} aria-hidden>
                          <FileText size={14} strokeWidth={2} />
                        </span>
                        <span>
                          <strong>{doc.title}</strong>
                          <em>{doc.updatedAt}</em>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="library-detail-foot">
                <p>
                  <Sparkles size={14} aria-hidden />
                  Metadata here is what Insights uses to answer questions.
                </p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
