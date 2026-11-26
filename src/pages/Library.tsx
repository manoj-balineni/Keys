import { useMemo, useState } from 'react'
import { Search, Star } from 'lucide-react'
import { libraryFolders } from '../data/mock'

export function LibraryPage() {
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'all' | 'flat'>('all')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return libraryFolders
    return libraryFolders.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.personas.toLowerCase().includes(q) ||
        f.year.toLowerCase().includes(q),
    )
  }, [query])

  const total = libraryFolders.reduce((sum, f) => sum + f.items, 0)

  return (
    <div className="panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Library</h1>
          <p className="page-sub">{total} published documents.</p>
        </div>
        <div style={{ width: 'min(360px, 100%)' }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}
            />
            <input
              className="search-input"
              style={{ paddingLeft: 36 }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a document — or describe what you need"
            />
          </div>
        </div>
      </div>

      <div className="view-tabs">
        <button type="button" className={`view-tab${view === 'all' ? ' active' : ''}`} onClick={() => setView('all')}>
          <Star size={14} style={{ marginRight: 4, verticalAlign: '-2px' }} />
          All documents
        </button>
        <button type="button" className={`view-tab${view === 'flat' ? ' active' : ''}`} onClick={() => setView('flat')}>
          Flat list
        </button>
        <button type="button" className="view-tab">
          + New view
        </button>
      </div>

      <p className="muted" style={{ marginBottom: 8 }}>
        <strong style={{ color: '#0f172a' }}>Root</strong> grouped by <strong style={{ color: '#0f172a' }}>Year</strong>
        {view === 'flat' ? ' · showing as list' : ''}
      </p>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Year</th>
            <th>Personas</th>
            <th>Type</th>
            <th>Category</th>
            <th>Brand</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <div className="folder">
                  <span className="folder-icon" aria-hidden />
                  <div>
                    {row.name}
                    <div className="muted" style={{ fontSize: '0.8rem', fontWeight: 400 }}>
                      {row.items} items
                    </div>
                  </div>
                </div>
              </td>
              <td>{row.year}</td>
              <td>{row.personas}</td>
              <td>{row.type}</td>
              <td>{row.category}</td>
              <td>{row.brand}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
