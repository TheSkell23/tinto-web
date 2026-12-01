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
  background: 'var(--grad-primary)',
  display: 'grid',
  placeItems: 'center',
  color: '#fff',
  fontWeight: 800,
};

/** Chat del asistente + ideas de preguntas. `children` = tarjeta de contacto humano (columna derecha). */
export function DudasChat({ children }: { children: ReactNode }) {
  const [chat, setChat] = useState<Msg[]>([{ from: 'bot', text: chatWelcome }]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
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
      className="rg"
      style={
        {
          '--c': 'minmax(0,1.7fr) minmax(0,1fr)',
          gap: u(2),
          alignItems: 'start',
          paddingBottom: u(6.5),
        } as CSSProperties
      }
    >
      <div className="cream chat" style={{ padding: 0, gap: 0, overflow: 'hidden', height: u(44) }}>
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
          <span
            style={{
              ...dot,
              width: u(2.8),
              height: u(2.8),
              fontSize: textSize(1.2),
              boxShadow: '0 4px 10px rgba(255,120,60,.3)',
            }}
          >
            o
          </span>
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
                {!me && (
                  <span
                    aria-hidden="true"
                    style={{ ...dot, width: u(2.4), height: u(2.4), fontSize: textSize(1) }}
                  >
                    o
                  </span>
                )}
                <div
                  style={{
                    maxWidth: 'var(--mobile-message-width, 70%)',
                    padding: u(1.1, 1.5),
                    borderRadius: me ? u(1.6, 1.6, 0.4, 1.6) : u(1.6, 1.6, 1.6, 0.4),
                    background: me ? 'var(--grad-primary)' : '#fff',
                    color: me ? '#fff' : '#2a1d12',
                    fontSize: textSize(1.1),
                    lineHeight: 1.5,
                    boxShadow: me
                      ? '0 6px 14px rgba(232,120,42,.3)'
                      : '0 3px 10px rgba(80,50,20,.08)',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {m.text}
                </div>
              </div>
            );
          })}
          {typing && (
            <div
              data-testid="typing"
              className="msg-in"
              aria-label="El asistente está escribiendo"
              style={{ display: 'flex', alignItems: 'center', gap: u(0.9) }}
            >
              <span
                aria-hidden="true"
                style={{ ...dot, width: u(2.4), height: u(2.4), fontSize: textSize(1) }}
              >
                o
              </span>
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: u(1.6) }}>
        <div className="cream" style={{ padding: u(2) }}>
          <div
            style={{
              fontSize: textSize(0.9),
              fontWeight: 700,
              letterSpacing: '.12em',
              color: '#8a5a1f',
            }}
          >
            PRUEBA PREGUNTANDO
          </div>
          {ideaQuestions.map((q) => (
            <button
              key={q}
              type="button"
              className="idea"
              onClick={() => void ask(q)}
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                padding: u(1, 1.2),
                borderRadius: u(1.2),
                background: 'rgba(255,255,255,.85)',
                border: '1px solid rgba(240,222,200,.95)',
                fontSize: textSize(1.05),
                fontWeight: 600,
              }}
            >
              {q}
            </button>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
}
