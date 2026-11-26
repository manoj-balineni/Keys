import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { knowledgeZones } from '../data/mock'

export function KnowledgeZonesPage() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All types')

  const zones = useMemo(() => {
    const q = query.trim().toLowerCase()
    return knowledgeZones.filter((z) => {
      const matchesType = type === 'All types' || z.type === type
      const matchesQuery =
        !q ||
        z.title.toLowerCase().includes(q) ||
        z.description.toLowerCase().includes(q) ||
        z.tags.some((t) => t.toLowerCase().includes(q))
      return matchesType && matchesQuery
    })
  }, [query, type])

  return (
    <div className="panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Knowledge Zones</h1>
          <p className="page-sub">Curated mini-sites that pull together everything known about a topic.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: 'min(260px, 100%)' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}
            />
            <input
              className="search-input"
              style={{ paddingLeft: 36 }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search zones..."
            />
          </div>
          <select
            className="search-input"
            style={{ width: 140 }}
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>All types</option>
            <option>CATEGORY</option>
            <option>BRAND</option>
            <option>HOT TOPIC</option>
          </select>
        </div>
      </div>

      <div className="card-grid">
        {zones.map((zone) => (
          <article key={zone.id} className="zone-card">
            <div className="zone-banner" style={{ background: zone.gradient }}>
              {zone.type}
            </div>
            <div className="zone-body">
              <h3>{zone.title}</h3>
              <p>{zone.description}</p>
              <div className="tags">
                {zone.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="zone-foot">
                <span className="muted" style={{ fontSize: '0.82rem' }}>
                  {zone.files} research file{zone.files === 1 ? '' : 's'}
                </span>
                <button type="button" className="btn btn-ghost" style={{ padding: '7px 12px' }}>
                  Open Zone
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
