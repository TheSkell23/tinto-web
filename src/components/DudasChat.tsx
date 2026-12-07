'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from 'react';
import { chatWelcome, ideaQuestions, quickQuestions } from '@/content/dudas';
import { FALLBACK_ERROR, answer } from '@/lib/ai';
import { textSize, fieldSize, u } from '@/lib/u';

type Msg = { from: 'bot' | 'me'; text: string };

const TYPING_MS = 700;
const dot: CSSProperties = {
  flex: 'none',
  borderRadius: '50%',
  background: '#fff4e6',
  border: '1px solid rgba(232,120,42,.25)',
  display: 'grid',
  placeItems: 'center',
};

/** Avatar del asistente: la flor de OLIVA (misma marca que la barra de navegación). */
function BotMark({ size }: { size: string }) {
  return (
    <span aria-hidden="true" style={{ ...dot, width: size, height: size }}>
      <svg viewBox="0 0 32 32" width="62%" height="62%">
        <g transform="translate(16 16)" fill="#ff8a3d">
          <ellipse rx="5" ry="9" transform="translate(0 -7)" />
          <ellipse rx="5" ry="9" transform="rotate(90) translate(0 -7)" />
          <ellipse rx="5" ry="9" transform="rotate(180) translate(0 -7)" />
          <ellipse rx="5" ry="9" transform="rotate(270) translate(0 -7)" />
          <circle r="4.5" fill="#ffd36e" />
        </g>
      </svg>
    </span>
  );
}

const ARROW = (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Chat del asistente + ideas de preguntas. `children` = tarjeta de contacto humano (columna derecha). */
export function DudasChat({ children }: { children: ReactNode }) {
  const [chat, setChat] = useState<Msg[]>([{ from: 'bot', text: chatWelcome }]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    const el = scroller.current;
    // al abrir no se baja: así se lee el saludo y las ideas para empezar
    if (el && (chat.length > 1 || typing)) el.scrollTop = el.scrollHeight;
  }, [chat, typing]);

  async function ask(q: string) {
    const text = q.trim();
    if (!text || busy.current) return;
    busy.current = true;
    setChat((c) => [...c, { from: 'me', text }]);
    setDraft('');
    setTyping(true);
    let reply: string;
    try {
      reply = await answer(text);
    } catch {
      reply = FALLBACK_ERROR;
    }
    await new Promise((r) => setTimeout(r, TYPING_MS));
    setChat((c) => [...c, { from: 'bot', text: reply }]);
    setTyping(false);
    busy.current = false;
  }

  const send = (e: FormEvent) => {
    e.preventDefault();
    void ask(draft);
  };

  return (
    <div
      className="rg dudas-grid"
      style={
        {
          '--c': 'minmax(0,1.7fr) minmax(0,1fr)',
          gap: u(2),
          alignItems: 'start',
        } as CSSProperties
      }
    >
      <div id="asistente" className="cream chat" style={{ padding: 0, gap: 0, overflow: 'hidden' }}>
        <div
          className="chat-heading"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: u(1),
            padding: `var(--mobile-chat-padding, ${u(1.4, 2)})`,
            borderBottom: '1px solid rgba(42,29,18,.08)',
          }}
        >
          <BotMark size={u(3)} />
          <div style={{ lineHeight: 1.25 }}>
            <div style={{ fontSize: textSize(1.25), fontWeight: 800 }}>Asistente de OLIVA IA</div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: u(0.5),
                fontSize: textSize(0.9),
                color: '#7a6a58',
              }}
            >
              <span
                style={{
                  width: u(0.7),
                  height: u(0.7),
                  borderRadius: '50%',
                  background: '#2fbf71',
                }}
              />
              En línea · responde al instante
            </div>
          </div>
          <span className="tag" style={{ marginLeft: 'auto', fontSize: textSize(0.8) }}>
            Vista previa
          </span>
        </div>

        <div
          ref={scroller}
          id="chat-scroll"
          tabIndex={0}
          role="log"
          aria-live="polite"
          aria-label="Conversación con el asistente"
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            padding: `var(--mobile-chat-padding, ${u(2)})`,
            display: 'flex',
            flexDirection: 'column',
            gap: u(1.2),
            background: 'linear-gradient(180deg,rgba(255,246,235,.5),rgba(255,255,255,0))',
          }}
        >
          {chat.map((m, i) => {
            const me = m.from === 'me';
            return (
              <div
                key={i}
                data-from={m.from}
                className="msg-in"
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: u(0.9),
                  justifyContent: me ? 'flex-end' : 'flex-start',
                }}
              >
                {!me && <BotMark size={u(2.4)} />}
                <div
                  style={{
                    maxWidth: 'var(--mobile-message-width, 70%)',
                    padding: u(1.1, 1.5),
                    borderRadius: me ? u(1.6, 1.6, 0.4, 1.6) : u(1.6, 1.6, 1.6, 0.4),
                    background: me ? 'var(--btn-dark)' : '#fff',
                    color: me ? '#fff' : '#2a1d12',
                    fontSize: textSize(1.1),
                    lineHeight: 1.5,
                    boxShadow: me
                      ? '0 6px 14px rgba(30,18,8,.22)'
                      : '0 3px 10px rgba(80,50,20,.08)',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {m.text}
                </div>
              </div>
            );
          })}
          {chat.length === 1 && !typing && (
            <div className="chat-starters" aria-label="Ideas para empezar">
              <span>Prueba con una de estas</span>
              <div>
                {ideaQuestions.map((q) => (
                  <button key={q} type="button" className="idea" onClick={() => void ask(q)}>
                    {q}
                    {ARROW}
                  </button>
                ))}
              </div>
            </div>
          )}
          {typing && (
            <div
              data-testid="typing"
              className="msg-in"
              aria-label="El asistente está escribiendo"
              style={{ display: 'flex', alignItems: 'center', gap: u(0.9) }}
            >
              <BotMark size={u(2.4)} />
              <div
                style={{
                  padding: u(1.1, 1.5),
                  borderRadius: u(1.6, 1.6, 1.6, 0.4),
                  background: '#fff',
                  boxShadow: '0 3px 10px rgba(80,50,20,.08)',
                  fontSize: textSize(1.4),
                  letterSpacing: '.2em',
                  color: '#e8782a',
                }}
              >
                <span className="typing-dots">···</span>
              </div>
            </div>
          )}
        </div>

        <div
          className="chat-footer"
          style={{
            padding: `var(--mobile-chat-padding, ${u(1.4, 2)})`,
            borderTop: '1px solid rgba(42,29,18,.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: u(1),
            background: 'rgba(255,255,255,.7)',
          }}
        >
          <div
            className="chat-quick"
            data-mobile-scroll=""
            aria-label="Preguntas rápidas"
            style={{
              display: 'flex',
              gap: u(0.7),
              flexWrap: 'var(--mobile-quick-wrap, wrap)' as CSSProperties['flexWrap'],
            }}
          >
            {quickQuestions.map((q) => (
              <button
                key={q}
                type="button"
                className="quick"
                onClick={() => void ask(q)}
                style={{
                  cursor: 'pointer',
                  padding: u(0.6, 1.2),
                  borderRadius: 99,
                  border: '1px solid rgba(138,90,31,.25)',
                  background: '#fff',
                  fontSize: textSize(0.95),
                  fontWeight: 600,
                  color: '#2a1d12',
                }}
              >
                {q}
              </button>
            ))}
          </div>
          <form
            className="chat-compose"
            onSubmit={send}
            style={{ display: 'flex', gap: u(1), alignItems: 'center' }}
          >
            <input
              type="text"
              inputMode="text"
              autoComplete="off"
              enterKeyHint="send"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Escribe tu pregunta…"
              aria-label="Escribe tu pregunta"
              className="field"
              style={{
                flex: 1,
                minWidth: 0,
                boxSizing: 'border-box',
                padding: u(1.1, 1.6),
                borderRadius: 99,
                border: '1px solid rgba(138,90,31,.25)',
                background: '#fff',
                font: 'inherit',
                fontSize: fieldSize(1.1),
                color: '#2a1d12',
                outline: 'none',
              }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: u(1.1, 2) }}>
              Enviar
            </button>
          </form>
        </div>
      </div>

      <div className="dudas-side" style={{ display: 'flex', flexDirection: 'column', gap: u(1.6) }}>
        {children}
      </div>
    </div>
  );
}
