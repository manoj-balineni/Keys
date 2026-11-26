import { Mail, Plus, RefreshCw } from 'lucide-react'

export function NewsPage() {
  const today = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  return (
    <div className="panel" style={{ background: 'transparent', border: 0, boxShadow: 'none', padding: 0 }}>
      <div className="news-toolbar">
        <button type="button" className="btn btn-ghost">
          <Plus size={15} /> Personalise your newspaper
        </button>
        <button type="button" className="btn btn-ghost">
          <Mail size={15} /> Get the newspaper via mail
        </button>
        <button type="button" className="view-tab active">
          <RefreshCw size={14} style={{ marginRight: 4, verticalAlign: '-2px' }} />
          New edition
        </button>
      </div>

      <article className="newspaper">
        <div>
          <div className="paper-kicker">CONSUMER HEALTH — INSIGHTS DESK</div>
          <h1 className="paper-title">Keys: Your Daily Unlocker</h1>
          <p className="paper-meta">
            {today} | Edition drawn from your research library | All topics.
          </p>

          <div className="hero-art" aria-hidden />
          <div className="story-badge">NEW ALLERGY</div>
          <h2 className="story-headline">
            Claritin Still Leads U.S. Allergy Equity, but Its Advantage Is Narrowing
          </h2>
          <p style={{ color: '#334155', margin: 0, lineHeight: 1.55 }}>
            OTC allergy category trends show Claritin holding the top equity position, while Zyrtec and
            Xyzal continue to close the gap on recommendation and shelf visibility. Pharmacists highlight
            packaging clarity and symptom-fit messaging as decisive moments in the aisle.
          </p>
        </div>

        <aside className="side-widgets">
          <div className="widget yellow">
            <div style={{ fontSize: '1.4rem' }}>💡</div>
            <h4>Have you tried MasterMIND?</h4>
            <p>Your shortcut to the collective brain of Consumer Health.</p>
            <button type="button" className="view-tab active" style={{ marginTop: 10 }}>
              Open →
            </button>
          </div>
          <div className="widget mint">
            <div style={{ fontSize: '1.4rem' }}>◎</div>
            <h4>Don’t forget to plan your studies in our MR Cockpit!</h4>
            <p>Keep fieldwork and insight reviews on the same calendar.</p>
          </div>
        </aside>
      </article>
    </div>
  )
}
