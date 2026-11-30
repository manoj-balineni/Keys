import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type AnimationEvent as ReactAnimationEvent,
  type CSSProperties,
  type DragEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  FileCode2,
  FileText,
  FileType2,
  FileUp,
  FileWarning,
  Lock,
  MessageSquare,
  Presentation,
  Search,
  Send,
  Shield,
  Sparkles,
  Tags,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Draft } from '../data/mock'

const KEY_DOCS = [
  { label: 'PDF', x: '-168px', y: '-28px', rot: -16, delay: '0s', dur: '8.8s' },
  { label: 'DOCX', x: '172px', y: '-18px', rot: 13, delay: '2.2s', dur: '9.2s' },
  { label: 'PPTX', x: '-148px', y: '78px', rot: 9, delay: '4.4s', dur: '9s' },
  { label: 'MD', x: '152px', y: '86px', rot: -11, delay: '6.5s', dur: '9.4s' },
] as const

const KEY_SPARKS = [
  { x: '-62px', y: '-48px', delay: '0.2s', dur: '3.8s' },
  { x: '58px', y: '-42px', delay: '0.9s', dur: '4.2s' },
  { x: '-48px', y: '36px', delay: '1.5s', dur: '3.6s' },
  { x: '52px', y: '44px', delay: '2.1s', dur: '4s' },
  { x: '-18px', y: '-68px', delay: '0.5s', dur: '3.4s' },
  { x: '22px', y: '62px', delay: '1.8s', dur: '3.9s' },
] as const

type Filter = 'all' | 'in_progress' | 'ready' | 'failed'
type ReviewStep = 'metadata' | 'transcript' | 'publish'

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ready', label: 'Ready' },
  { key: 'failed', label: 'Failed' },
]

const REVIEW_STEPS: { id: ReviewStep; label: string; icon: typeof Tags }[] = [
  { id: 'metadata', label: 'Metadata', icon: Tags },
  { id: 'transcript', label: 'Transcript', icon: FileText },
  { id: 'publish', label: 'Publish', icon: Send },
]

const DOC_TYPES = ['Report', 'Presentation', 'Interview', 'Notes', 'Other'] as const

const META_COUNTRIES = [
  { name: 'United States', flag: '🇺🇸' },
  { name: 'United Kingdom', flag: '🇬🇧' },
  { name: 'Canada', flag: '🇨🇦' },
  { name: 'India', flag: '🇮🇳' },
  { name: 'Germany', flag: '🇩🇪' },
  { name: 'France', flag: '🇫🇷' },
  { name: 'Australia', flag: '🇦🇺' },
  { name: 'Singapore', flag: '🇸🇬' },
  { name: 'Japan', flag: '🇯🇵' },
  { name: 'Brazil', flag: '🇧🇷' },
  { name: 'Netherlands', flag: '🇳🇱' },
  { name: 'Spain', flag: '🇪🇸' },
  { name: 'Italy', flag: '🇮🇹' },
  { name: 'Mexico', flag: '🇲🇽' },
  { name: 'South Korea', flag: '🇰🇷' },
  { name: 'Sweden', flag: '🇸🇪' },
  { name: 'Switzerland', flag: '🇨🇭' },
  { name: 'United Arab Emirates', flag: '🇦🇪' },
  { name: 'South Africa', flag: '🇿🇦' },
  { name: 'New Zealand', flag: '🇳🇿' },
  { name: 'Other', flag: '🌐' },
] as const

type MetaCountry = (typeof META_COUNTRIES)[number]

function CountrySelect({
  id,
  value,
  onChange,
}: {
  id: string
  value: string
  onChange: (value: string) => void
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const selected = META_COUNTRIES.find((c) => c.name === value) ?? null
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return META_COUNTRIES
    return META_COUNTRIES.filter((c) => c.name.toLowerCase().includes(q))
  }, [query])

  useEffect(() => {
    if (!open) return
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActiveIndex(0)
    requestAnimationFrame(() => searchRef.current?.focus())
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const pick = (country: MetaCountry) => {
    onChange(country.name)
    setOpen(false)
  }

  return (
    <div className={`country-select${open ? ' open' : ''}`} ref={rootRef}>
      <button
        type="button"
        id={id}
        className="country-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {selected ? (
          <span className="country-select-value">
            <span className="country-select-flag" aria-hidden>
              {selected.flag}
            </span>
            <span>{selected.name}</span>
          </span>
        ) : (
          <span className="country-select-placeholder">Select country</span>
        )}
        <ChevronDown size={16} className="country-select-chevron" aria-hidden />
      </button>

      {open && (
        <div className="country-select-panel" role="presentation">
          <div className="country-select-search">
            <Search size={15} aria-hidden />
            <input
              ref={searchRef}
              type="search"
              value={query}
              placeholder="Search countries"
              aria-label="Search countries"
              autoComplete="off"
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault()
                  setActiveIndex((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)))
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault()
                  setActiveIndex((i) => Math.max(i - 1, 0))
                } else if (e.key === 'Enter') {
                  e.preventDefault()
                  const hit = filtered[activeIndex]
                  if (hit) pick(hit)
                }
              }}
            />
          </div>
          <ul className="country-select-list" role="listbox" aria-label="Countries">
            {filtered.length === 0 ? (
              <li className="country-select-empty">No countries match</li>
            ) : (
              filtered.map((country, index) => {
                const active = country.name === value
                const focused = index === activeIndex
                return (
                  <li key={country.name} role="option" aria-selected={active}>
                    <button
                      type="button"
                      className={`country-select-option${active ? ' active' : ''}${focused ? ' focused' : ''}`}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => pick(country)}
                    >
                      <span className="country-select-flag" aria-hidden>
                        {country.flag}
                      </span>
                      <span>{country.name}</span>
                      {active && <Check size={14} className="country-select-check" aria-hidden />}
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}

const META_PERSONAS = [
  'Decision maker',
  'Practitioner',
  'Researcher',
  'Executive',
  'Student',
  'Customer',
  'Other',
] as const

const META_CATEGORIES = [
  'Research',
  'Strategy',
  'Product',
  'Marketing',
  'Operations',
  'Finance',
  'Legal',
  'Other',
] as const

const META_CHANNELS = [
  'Web',
  'Email',
  'Social',
  'Print',
  'Events',
  'Internal',
  'Other',
] as const

type PiiMode = 'none' | 'soft' | 'hard'

const PII_MODES: {
  id: PiiMode
  label: string
  hint: string
}[] = [
  {
    id: 'none',
    label: 'None',
    hint: 'Publish the document unchanged. Names, emails, and IDs stay visible.',
  },
  {
    id: 'soft',
    label: 'Soft',
    hint: 'Mask obvious personal data like emails and phone numbers. Keep names when useful.',
  },
  {
    id: 'hard',
    label: 'Hard',
    hint: 'Aggressively redact people, contacts, and identifiers before publishing.',
  },
]

function transcriptSeed(name: string) {
  const title = titleFromName(name)
  return {
    highlights: [
      `Key themes detected in ${title}`,
      'Suggested audience and research context',
      'Notable claims and supporting sections',
    ],
    body: `${title}\n\nThis draft transcript was inferred from the filename and document structure. Replace it with the real extraction when available.\n\n• Opening context and intent\n• Core findings and recommendations\n• Follow-up questions for review`,
  }
}

function formatBytes(n: number) {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / (1024 * 1024)).toFixed(1)} MB`
}

function titleFromName(name: string) {
  return name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim()
}

function briefFromName(name: string) {
  const title = titleFromName(name)
  const ext = fileExt(name).toUpperCase()
  return `No text could be extracted from the ${ext}. Metadata is inferred only from the filename, which suggests a document related to ${title || 'this file'} but provides no research context.`
}

function statusCopy(status: Draft['status']) {
  if (status === 'in_progress') return 'AI is reading this file…'
  if (status === 'ready') return 'Metadata ready — review and publish'
  return 'Processing failed — try again'
}

function statusBadge(status: Draft['status']) {
  if (status === 'in_progress') return 'Reading…'
  if (status === 'ready') return 'Metadata ready'
  return 'Failed'
}

function fileExt(name: string) {
  return name.split('.').pop()?.toLowerCase() || 'file'
}

function fileTypeIcon(ext: string): LucideIcon {
  if (ext === 'pdf') return FileType2
  if (ext === 'doc' || ext === 'docx') return FileText
  if (ext === 'ppt' || ext === 'pptx') return Presentation
  if (ext === 'md') return FileCode2
  return FileText
}

function FileTypeMark({ name }: { name: string }) {
  const ext = fileExt(name)
  const Icon = fileTypeIcon(ext)
  return (
    <div
      className={`files-type files-type--${ext}`}
      aria-hidden
      title={`.${ext}`}
    >
      <Icon size={17} strokeWidth={2} />
    </div>
  )
}

export function FilesPage() {
  const inputRef = useRef<HTMLInputElement>(null)
  const dropStageRef = useRef<HTMLDivElement>(null)
  const filterRailRef = useRef<HTMLDivElement>(null)
  const filterBtnRefs = useRef<Map<Filter, HTMLButtonElement>>(new Map())
  const stepsRailRef = useRef<HTMLElement>(null)
  const stepBtnRefs = useRef<Map<ReviewStep, HTMLButtonElement>>(new Map())

  const [drafts, setDrafts] = useState<Draft[]>([])
  const [filter, setFilter] = useState<Filter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [reviewStep, setReviewStep] = useState<ReviewStep>('metadata')
  const [dragover, setDragover] = useState(false)
  const [gaze, setGaze] = useState({ x: 0, y: 0 })
  const [chip, setChip] = useState({ left: 0, width: 0, ready: false })
  const [chipTick, setChipTick] = useState(0)
  const [stepChip, setStepChip] = useState({ left: 0, width: 0, ready: false })
  const [stepTick, setStepTick] = useState(0)
  const [stepDir, setStepDir] = useState<'fwd' | 'back'>('fwd')
  const prevReviewStep = useRef(0)
  const [meta, setMeta] = useState({
    title: '',
    owner: '',
    date: '',
    year: '',
    type: '',
    project: '',
    country: '',
    persona: '',
    category: '',
    brand: '',
    topics: '',
    channel: '',
    tools: '',
    description: '',
  })
  const [published, setPublished] = useState(false)
  const [piiMode, setPiiMode] = useState<PiiMode>('none')
  const [highlights, setHighlights] = useState<string[]>([])
  const [transcript, setTranscript] = useState('')
  const [publishAck, setPublishAck] = useState(false)
  const [publishPhase, setPublishPhase] = useState<'idle' | 'celebrate' | 'depart' | 'settle'>(
    'idle',
  )
  const [departingId, setDepartingId] = useState<string | null>(null)
  const publishTimers = useRef<number[]>([])
  const settleStarted = useRef(false)

  const hasDrafts = drafts.length > 0
  const piiHint = PII_MODES.find((m) => m.id === piiMode)?.hint ?? ''
  const publishSparse =
    !meta.type || !meta.owner || transcript.trim().split(/\s+/).length < 40
  const publishing = publishPhase !== 'idle'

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
  const selected = drafts.find((d) => d.id === selectedId) ?? visible[0] ?? drafts[0] ?? null

  useEffect(() => {
    if (!selected) {
      setSelectedId(null)
      return
    }
    if (selectedId !== selected.id) setSelectedId(selected.id)
  }, [selected, selectedId])

  const hydrateSelected = useCallback((draft: Draft) => {
    setReviewStep('metadata')
    setPublished(false)
    setMeta({
      title: draft.title || titleFromName(draft.name),
      owner: '',
      date: '',
      year: String(new Date().getFullYear()),
      type: '',
      project: '',
      country: '',
      persona: '',
      category: '',
      brand: '',
      topics: '',
      channel: '',
      tools: '',
      description: briefFromName(draft.name),
    })
    const seed = transcriptSeed(draft.name)
    setPiiMode('none')
    setHighlights(seed.highlights)
    setTranscript(seed.body)
    setPublishAck(false)
  }, [])

  useEffect(() => {
    if (!selected) return
    // Don't reset mid publish/depart sequence when we promote the next draft
    if (publishPhase !== 'idle') return
    hydrateSelected(selected)
    setDepartingId(null)
    publishTimers.current.forEach((id) => window.clearTimeout(id))
    publishTimers.current = []
  }, [selected?.id, publishPhase, hydrateSelected, selected])

  useEffect(() => {
    return () => {
      publishTimers.current.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const updateChip = useCallback(() => {
    const btn = filterBtnRefs.current.get(filter)
    if (!btn) return
    setChip((prev) => ({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: prev.ready,
    }))
  }, [filter])

  const updateStepChip = useCallback(() => {
    const btn = stepBtnRefs.current.get(reviewStep)
    if (!btn) return
    setStepChip((prev) => ({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: prev.ready,
    }))
  }, [reviewStep])

  useLayoutEffect(() => {
    if (!hasDrafts) return
    setChipTick((t) => t + 1)
    updateChip()
    const id = requestAnimationFrame(() => {
      setChip((prev) => (prev.ready ? prev : { ...prev, ready: true }))
    })
    return () => cancelAnimationFrame(id)
  }, [updateChip, filter, hasDrafts])

  useLayoutEffect(() => {
    if (!hasDrafts || !selected) return
    const next = REVIEW_STEPS.findIndex((s) => s.id === reviewStep)
    const prev = prevReviewStep.current
    if (next !== prev && next >= 0) {
      setStepDir(next > prev ? 'fwd' : 'back')
      setStepTick((t) => t + 1)
      prevReviewStep.current = next
    }
    updateStepChip()
    const id = requestAnimationFrame(() => {
      setStepChip((prev) => (prev.ready ? prev : { ...prev, ready: true }))
    })
    return () => cancelAnimationFrame(id)
  }, [updateStepChip, reviewStep, hasDrafts, selected])

  useEffect(() => {
    if (!hasDrafts) return
    const rail = filterRailRef.current
    if (!rail) return
    const ro = new ResizeObserver(() => updateChip())
    ro.observe(rail)
    for (const btn of filterBtnRefs.current.values()) ro.observe(btn)
    window.addEventListener('resize', updateChip)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateChip)
    }
  }, [updateChip, hasDrafts])

  useEffect(() => {
    if (!hasDrafts || !selected) return
    const rail = stepsRailRef.current
    if (!rail) return
    const ro = new ResizeObserver(() => updateStepChip())
    ro.observe(rail)
    for (const btn of stepBtnRefs.current.values()) ro.observe(btn)
    window.addEventListener('resize', updateStepChip)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateStepChip)
    }
  }, [updateStepChip, hasDrafts, selected])

  const addFiles = (files: FileList | null) => {
    if (!files?.length) return
    const next: Draft[] = Array.from(files).map((file, i) => ({
      id: `${Date.now()}-${i}`,
      name: file.name,
      status: 'in_progress' as const,
      createdAt: new Date().toISOString(),
      sizeLabel: formatBytes(file.size),
      title: titleFromName(file.name),
    }))
    setDrafts((prev) => [...next, ...prev])
    setFilter('all')
    setSelectedId(next[0].id)
    setReviewStep('metadata')

    next.forEach((draft, idx) => {
      window.setTimeout(() => {
        setDrafts((prev) =>
          prev.map((d) =>
            d.id === draft.id ? { ...d, status: Math.random() > 0.12 ? 'ready' : 'failed' } : d,
          ),
        )
      }, 1100 + idx * 450)
    })
  }

  const removeDraft = (id: string) => {
    setDrafts((prev) => prev.filter((d) => d.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  const clearPublishTimers = () => {
    publishTimers.current.forEach((id) => window.clearTimeout(id))
    publishTimers.current = []
  }

  const promoteNextDraft = useCallback(
    (id: string) => {
      setDrafts((prev) => {
        const idx = prev.findIndex((d) => d.id === id)
        const next = prev[idx + 1] ?? prev.find((d) => d.id !== id) ?? null
        if (next) {
          setSelectedId(next.id)
          hydrateSelected(next)
        }
        return prev
      })
    },
    [hydrateSelected],
  )

  const beginSettle = useCallback(
    (id: string) => {
      if (settleStarted.current) return
      settleStarted.current = true
      clearPublishTimers()
      setPublishPhase('settle')
      promoteNextDraft(id)
      const removeTimer = window.setTimeout(() => {
        setDrafts((prev) => prev.filter((d) => d.id !== id))
        setDepartingId(null)
        setPublished(false)
        setPublishPhase('idle')
        setPublishAck(false)
        settleStarted.current = false
      }, 420)
      publishTimers.current = [removeTimer]
    },
    [promoteNextDraft],
  )

  const finishPublish = (id: string) => {
    clearPublishTimers()
    settleStarted.current = false
    setPublished(true)
    setPublishPhase('celebrate')
    setDepartingId(null)

    // Celebrate, then slide the card out. Settle starts on animation end.
    const departTimer = window.setTimeout(() => {
      setDepartingId(id)
      setPublishPhase('depart')
      // Fallback if animationend is missed
      const settleFallback = window.setTimeout(() => beginSettle(id), 900)
      publishTimers.current.push(settleFallback)
    }, 3200)

    publishTimers.current = [departTimer]
  }

  const onDepartAnimationEnd = (e: ReactAnimationEvent<HTMLButtonElement>, id: string) => {
    if (e.target !== e.currentTarget) return
    if (!e.animationName.includes('files-card-depart')) return
    if (departingId !== id) return
    beginSettle(id)
  }

  const onDragOver = (e: DragEvent) => {
    e.preventDefault()
    setDragover(true)
  }

  const onDragLeave = () => setDragover(false)

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragover(false)
    addFiles(e.dataTransfer.files)
  }

  const onStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = dropStageRef.current
    if (!el || dragover) return
    const r = el.getBoundingClientRect()
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2
    setGaze({ x: nx, y: ny })
  }

  const onStagePointerLeave = () => setGaze({ x: 0, y: 0 })

  const fileInput = (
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
  )

  const stepIndex = REVIEW_STEPS.findIndex((s) => s.id === reviewStep)

  if (!hasDrafts) {
    return (
      <div className="panel files-panel files-panel--empty">
        <div
          ref={dropStageRef}
          className={`files-hero-drop${dragover ? ' dragover' : ''}`}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onPointerMove={onStagePointerMove}
          onPointerLeave={onStagePointerLeave}
          style={
            {
              '--gaze-x': gaze.x.toFixed(3),
              '--gaze-y': gaze.y.toFixed(3),
            } as CSSProperties
          }
        >
          <div className="files-key" aria-hidden>
            <span className="files-key-aura" />
            <span className="files-key-ring files-key-ring--a" />
            <span className="files-key-ring files-key-ring--b" />
            <span className="files-key-beam" />
            <div className="files-key-mark">
              <svg viewBox="0 0 96 120" className="files-key-svg" aria-hidden>
                <defs>
                  <linearGradient id="filesKeyMetal" x1="12%" y1="0%" x2="88%" y2="100%">
                    <stop offset="0%" stopColor="#f0fdfa" />
                    <stop offset="35%" stopColor="#5eead4" />
                    <stop offset="78%" stopColor="#0d9488" />
                    <stop offset="100%" stopColor="#115e59" />
                  </linearGradient>
                  <radialGradient id="filesKeyDepth" cx="48%" cy="40%" r="58%">
                    <stop offset="0%" stopColor="#020617" />
                    <stop offset="60%" stopColor="#0f172a" />
                    <stop offset="100%" stopColor="#134e4a" />
                  </radialGradient>
                  <filter id="filesKeyGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="2.2" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  fill="url(#filesKeyMetal)"
                  filter="url(#filesKeyGlow)"
                  d="M48 10c-16.6 0-30 13.4-30 30 0 11.6 6.6 21.6 16.2 26.5L27 102c0 4.4 3.6 8 8 8h26c4.4 0 8-3.6 8-8l-7.2-35.5C71.4 61.6 78 51.6 78 40c0-16.6-13.4-30-30-30z"
                />
                <circle cx="48" cy="40" r="12.5" fill="url(#filesKeyDepth)" />
                <path fill="url(#filesKeyDepth)" d="M43.5 53h9l3.8 47h-16.6l3.8-47z" />
                <circle cx="44" cy="36" r="3.4" fill="#ecfeff" opacity="0.5" />
              </svg>
              <span className="files-key-core" />
            </div>
            {KEY_SPARKS.map((spark, i) => (
              <span
                key={i}
                className="files-key-spark"
                style={
                  {
                    '--kx': spark.x,
                    '--ky': spark.y,
                    '--kdelay': spark.delay,
                    '--kdur': spark.dur,
                  } as CSSProperties
                }
              />
            ))}
            <div className="files-key-docs">
              {KEY_DOCS.map((doc) => (
                <span
                  key={doc.label}
                  className="files-key-doc"
                  style={
                    {
                      '--kx': doc.x,
                      '--ky': doc.y,
                      '--krot': `${doc.rot}deg`,
                      '--kdelay': doc.delay,
                      '--kdur': doc.dur,
                    } as CSSProperties
                  }
                >
                  <span className="files-key-doc-face">
                    <span className="files-key-doc-lines" />
                    <span className="files-key-doc-tag">{doc.label}</span>
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="files-hero-core">
            <p className="files-hero-kicker">Unlock a private draft</p>
            <h1 className="files-hero-title">Add a research file</h1>
            <p className="files-hero-sub">
              Drop a file to unlock a private draft — Keys suggests the metadata for you.
            </p>
            <button type="button" className="btn btn-nav btn-nav-lg" onClick={() => inputRef.current?.click()}>
              <FileUp size={18} aria-hidden />
              Select files
            </button>
            <p className="files-hero-formats">PDF · PPTX · DOCX · TXT · MD</p>
          </div>

          {fileInput}
        </div>
      </div>
    )
  }

  return (
    <div
      className={`panel files-panel files-panel--workspace${dragover ? ' is-drop' : ''}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <header className="files-top">
        <div>
          <h1 className="page-title">Files</h1>
          <p className="page-sub">Review AI suggestions, polish the draft, then publish to the library.</p>
        </div>
        <button type="button" className="btn btn-nav" onClick={() => inputRef.current?.click()}>
          <FileUp size={16} aria-hidden />
          Add files
        </button>
        {fileInput}
      </header>

      <div className={`files-split${publishing ? ' is-publishing' : ''}`}>
        <aside
          className={`files-rail${publishing ? ' is-publishing' : ''}${
            publishPhase === 'depart' || publishPhase === 'settle' ? ' is-departing' : ''
          }${publishPhase === 'settle' ? ' is-settling' : ''}`}
          aria-labelledby="drafts-heading"
        >
          <div className="files-rail-head">
            <div className="files-drafts-title">
              <h2 id="drafts-heading">Drafts</h2>
              <span className="files-lock">
                <Lock size={13} aria-hidden />
                Only you
              </span>
            </div>
            <p className="files-rail-count">
              {drafts.length} file{drafts.length === 1 ? '' : 's'}
            </p>
          </div>

          <div ref={filterRailRef} className="files-filter-rail" role="tablist" aria-label="Filter drafts">
            <span
              className={`files-filter-chip${chip.ready ? ' ready' : ''}${filter === 'failed' ? ' fail' : ''}`}
              style={{
                transform: `translate3d(${chip.left}px, 0, 0)`,
                width: chip.width,
              }}
              aria-hidden
            >
              <span key={chipTick} className="files-filter-chip-sheen" />
            </span>
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                aria-label={`${label}, ${counts[key]}`}
                title={label}
                ref={(el) => {
                  if (el) filterBtnRefs.current.set(key, el)
                  else filterBtnRefs.current.delete(key)
                }}
                data-filter={key}
                className={`files-filter-tab${filter === key ? ' active' : ''}${key === 'failed' && counts.failed > 0 ? ' has-fail' : ''}`}
                onClick={() => setFilter(key)}
              >
                <span className="files-filter-label">{label}</span>
                <span className="files-filter-count">{counts[key]}</span>
              </button>
            ))}
          </div>

          <div className="files-rail-list">
            {visible.length === 0 ? (
              <div className="files-empty files-empty--rail">
                <p>Nothing in this filter.</p>
              </div>
            ) : (
              <ul className="files-list">
                {visible.map((draft) => {
                  const active = selected?.id === draft.id
                  const departing = departingId === draft.id
                  return (
                    <li key={draft.id} className={departing ? 'is-departing' : undefined}>
                      <button
                        type="button"
                        className={`files-card${active ? ' active' : ''}${departing ? ' is-departing' : ''} status-${draft.status}`}
                        disabled={publishing}
                        onAnimationEnd={(e) => onDepartAnimationEnd(e, draft.id)}
                        onClick={() => {
                          if (publishing) return
                          setSelectedId(draft.id)
                          setReviewStep('metadata')
                        }}
                      >
                        <div className="files-card-top">
                          <FileTypeMark name={draft.name} />
                          <button
                            type="button"
                            className="files-card-remove"
                            aria-label={`Remove ${draft.name}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              removeDraft(draft.id)
                            }}
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <strong className="files-card-name">{draft.name}</strong>
                        <div className="files-card-meta">
                          {draft.sizeLabel && <span>{draft.sizeLabel}</span>}
                          <span
                            className={`status ${
                              draft.status === 'ready'
                                ? 'ready'
                                : draft.status === 'failed'
                                  ? 'failed'
                                  : 'progress'
                            }`}
                          >
                            {statusBadge(draft.status)}
                          </span>
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </aside>

        <section className="files-review" aria-label="Draft review">
          {!selected ? (
            <div className="files-empty">
              <p>Select a draft to review.</p>
            </div>
          ) : (
            <>
              <div className="files-review-head">
                <div className="files-review-file">
                  <FileTypeMark name={selected.name} />
                  <div className="files-review-file-copy">
                    <h2 title={selected.name}>{selected.name}</h2>
                    <p>{statusCopy(selected.status)}</p>
                  </div>
                </div>
              </div>

              {selected.status === 'ready' && (
                <div className="files-steps-wrap">
                  <nav
                    ref={stepsRailRef}
                    className="files-steps"
                    aria-label="Review steps"
                    data-dir={stepDir}
                  >
                    <span
                      className={`files-steps-chip${stepChip.ready ? ' ready' : ''}`}
                      style={{
                        transform: `translate3d(${stepChip.left}px, 0, 0)`,
                        width: stepChip.width,
                      }}
                      aria-hidden
                    >
                      <span key={stepTick} className="files-steps-chip-sheen" />
                    </span>

                    {REVIEW_STEPS.map((step, i) => {
                      const Icon = step.icon
                      const done = i < stepIndex
                      const active = step.id === reviewStep
                      const linkOn = stepIndex > i
                      return (
                        <Fragment key={step.id}>
                          <button
                            type="button"
                            ref={(el) => {
                              if (el) stepBtnRefs.current.set(step.id, el)
                              else stepBtnRefs.current.delete(step.id)
                            }}
                            className={`files-step${active ? ' active' : ''}${done ? ' done' : ''}`}
                            aria-current={active ? 'step' : undefined}
                            onClick={() => setReviewStep(step.id)}
                          >
                            <span className="files-step-node" aria-hidden>
                              {done && !active ? (
                                <Check size={15} strokeWidth={2.4} />
                              ) : (
                                <Icon size={16} strokeWidth={2.1} />
                              )}
                            </span>
                            <span className="files-step-label">{step.label}</span>
                          </button>
                          {i < REVIEW_STEPS.length - 1 && (
                            <span className={`files-step-link${linkOn ? ' on' : ''}`} aria-hidden>
                              <span className="files-step-link-fill" />
                            </span>
                          )}
                        </Fragment>
                      )
                    })}
                  </nav>
                </div>
              )}

              <div className="files-review-body">
                {selected.status === 'in_progress' && (
                  <div className="files-reading">
                    <div className="files-reading-mark" aria-hidden>
                      <Sparkles size={22} />
                    </div>
                    <h3>Reading your file</h3>
                    <p>Keys is extracting structure and suggesting metadata. This usually takes a moment.</p>
                    <div className="files-reading-bars" aria-hidden>
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}

                {selected.status === 'failed' && (
                  <div className="files-reading files-reading--fail">
                    <div className="files-fail-mark" aria-hidden>
                      <span className="files-fail-pulse files-fail-pulse--a" />
                      <span className="files-fail-pulse files-fail-pulse--b" />
                      <span className="files-fail-core">
                        <FileWarning size={26} strokeWidth={1.75} />
                      </span>
                    </div>
                    <h3>Couldn’t process this file</h3>
                    <p>Try uploading again, or remove the draft and use a different format.</p>
                    <button type="button" className="btn btn-nav" onClick={() => inputRef.current?.click()}>
                      <FileUp size={16} aria-hidden />
                      Upload again
                    </button>
                  </div>
                )}

                {selected.status === 'ready' && reviewStep === 'metadata' && (
                  <div className="files-meta-grid">
                    <div className="field">
                      <label htmlFor="meta-title">Document title</label>
                      <input
                        id="meta-title"
                        value={meta.title}
                        onChange={(e) => setMeta((m) => ({ ...m, title: e.target.value }))}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="meta-owner">Owner</label>
                      <input
                        id="meta-owner"
                        value={meta.owner}
                        onChange={(e) => setMeta((m) => ({ ...m, owner: e.target.value }))}
                        placeholder="Name or team"
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="meta-date">Date</label>
                      <input
                        id="meta-date"
                        type="date"
                        value={meta.date}
                        onChange={(e) => setMeta((m) => ({ ...m, date: e.target.value }))}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="meta-year">Year</label>
                      <input
                        id="meta-year"
                        value={meta.year}
                        onChange={(e) => setMeta((m) => ({ ...m, year: e.target.value }))}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="meta-type">Type</label>
                      <select
                        id="meta-type"
                        value={meta.type}
                        onChange={(e) => setMeta((m) => ({ ...m, type: e.target.value }))}
                      >
                        <option value="">Select type</option>
                        {DOC_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="meta-project">Project</label>
                      <input
                        id="meta-project"
                        value={meta.project}
                        onChange={(e) => setMeta((m) => ({ ...m, project: e.target.value }))}
                        placeholder="Optional"
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="meta-country">Country</label>
                      <CountrySelect
                        id="meta-country"
                        value={meta.country}
                        onChange={(country) => setMeta((m) => ({ ...m, country }))}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="meta-persona">Persona</label>
                      <select
                        id="meta-persona"
                        value={meta.persona}
                        onChange={(e) => setMeta((m) => ({ ...m, persona: e.target.value }))}
                      >
                        <option value="">Select persona</option>
                        {META_PERSONAS.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="meta-category">Category</label>
                      <select
                        id="meta-category"
                        value={meta.category}
                        onChange={(e) => setMeta((m) => ({ ...m, category: e.target.value }))}
                      >
                        <option value="">Select category</option>
                        {META_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="meta-brand">Brand</label>
                      <input
                        id="meta-brand"
                        value={meta.brand}
                        onChange={(e) => setMeta((m) => ({ ...m, brand: e.target.value }))}
                        placeholder="Brand or org"
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="meta-topics">Topics & processes</label>
                      <input
                        id="meta-topics"
                        value={meta.topics}
                        onChange={(e) => setMeta((m) => ({ ...m, topics: e.target.value }))}
                        placeholder="e.g. onboarding, pricing"
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="meta-channel">Channel</label>
                      <select
                        id="meta-channel"
                        value={meta.channel}
                        onChange={(e) => setMeta((m) => ({ ...m, channel: e.target.value }))}
                      >
                        <option value="">Select channel</option>
                        {META_CHANNELS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="field files-meta-span">
                      <label htmlFor="meta-tools">Tools</label>
                      <input
                        id="meta-tools"
                        value={meta.tools}
                        onChange={(e) => setMeta((m) => ({ ...m, tools: e.target.value }))}
                        placeholder="e.g. Figma, Notion, Excel"
                      />
                    </div>
                    <div className="field files-meta-span">
                      <label htmlFor="meta-description">Brief description</label>
                      <textarea
                        id="meta-description"
                        className="files-meta-description"
                        rows={4}
                        value={meta.description}
                        onChange={(e) => setMeta((m) => ({ ...m, description: e.target.value }))}
                        placeholder="Short summary of what this document covers"
                      />
                    </div>
                  </div>
                )}

                {selected.status === 'ready' && reviewStep === 'transcript' && (
                  <div className="files-transcript">
                    <section className="files-scrub" aria-labelledby="pii-heading">
                      <div className="files-scrub-head">
                        <Shield size={16} aria-hidden />
                        <div>
                          <h3 id="pii-heading">Privacy scrubbing</h3>
                          <p>Choose how personal data is handled before this draft is published.</p>
                        </div>
                      </div>
                      <div className="files-scrub-rail" role="radiogroup" aria-label="Privacy scrubbing level">
                        {PII_MODES.map((mode) => (
                          <button
                            key={mode.id}
                            type="button"
                            role="radio"
                            aria-checked={piiMode === mode.id}
                            className={`files-scrub-option${piiMode === mode.id ? ' active' : ''}`}
                            onClick={() => setPiiMode(mode.id)}
                          >
                            <span className="files-scrub-label">{mode.label}</span>
                          </button>
                        ))}
                      </div>
                      <p className="files-scrub-hint">{piiHint}</p>
                    </section>

                    <section className="files-highlights" aria-labelledby="highlights-heading">
                      <div className="files-transcript-section-head">
                        <h3 id="highlights-heading">AI highlights</h3>
                        <span className="files-transcript-badge">Editable</span>
                      </div>
                      <ul className="files-highlight-list">
                        {highlights.map((item, index) => (
                          <li key={index}>
                            <span className="files-highlight-index" aria-hidden>
                              {index + 1}
                            </span>
                            <input
                              aria-label={`Highlight ${index + 1}`}
                              value={item}
                              onChange={(e) =>
                                setHighlights((prev) =>
                                  prev.map((h, i) => (i === index ? e.target.value : h)),
                                )
                              }
                            />
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="files-transcript-doc" aria-labelledby="transcript-heading">
                      <div className="files-transcript-section-head">
                        <h3 id="transcript-heading">Transcript</h3>
                        <span className="files-transcript-page">Page 1</span>
                      </div>
                      <textarea
                        className="files-transcript-area"
                        value={transcript}
                        onChange={(e) => setTranscript(e.target.value)}
                        rows={10}
                        aria-label="Editable transcript"
                      />
                    </section>
                  </div>
                )}

                {selected.status === 'ready' && reviewStep === 'publish' && (
                  <div
                    className={`files-publish${published ? ' is-done' : ''}${
                      publishPhase === 'depart' || publishPhase === 'settle' ? ' is-departing' : ''
                    }`}
                  >
                    {published ? (
                      <div className="files-publish-success" aria-live="polite">
                        <div className="files-publish-aura" aria-hidden />
                        <div className="files-publish-burst" aria-hidden>
                          {Array.from({ length: 12 }, (_, i) => (
                            <span key={i} style={{ '--i': i } as CSSProperties} />
                          ))}
                        </div>
                        <div className="files-publish-done" aria-hidden>
                          <span className="files-publish-done-ring" />
                          <span className="files-publish-done-ring files-publish-done-ring--delayed" />
                          <Check size={30} strokeWidth={2.4} />
                        </div>
                        <h3>Published to Library</h3>
                        <p>
                          <strong>{meta.title || selected.name}</strong> is live in Documents and will
                          show up in search shortly.
                        </p>
                        <p className="files-publish-sending">
                          {publishPhase === 'settle'
                            ? 'Opening the next draft…'
                            : publishPhase === 'depart'
                              ? 'Sending draft out of your queue…'
                              : 'Almost there…'}
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="files-publish-hero">
                          <div className="files-publish-hero-glow" aria-hidden />
                          <FileTypeMark name={selected.name} />
                          <div className="files-publish-hero-copy">
                            <p className="files-publish-kicker">Final check</p>
                            <h3>Ready to publish?</h3>
                            <p>{meta.title || titleFromName(selected.name)}</p>
                          </div>
                        </div>

                        <dl className="files-publish-grid">
                          <div>
                            <dt>Type</dt>
                            <dd>{meta.type || 'Not set'}</dd>
                          </div>
                          <div>
                            <dt>Year</dt>
                            <dd>{meta.year || '—'}</dd>
                          </div>
                          <div>
                            <dt>Owner</dt>
                            <dd>{meta.owner || 'Unassigned'}</dd>
                          </div>
                          <div>
                            <dt>Country</dt>
                            <dd>
                              {meta.country ? (
                                <span className="files-publish-country">
                                  <span aria-hidden>
                                    {META_COUNTRIES.find((c) => c.name === meta.country)?.flag ?? '🌐'}
                                  </span>
                                  {meta.country}
                                </span>
                              ) : (
                                'Not set'
                              )}
                            </dd>
                          </div>
                          <div>
                            <dt>Privacy</dt>
                            <dd>
                              <span className={`files-publish-pill files-publish-pill--${piiMode}`}>
                                {PII_MODES.find((m) => m.id === piiMode)?.label ?? 'None'}
                              </span>
                            </dd>
                          </div>
                          <div>
                            <dt>Highlights</dt>
                            <dd>{highlights.filter((h) => h.trim()).length} curated</dd>
                          </div>
                        </dl>

                        <div className="files-publish-impact" aria-label="What publishing does">
                          <div>
                            <BookOpen size={16} aria-hidden />
                            <span>Saved to Library</span>
                          </div>
                          <div>
                            <Search size={16} aria-hidden />
                            <span>Searchable in about a minute</span>
                          </div>
                          <div>
                            <MessageSquare size={16} aria-hidden />
                            <span>Ready for Chat quotes</span>
                          </div>
                        </div>

                        {publishSparse && (
                          <div className="files-publish-note">
                            <p>
                              Some details still look light. Take a quick pass on Metadata or Transcript
                              if you want richer library results.
                            </p>
                            <label className="files-publish-ack">
                              <input
                                type="checkbox"
                                checked={publishAck}
                                onChange={(e) => setPublishAck(e.target.checked)}
                              />
                              <span>I reviewed it and want to publish anyway</span>
                            </label>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>

              {selected.status === 'ready' && !publishing && (
                <footer className="files-review-foot">
                  {reviewStep !== 'metadata' ? (
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() =>
                        setReviewStep(reviewStep === 'publish' ? 'transcript' : 'metadata')
                      }
                    >
                      <ArrowLeft size={16} aria-hidden />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {reviewStep === 'metadata' && (
                    <button type="button" className="btn btn-primary" onClick={() => setReviewStep('transcript')}>
                      Next: Transcript
                      <ArrowRight size={16} aria-hidden />
                    </button>
                  )}
                  {reviewStep === 'transcript' && (
                    <button type="button" className="btn btn-primary" onClick={() => setReviewStep('publish')}>
                      Next: Publish
                      <ArrowRight size={16} aria-hidden />
                    </button>
                  )}
                  {reviewStep === 'publish' && !published && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled={publishSparse && !publishAck}
                      onClick={() => finishPublish(selected.id)}
                    >
                      Publish to Library
                      <Send size={16} aria-hidden />
                    </button>
                  )}
                </footer>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  )
}
