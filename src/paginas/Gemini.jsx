import React, { useState, useRef, useEffect } from 'react';
import '../css/Gemini-ia.css';
import { sendMessageToAI } from './AIConnection.js';
import { Base } from './Base.jsx';
import { marked } from 'marked';

const SUGGESTED_PROMPTS = [
  { icon: '💡', label: 'Explícame un concepto', text: 'Explícame cómo funciona la recursividad con un ejemplo sencillo', accent: '#6C7BFF' },
  { icon: '✍️', label: 'Ayúdame a escribir', text: 'Ayúdame a redactar un correo profesional para pedir una reunión', accent: '#FF6B5E' },
  { icon: '🧩', label: 'Resuelve un problema', text: '¿Cómo puedo optimizar este algoritmo de búsqueda?', accent: '#FFB84D' },
  { icon: '🚀', label: 'Genera ideas', text: 'Dame 5 ideas creativas para un proyecto personal de programación', accent: '#4DD4B0' },
];

function formatTime(date) {
  return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

export function Gemini() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  }, [input]);

  const handleSend = async (overrideText) => {
    const text = (overrideText ?? input).trim();
    if (!text || isTyping) return;

    const userMsg = { sender: 'user', text, time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await sendMessageToAI(text);
      const formattedResponse = marked(response);
      setMessages(prev => [...prev, { sender: 'ai', text: formattedResponse, time: new Date() }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        sender: 'ai',
        text: 'Lo siento, hubo un error en la conexión. Por favor, intenta de nuevo.',
        time: new Date()
      }]);
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopy = (text, idx) => {
    const plain = text.replace(/<[^>]*>/g, '');
    navigator.clipboard.writeText(plain);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  const handleClear = () => setMessages([]);

  const isEmpty = messages.length === 0;

  return (
    <div className="gemini-layout">
      <Base />

      <main className="gemini-page">
        <div className="gemini-shell">

          {isEmpty ? (
            <div className="welcome-screen">
              <div className="welcome-avatar">
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none">
                  <path d="M12 2l2.4 7.2L21.6 12l-7.2 2.4L12 21.6l-2.4-7.2L2.4 12l7.2-2.4L12 2z" fill="currentColor" />
                </svg>
              </div>
              <h1>¿En qué puedo ayudarte hoy?</h1>
              <p>Pregúntame lo que necesites: código, ideas, textos o análisis.</p>

              <div className="welcome-suggestions">
                {SUGGESTED_PROMPTS.map((p, i) => (
                  <button
                    key={i}
                    className="suggestion-card"
                    style={{ '--accent': p.accent }}
                    onClick={() => handleSend(p.text)}
                  >
                    <span className="suggestion-icon">{p.icon}</span>
                    <span className="suggestion-body">
                      <strong>{p.label}</strong>
                      <small>{p.text}</small>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <header className="chat-header">
                <div className="chat-header-left">
                  <div className="gemini-avatar">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                      <path d="M12 2l2.4 7.2L21.6 12l-7.2 2.4L12 21.6l-2.4-7.2L2.4 12l7.2-2.4L12 2z" fill="currentColor" />
                    </svg>
                  </div>
                  <div>
                    <h2>Gemini 3.5 Flash</h2>
                    <p><span className="status-indicator" aria-hidden="true"></span>En línea</p>
                  </div>
                </div>
                <div className="chat-header-right">
                  <span className="chat-header-tag">model.gemini-3.5-flash</span>
                  <button className="clear-btn" onClick={handleClear} title="Nueva conversación" aria-label="Nueva conversación">
                    <svg viewBox="0 0 24 24" width="16" height="16">
                      <path fill="currentColor" d="M19 13H5v-2h14v2z" />
                    </svg>
                  </button>
                </div>
              </header>

              <div className="messages-viewport" ref={scrollRef}>
                {messages.map((msg, idx) => (
                  <div key={idx} className={`chat-bubble-wrapper ${msg.sender}`}>
                    <div className="bubble-avatar" aria-hidden="true">
                      {msg.sender === 'ai' ? '✦' : '🧑'}
                    </div>
                    <div className="bubble-content">
                      <div className="bubble-meta">
                        <span className="bubble-role">{msg.sender === 'ai' ? 'Gemini' : 'Tú'}</span>
                        <span className="bubble-time">{formatTime(msg.time)}</span>
                      </div>
                      <div className="bubble" dangerouslySetInnerHTML={{ __html: msg.text }} />
                      {msg.sender === 'ai' && (
                        <button className="copy-btn" onClick={() => handleCopy(msg.text, idx)}>
                          {copiedIdx === idx ? '✓ Copiado' : 'Copiar'}
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="chat-bubble-wrapper ai">
                    <div className="bubble-avatar" aria-hidden="true">✦</div>
                    <div className="bubble-content">
                      <div className="bubble typing">
                        <span></span><span></span><span></span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          <footer className="input-area">
            <div className="input-box">
              <textarea
                ref={(el) => { textareaRef.current = el; inputRef.current = el; }}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Pregunta algo... (Shift + Enter para nueva línea)"
                disabled={isTyping}
                aria-label="Escribe tu mensaje"
                rows={1}
              />
              <button onClick={() => handleSend()} disabled={isTyping || !input.trim()} aria-label="Enviar mensaje">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path fill="currentColor" d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </div>
            <p className="input-disclaimer">Gemini puede cometer errores. Verifica la información importante.</p>
          </footer>
        </div>
      </main>
    </div>
  );
}