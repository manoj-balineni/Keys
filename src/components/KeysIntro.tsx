import { useEffect, useState } from 'react'

const SESSION_KEY = 'keys-intro-seen'

type Phase = 'boot' | 'play' | 'exit' | 'done'

/** Keep phase across StrictMode remount so the intro doesn't vanish mid-flight */
let livePhase: Phase | null = null

function forceIntro() {
  try {
    return new URLSearchParams(window.location.search).has('intro')
  } catch {
    return false
  }
}

function shouldPlay() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    if (forceIntro()) {
      sessionStorage.removeItem(SESSION_KEY)
      livePhase = null
      return true
    }
    if (sessionStorage.getItem(SESSION_KEY) === '1') return false
  } catch {
    /* ignore */
  }
  return true
}

function initialPhase(): Phase {
  if (forceIntro()) {
    livePhase = null
    return 'boot'
  }
  if (livePhase && livePhase !== 'done') return livePhase
  return shouldPlay() ? 'boot' : 'done'
}

export function KeysIntro() {
  const [phase, setPhase] = useState<Phase>(initialPhase)

  useEffect(() => {
    livePhase = phase
  }, [phase])

  useEffect(() => {
    if (phase !== 'boot') return
    const id = requestAnimationFrame(() => setPhase('play'))
    return () => cancelAnimationFrame(id)
  }, [phase])

  useEffect(() => {
    if (phase !== 'play') return

    const exitAt = window.setTimeout(() => setPhase('exit'), 2600)
    const doneAt = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        /* ignore */
      }
      setPhase('done')
      livePhase = 'done'
    }, 3400)

    return () => {
      window.clearTimeout(exitAt)
      window.clearTimeout(doneAt)
    }
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      className={`keys-intro${phase === 'exit' ? ' keys-intro--exit' : ''}${phase === 'play' || phase === 'exit' ? ' keys-intro--play' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Keys"
    >
      <div className="keys-intro__orb keys-intro__orb--a" aria-hidden />
      <div className="keys-intro__orb keys-intro__orb--b" aria-hidden />
      <div className="keys-intro__orb keys-intro__orb--c" aria-hidden />
      <div className="keys-intro__grain" aria-hidden />

      <div className="keys-intro__stage">
        <div className="keys-intro__aura" aria-hidden>
          <span className="keys-intro__pulse keys-intro__pulse--a" />
          <span className="keys-intro__pulse keys-intro__pulse--b" />
        </div>

        <div className="keys-intro__badge">
          <span className="keys-intro__badge-sheen" aria-hidden />
          <img className="keys-intro__logo" src="/keys-logo.png" alt="Keys" draggable={false} />
        </div>

        <p className="keys-intro__tag">Your research workspace</p>
        <div className="keys-intro__bar" aria-hidden>
          <span className="keys-intro__bar-fill" />
        </div>
      </div>
    </div>
  )
}
