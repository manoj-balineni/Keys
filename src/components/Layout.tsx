import { useMemo, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { Logo } from './Logo'
import { TestBanner } from './TestBanner'
import { moduleFromPath, modules, sideNav, type ModuleId } from '../nav'

export function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)

  const moduleId = useMemo(() => moduleFromPath(location.pathname), [location.pathname])
  const items = sideNav[moduleId]

  const switchModule = (id: ModuleId, path: string) => {
    navigate(path)
  }

  return (
    <div className="app-shell">
      <header className="top-nav">
        <Logo />
        <nav className="module-switch" aria-label="Primary">
          {modules.map((m) => {
            const Icon = m.icon
            const active = moduleId === m.id
            return (
              <button
                key={m.id}
                type="button"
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
