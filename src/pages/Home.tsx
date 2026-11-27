import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, FileText, MessageSquare, Sparkles, Upload } from 'lucide-react'
import './Home.css'

const modules = [
  {
    to: '/input/files',
    title: 'Input',
    description: 'Upload research files, connect sources, and bring web context into Keys.',
    icon: Upload,
  },
  {
    to: '/documents/library',
    title: 'Documents',
    description: 'Organize library, knowledge zones, personas, and journeys in one place.',
    icon: BookOpen,
  },
  {
    to: '/insights/chat',
    title: 'Insights',
    description: 'Chat with your knowledge, scan news, and explore dashboards.',
    icon: MessageSquare,
  },
] as const

export function HomePage() {
  return (
    <div className="home-glass">
      <div className="home-glass__orb home-glass__orb--a" aria-hidden />
      <div className="home-glass__orb home-glass__orb--b" aria-hidden />
      <div className="home-glass__orb home-glass__orb--c" aria-hidden />
      <div className="home-glass__grain" aria-hidden />

      <div className="home-glass__inner">
        <header className="home-glass__nav">
          <Link to="/" className="home-glass__brand" aria-label="Keys home">
            <img src="/keys-logo.png" alt="Keys" draggable={false} />
          </Link>

          <nav className="home-glass__nav-links" aria-label="Modules">
            <Link className="home-glass__nav-link" to="/input/files">
              Input
            </Link>
            <Link className="home-glass__nav-link" to="/documents/library">
              Documents
            </Link>
            <Link className="home-glass__nav-link" to="/insights/chat">
              Insights
            </Link>
          </nav>

          <Link className="home-glass__nav-cta" to="/input/files">
            Open app
            <ArrowRight size={15} />
          </Link>
        </header>

        <section className="home-glass__hero">
          <div>
            <p className="home-glass__eyebrow">
              <span className="home-glass__eyebrow-dot" aria-hidden />
              Knowledge workspace
            </p>
            <h1 className="home-glass__title">
              Turn research into <em>clear keys</em> for action.
            </h1>
            <p className="home-glass__lede">
              Keys helps teams ingest sources, structure documents, and unlock insights —
              with a calm teal workspace built for clarity.
            </p>
            <div className="home-glass__actions">
              <Link className="home-glass__btn home-glass__btn--primary" to="/input/files">
                <FileText size={16} />
                Enter Input / Files
              </Link>
              <Link className="home-glass__btn home-glass__btn--ghost" to="/insights/chat">
                <Sparkles size={16} />
                Try Insights
              </Link>
            </div>
          </div>

          <aside className="home-glass__preview" aria-label="Product preview">
            <div className="home-glass__preview-glow" aria-hidden />
            <p className="home-glass__preview-label">Inside Keys</p>
            <div className="home-glass__preview-stack">
              <div className="home-glass__chip">
                <div className="home-glass__chip-icon">
                  <Upload size={16} />
                </div>
                <div>
                  <strong>Files &amp; connections</strong>
                  <span>Draft, review, publish research</span>
                </div>
              </div>
              <div className="home-glass__chip">
                <div className="home-glass__chip-icon">
                  <BookOpen size={16} />
                </div>
                <div>
                  <strong>Structured knowledge</strong>
                  <span>Zones, personas, journeys</span>
                </div>
              </div>
              <div className="home-glass__chip">
                <div className="home-glass__chip-icon">
                  <MessageSquare size={16} />
                </div>
                <div>
                  <strong>Insight surfaces</strong>
                  <span>Chat, news, dashboards</span>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="home-glass__modules" aria-label="App modules">
          {modules.map(({ to, title, description, icon: Icon }) => (
            <Link key={to} className="home-glass__card" to={to}>
              <div className="home-glass__card-icon">
                <Icon size={18} />
              </div>
              <h2>{title}</h2>
              <p>{description}</p>
              <span className="home-glass__card-go">
                Open {title}
                <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </section>

        <footer className="home-glass__footer">
          <span>Glass workspace — home and app share the same frosted Keys language.</span>
          <Link to="/input/files">Continue to Input / Files →</Link>
        </footer>
      </div>
    </div>
  )
}
