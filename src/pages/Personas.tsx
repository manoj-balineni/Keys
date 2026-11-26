import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { personaGroups } from '../data/mock'

const colors = ['#0d9488', '#2563eb', '#db2777', '#ea580c', '#7c3aed', '#0891b2']

export function PersonasPage() {
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return personaGroups
    return personaGroups.filter(
      (g) => g.title.toLowerCase().includes(q) || g.description.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <div className="panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Personas</h1>
          <p className="page-sub">Who we design for, and the research behind each of them.</p>
        </div>
        <div style={{ position: 'relative', width: 'min(280px, 100%)' }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}
          />
          <input
            className="search-input"
            style={{ paddingLeft: 36 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all personas..."
          />
        </div>
      </div>

      <div className="card-grid">
        {groups.map((group) => (
          <button
            key={group.id}
            type="button"
            className="persona-card"
            style={{ textAlign: 'left', cursor: 'pointer' }}
            onClick={() => setOpenId(openId === group.id ? null : group.id)}
          >
            {group.avatars.length > 0 && (
              <div className="avatar-row">
                {group.avatars.map((a, i) => (
                  <span key={a} className="mini-avatar" style={{ background: colors[i % colors.length] }}>
                    {a}
                  </span>
                ))}
              </div>
            )}
            <h3>{group.title}</h3>
            <p className="muted" style={{ margin: '0 0 12px', fontSize: '0.9rem' }}>
              {group.description}
            </p>
            {group.count == null ? (
              <span className="muted" style={{ fontWeight: 650 }}>
                No research yet
              </span>
            ) : (
              <span style={{ color: '#0f766e', fontWeight: 750 }}>{group.count} personas</span>
            )}
            {openId === group.id && group.count != null && (
              <div className="hint-box" style={{ marginTop: 12 }}>
                Showing {group.count} personas in {group.title}. Drill-down detail is mocked in this prototype.
              </div>
            )}
          </button>
        ))}
      </div>
      <p className="muted" style={{ marginTop: 16, fontSize: '0.85rem' }}>
        Open a group to see its personas.
      </p>
    </div>
  )
}
