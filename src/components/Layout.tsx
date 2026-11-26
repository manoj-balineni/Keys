import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { Logo } from './Logo'
import { TestBanner } from './TestBanner'
import { moduleFromPath, modules, sideNav, type ModuleId } from '../nav'

type Indicator = { left: number; width: number; ready: boolean }

export function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const btnRefs = useRef<Map<ModuleId, HTMLButtonElement>>(new Map())
  const [indicator, setIndicator] = useState<Indicator>({ left: 0, width: 0, ready: false })

  const moduleId = useMemo(() => moduleFromPath(location.pathname), [location.pathname])
  const items = sideNav[moduleId]

  const switchModule = (id: ModuleId, path: string) => {
    navigate(path)
  }

  const updateIndicator = useCallback(() => {
    const btn = btnRefs.current.get(moduleId)
    if (!btn) return
    setIndicator((prev) => ({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: prev.ready,
    }))
  }, [moduleId])

  useLayoutEffect(() => {
    updateIndicator()
    // Enable transitions only after the first layout paint so the pill doesn't animate in from 0.
    const id = requestAnimationFrame(() => {
      setIndicator((prev) => (prev.ready ? prev : { ...prev, ready: true }))
    })
    return () => cancelAnimationFrame(id)
  }, [updateIndicator, moduleId])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const ro = new ResizeObserver(() => updateIndicator())
    ro.observe(nav)
    for (const btn of btnRefs.current.values()) {
      ro.observe(btn)
    }
    window.addEventListener('resize', updateIndicator)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateIndicator)
    }
  }, [updateIndicator])

  return (
    <div className="app-shell">
      <header className="top-nav">
        <Logo />
        <nav ref={navRef} className="module-switch" aria-label="Primary">
          <span
            className={`module-switch-indicator${indicator.ready ? ' ready' : ''}`}
            style={{ left: indicator.left, width: indicator.width }}
            aria-hidden
          />
          {modules.map((m) => {
            const Icon = m.icon
            const active = moduleId === m.id
            return (
              <button
                key={m.id}
                type="button"
                ref={(el) => {
                  if (el) btnRefs.current.set(m.id, el)
                  else btnRefs.current.delete(m.id)
                }}
                className={`module-btn${active ? ' active' : ''}`}
                onClick={() => switchModule(m.id, m.defaultPath)}
              >
                <Icon size={16} />
                <span>{m.label}</span>
              </button>
            )
          })}
        </nav>
        <div className="nav-right">
          <div className="avatar" title="Signed in as MB">
            MB
          </div>
        </div>
      </header>

      <div className="body-row">
        <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
          <div className="sidebar-head">
            <div className="sidebar-label">{moduleId.toUpperCase()}</div>
            <button
              type="button"
              className="icon-btn"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={() => setCollapsed((v) => !v)}
            >
              {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            </button>
          </div>
          <nav aria-label="Section">
            {items.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) => `side-link${isActive ? ' active' : ''}`}
                  title={item.label}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>
        </aside>

        <main className="main-wrap">
          <Outlet />
        </main>
      </div>

      <TestBanner />
    </div>
  )
}
