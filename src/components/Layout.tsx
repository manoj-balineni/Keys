import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { Logo } from './Logo'
import { moduleFromPath, moduleStepIndex, modules, sideNav, type ModuleId } from '../nav'

type Chip = { left: number; width: number; ready: boolean }
type SideChip = { top: number; height: number; ready: boolean }

export function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)

  const navRef = useRef<HTMLElement>(null)
  const sideNavRef = useRef<HTMLElement>(null)
  const btnRefs = useRef<Map<ModuleId, HTMLButtonElement>>(new Map())
  const sideLinkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map())
  const prevStep = useRef(0)

  const [chip, setChip] = useState<Chip>({ left: 0, width: 0, ready: false })
  const [sideChip, setSideChip] = useState<SideChip>({ top: 0, height: 0, ready: false })
  const [dir, setDir] = useState<'fwd' | 'back'>('fwd')
  const [tick, setTick] = useState(0)
  const [sideTick, setSideTick] = useState(0)

  const moduleId = useMemo(() => moduleFromPath(location.pathname), [location.pathname])
  const items = sideNav[moduleId]
  const step = moduleStepIndex(moduleId)
  const activeSidePath = location.pathname

  const switchModule = (id: ModuleId, path: string) => {
    navigate(path)
  }

  const updateChip = useCallback(() => {
    const btn = btnRefs.current.get(moduleId)
    if (!btn) return
    setChip((prev) => ({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: prev.ready,
    }))
  }, [moduleId])

  const updateSideChip = useCallback(() => {
    const link = sideLinkRefs.current.get(activeSidePath)
    if (!link) return
    setSideChip((prev) => ({
      top: link.offsetTop,
      height: link.offsetHeight,
      ready: prev.ready,
    }))
  }, [activeSidePath])

  useLayoutEffect(() => {
    const next = step
    const prev = prevStep.current
    if (next !== prev) {
      setDir(next > prev ? 'fwd' : 'back')
      setTick((t) => t + 1)
      prevStep.current = next
    }
    updateChip()
    const id = requestAnimationFrame(() => {
      setChip((prev) => (prev.ready ? prev : { ...prev, ready: true }))
    })
    return () => cancelAnimationFrame(id)
  }, [updateChip, step, moduleId])

  useLayoutEffect(() => {
    setSideTick((t) => t + 1)
    // Reset ready briefly when section items change with module switch
    setSideChip((prev) => ({ ...prev, ready: false }))
    const id = requestAnimationFrame(() => {
      updateSideChip()
      requestAnimationFrame(() => {
        setSideChip((prev) => ({ ...prev, ready: true }))
      })
    })
    return () => cancelAnimationFrame(id)
  }, [updateSideChip, activeSidePath, moduleId, items, collapsed])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const ro = new ResizeObserver(() => updateChip())
    ro.observe(nav)
    for (const btn of btnRefs.current.values()) ro.observe(btn)
    window.addEventListener('resize', updateChip)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateChip)
    }
  }, [updateChip])

  useEffect(() => {
    const side = sideNavRef.current
    if (!side) return
    const ro = new ResizeObserver(() => updateSideChip())
    ro.observe(side)
    for (const link of sideLinkRefs.current.values()) ro.observe(link)
    window.addEventListener('resize', updateSideChip)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateSideChip)
    }
  }, [updateSideChip, items])

  return (
    <div className="app-shell">
      <div className="glass-orb glass-orb--a" aria-hidden />
      <div className="glass-orb glass-orb--b" aria-hidden />
      <div className="glass-orb glass-orb--c" aria-hidden />
      <div className="glass-grain" aria-hidden />

      <header className="top-nav">
        <div className="nav-island nav-island--brand">
          <Logo />
        </div>

        <nav
          ref={navRef}
          className="flow-rail"
          aria-label="Primary"
          data-step={step}
          data-dir={dir}
        >
          <span
            className={`flow-chip${chip.ready ? ' ready' : ''}`}
            style={{
              transform: `translate3d(${chip.left}px, 0, 0)`,
              width: chip.width,
            }}
            aria-hidden
          >
            <span key={tick} className="flow-chip-sheen" />
          </span>

          {modules.map((m, i) => {
            const active = moduleId === m.id
            const done = i < step
            const linkOn = step > i
            const Icon = m.icon
            return (
              <Fragment key={m.id}>
                <button
                  type="button"
                  ref={(el) => {
                    if (el) btnRefs.current.set(m.id, el)
                    else btnRefs.current.delete(m.id)
                  }}
                  className={`flow-stage${active ? ' active' : ''}${done ? ' done' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  aria-label={`${m.label}. ${m.hint}`}
                  title={m.hint}
                  onClick={() => switchModule(m.id, m.defaultPath)}
                >
                  <span className="flow-node">
                    <span
                      key={active ? `ring-${tick}` : `ring-${m.id}`}
                      className="flow-node-ring"
                      aria-hidden
                    />
                    <Icon className="flow-icon" size={17} strokeWidth={2.1} aria-hidden />
                  </span>
                  <span className="flow-copy">
                    <span className="flow-label">{m.label}</span>
                    <span className="flow-hint">{m.hint}</span>
                  </span>
                </button>
                {i < modules.length - 1 && (
                  <span className={`flow-link${linkOn ? ' on' : ''}`} aria-hidden>
                    <span className="flow-link-fill" />
                  </span>
                )}
              </Fragment>
            )
          })}
        </nav>

        <div className="nav-island nav-island--user" title="Signed in as MB" aria-label="Signed in as MB">
          <span className="avatar" aria-hidden>
            MB
          </span>
        </div>
      </header>

      <div className="body-row">
        <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
          <div className="sidebar-head">
            <div className="sidebar-brand">
              <p className="sidebar-label">{moduleId.toUpperCase()}</p>
              <p className="sidebar-hint">
                {modules.find((m) => m.id === moduleId)?.hint ?? 'Navigate'}
              </p>
            </div>
            <button
              type="button"
              className="icon-btn sidebar-toggle"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
              onClick={() => setCollapsed((v) => !v)}
            >
              {collapsed ? <PanelLeftOpen size={16} aria-hidden /> : <PanelLeftClose size={16} aria-hidden />}
            </button>
          </div>

          <nav ref={sideNavRef} className="side-nav" aria-label="Section">
            <span
              className={`side-chip${sideChip.ready ? ' ready' : ''}`}
              style={{
                transform: `translate3d(0, ${sideChip.top}px, 0)`,
                height: sideChip.height,
              }}
              aria-hidden
            >
              <span key={sideTick} className="side-chip-sheen" />
            </span>
            {items.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  ref={(el) => {
                    if (el) sideLinkRefs.current.set(item.path, el)
                    else sideLinkRefs.current.delete(item.path)
                  }}
                  className={({ isActive }) => `side-link${isActive ? ' active' : ''}`}
                  title={item.label}
                >
                  <span className="side-link-icon" aria-hidden>
                    <Icon size={16} strokeWidth={2.1} />
                  </span>
                  <span className="side-link-label">{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          <div className="sidebar-foot" aria-hidden={collapsed}>
            <p className="sidebar-foot-kicker">Workspace</p>
            <p className="sidebar-foot-copy">
              Draft privately, then publish when the review feels ready.
            </p>
          </div>
        </aside>

        <main className="main-wrap" key={location.pathname} data-dir={dir}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
