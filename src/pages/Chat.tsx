import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { chatPrompts, inventAssistantReply } from '../data/mock'

type Msg = { role: 'user' | 'assistant'; text: string }

type Thread = { id: string; title: string; preview: string; messages: Msg[] }

export function ChatPage() {
  const [input, setInput] = useState('')
  const [reasoning, setReasoning] = useState<'low' | 'medium' | 'high'>('low')
  const [threads, setThreads] = useState<Thread[]>([
    {
      id: 'jaws',
      title: 'Jaws',
      preview: '0 quotes · The available…',
      messages: [],
    },
  ])
  const [activeId, setActiveId] = useState('jaws')

  const active = threads.find((t) => t.id === activeId) ?? threads[0]

  const send = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const userMsg: Msg = { role: 'user', text: trimmed }
    const assistantMsg: Msg = { role: 'assistant', text: inventAssistantReply(trimmed) }
    const title = trimmed.length > 28 ? `${trimmed.slice(0, 28)}…` : trimmed

    setThreads((prev) =>
      prev.map((t) =>
        t.id === active.id
          ? {
              ...t,
              title: t.messages.length === 0 ? title : t.title,
              preview: `${t.messages.length + 1} quotes · ${assistantMsg.text.slice(0, 24)}…`,
              messages: [...t.messages, userMsg, assistantMsg],
            }
          : t,
      ),
    )
    setInput('')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    send(input)
  }

  return (
    <div className="chat-layout">
      <section className="chat-main">
        {active.messages.length === 0 ? (
          <h2>What do you want to know?</h2>
        ) : (
          <div className="messages">
            {active.messages.map((m, i) => (
              <div key={`${m.role}-${i}`} className={`msg ${m.role}`}>
                {m.text}
              </div>
            ))}
          </div>
        )}

        <form className="composer" onSubmit={onSubmit}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your research..."
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                send(input)
              }
            }}
          />
          <div className="composer-foot">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <select
                className="pill"
                value={reasoning}
                onChange={(e) => setReasoning(e.target.value as typeof reasoning)}
                aria-label="Reasoning level"
              >
                <option value="low">Reasoning: low</option>
                <option value="medium">Reasoning: medium</option>
                <option value="high">Reasoning: high</option>
              </select>
              <span className="muted" style={{ fontSize: '0.78rem' }}>
                Enter to send · Shift + Enter for a new line
              </span>
            </div>
            <button type="submit" className="send-btn" aria-label="Send">
              <Send size={16} />
            </button>
          </div>
        </form>

        {active.messages.length === 0 && (
          <div className="prompt-row">
            {chatPrompts.map((p) => (
              <button key={p} type="button" className="prompt-chip" onClick={() => send(p)}>
                {p}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Structural tweak vs original: recent chats sit on the right */}
      <aside className="chat-side">
        <h3 style={{ margin: '0 0 4px' }}>Chat</h3>
        <p className="muted" style={{ margin: '0 0 12px', fontSize: '0.85rem' }}>
          Ask questions across the research library.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          style={{ width: '100%', borderRadius: 12 }}
          onClick={() => {
            const id = `chat-${Date.now()}`
            setThreads((prev) => [
              { id, title: 'New chat', preview: '0 quotes · Start asking…', messages: [] },
              ...prev,
            ])
            setActiveId(id)
          }}
        >
          New chat
        </button>
        <div className="sidebar-label" style={{ marginTop: 18, marginBottom: 4 }}>
          RECENT
        </div>
        {threads.map((t) => (
          <button
            key={t.id}
            type="button"
            className="recent-item"
            style={t.id === activeId ? { outline: '2px solid #99f6e4' } : undefined}
            onClick={() => setActiveId(t.id)}
          >
            <strong>{t.title}</strong>
            <span>{t.preview}</span>
          </button>
        ))}
      </aside>
    </div>
  )
}
