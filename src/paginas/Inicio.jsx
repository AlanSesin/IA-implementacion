import React from 'react';
import '../css/Inicio-ia.css';
import gemini from '../images/gemini.jpg';

const USE_CASES = [
  {
    accent: '#6C7BFF',
    icon: '🧠',
    title: 'Asistencia técnica',
    text: 'Depuración de código, explicación de errores y sugerencias de arquitectura en tiempo real.',
  },
  {
    accent: '#FF6B5E',
    icon: '🖼️',
    title: 'Análisis visual',
    text: 'Interpretación de imágenes, diagramas y capturas de pantalla para generar contexto útil.',
  },
  {
    accent: '#FFB84D',
    icon: '📄',
    title: 'Procesamiento de documentos',
    text: 'Resumen y extracción de información clave desde textos extensos o técnicos.',
  },
  {
    accent: '#4DD4B0',
    icon: '⚡',
    title: 'Automatización',
    text: 'Generación de flujos y respuestas estructuradas para integrarse en aplicaciones reales.',
  },
];

const STEPS = [
  { num: '01', title: 'Abre el chat', text: 'Accede a la demo interactiva desde el botón "probar demo".' },
  { num: '02', title: 'Escribe tu consulta', text: 'Pregunta lo que necesites: código, texto, ideas o análisis.' },
  { num: '03', title: 'Recibe la respuesta', text: 'Gemini procesa tu mensaje y responde con formato enriquecido.' },
];

const STATS = [
  { value: '1M+', label: 'tokens de contexto' },
  { value: '<2s', label: 'tiempo de respuesta promedio' },
  { value: 'Multimodal', label: 'texto, imagen y código' },
];

const FAQS = [
  {
    q: '¿Qué es Gemini?',
    a: 'Es la familia de modelos de lenguaje multimodales desarrollada por Google, capaz de razonar sobre texto, imágenes, audio y código.',
  },
  {
    q: '¿Necesito una cuenta para probar la demo?',
    a: 'No, la demo de este sitio está lista para usarse directamente desde el navegador.',
  },
  {
    q: '¿Mis mensajes se almacenan?',
    a: 'Este proyecto es una implementación de demostración; no se guarda historial persistente entre sesiones.',
  },
];

export function Inicio() {
  return (
    <div className="dark-theme">
      <nav className="navbar">
        <div className="container nav-container">
          <div className="nav-logo">AI<span>·Implementación</span></div>
          <ul className="nav-links">
            <li><a href="#intro">Inicio</a></li>
            <li><a href="#model">Gemini</a></li>
            <li><a href="#capabilities">Capacidades</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section id="intro" className="hero-section">
          <div className="container hero-container">
            <div className="hero-content">
              <span className="badge">Gemini API · Implementación</span>
              <h1>Una señal.<br />Tres formas de razonar.</h1>
              <p className="hero-subtext">
                Explorando la integración de modelos de lenguaje multimodales de última
                generación en el desarrollo web moderno.
              </p>
              <div className="hero-actions">
                <a href="/Gemini" className="btn-primary">
                  <span className="prompt-mark">$</span> probar demo
                </a>
                <a href="#capabilities" className="btn-ghost">ver capacidades</a>
              </div>
            </div>

            <div className="prism-diagram" aria-hidden="true">
              <svg viewBox="0 0 900 320" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="beamGlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ECEEF3" stopOpacity="0" />
                    <stop offset="100%" stopColor="#ECEEF3" stopOpacity="0.9" />
                  </linearGradient>
                  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <line className="beam-in" x1="0" y1="160" x2="360" y2="160"
                  stroke="url(#beamGlow)" strokeWidth="2.5" filter="url(#glow)" />

                <polygon className="prism-glass" points="360,110 360,210 460,160"
                  fill="rgba(236,238,243,0.06)" stroke="rgba(236,238,243,0.35)" strokeWidth="1.5" />

                <line className="beam-out beam-1" x1="460" y1="160" x2="820" y2="55"
                  stroke="#6C7BFF" strokeWidth="2.5" filter="url(#glow)" />
                <line className="beam-out beam-2" x1="460" y1="160" x2="820" y2="160"
                  stroke="#FF6B5E" strokeWidth="2.5" filter="url(#glow)" />
                <line className="beam-out beam-3" x1="460" y1="160" x2="820" y2="265"
                  stroke="#FFB84D" strokeWidth="2.5" filter="url(#glow)" />

                <g className="beam-label label-1">
                  <circle cx="820" cy="55" r="4" fill="#6C7BFF" />
                  <text x="835" y="60">Razonamiento</text>
                </g>
                <g className="beam-label label-2">
                  <circle cx="820" cy="160" r="4" fill="#FF6B5E" />
                  <text x="835" y="165">Multimodalidad</text>
                </g>
                <g className="beam-label label-3">
                  <circle cx="820" cy="265" r="4" fill="#FFB84D" />
                  <text x="835" y="270">Tiempo real</text>
                </g>
              </svg>
            </div>
          </div>

          <div className="stats-strip">
            {STATS.map((s, i) => (
              <div className="stat-item" key={i}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Spotlight Gemini */}
        <section id="model" className="model-section">
          <div className="container">
            <div className="model-grid">
              <div className="model-image-wrapper">
                <span className="frame-corner corner-tl"></span>
                <span className="frame-corner corner-br"></span>
                <img src={gemini} alt="Google Gemini" className="model-img" />
                <span className="model-tag">model.gemini</span>
              </div>
              <div className="model-info">
                <span className="eyebrow">§01 — Modelo</span>
                <h2 className="section-title">Google Gemini</h2>
                <p>
                  Nativamente <strong>multimodal</strong>. Diseñado para razonar de forma
                  compleja a través de texto, imágenes, video y código simultáneamente,
                  dentro de un mismo flujo de trabajo.
                </p>
                <div className="button-group">
                  <a href="/Gemini" className="btn-primary">
                    <span className="prompt-mark">$</span> probar demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Casos de uso */}
        <section id="use-cases" className="usecases-section">
          <div className="container">
            <span className="eyebrow center">§02 — Aplicaciones</span>
            <h2 className="center-title">¿Para qué se usa?</h2>
            <div className="usecases-grid">
              {USE_CASES.map((u, i) => (
                <div className="usecase-card" style={{ '--accent': u.accent }} key={i}>
                  <span className="usecase-icon">{u.icon}</span>
                  <h3>{u.title}</h3>
                  <p>{u.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capacidades */}
        <section id="capabilities" className="details-section">
          <div className="container">
            <span className="eyebrow center">§03 — Especificaciones</span>
            <h2 className="center-title">Potencial tecnológico</h2>
            <div className="details-grid">
              <div className="feature-card" style={{ '--accent': '#6C7BFF' }}>
                <span className="card-index">01</span>
                <h3>Razonamiento</h3>
                <p>Resolución de problemas de lógica y programación de alto nivel con comprensión contextual profunda.</p>
              </div>
              <div className="feature-card" style={{ '--accent': '#FF6B5E' }}>
                <span className="card-index">02</span>
                <h3>Multimodalidad</h3>
                <p>Procesamiento fluido de visión, audio y lenguaje en un solo flujo de trabajo adaptativo.</p>
              </div>
              <div className="feature-card" style={{ '--accent': '#FFB84D' }}>
                <span className="card-index">03</span>
                <h3>Tiempo real</h3>
                <p>Análisis masivo de datos para generar insights y respuestas precisas de manera instantánea.</p>
              </div>
              <div className="feature-card" style={{ '--accent': '#4DD4B0' }}>
                <span className="card-index">04</span>
                <h3>Contexto extendido</h3>
                <p>Ventanas de contexto amplias que permiten mantener conversaciones largas sin perder coherencia.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo empezar */}
        <section id="how-it-works" className="steps-section">
          <div className="container">
            <span className="eyebrow center">§04 — Guía rápida</span>
            <h2 className="center-title">Cómo empezar</h2>
            <div className="steps-grid">
              {STEPS.map((s, i) => (
                <div className="step-card" key={i}>
                  <span className="step-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {i < STEPS.length - 1 && <span className="step-connector" aria-hidden="true">→</span>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq-section">
          <div className="container">
            <span className="eyebrow center">§05 — Preguntas frecuentes</span>
            <h2 className="center-title">FAQ</h2>
            <div className="faq-list">
              {FAQS.map((f, i) => (
                <details className="faq-item" key={i}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="cta-section">
          <div className="container cta-container">
            <h2>¿Listo para probarlo?</h2>
            <p>Interactúa con Gemini ahora mismo, sin registros ni configuraciones.</p>
            <a href="/Gemini" className="btn-primary">
              <span className="prompt-mark">$</span> iniciar conversación
            </a>
          </div>
        </section>
      </main>

      <footer className="main-footer">
        <div className="container footer-container">
          <div className="footer-brand">
            <span className="nav-logo">AI<span>·Implementación</span></span>
            <p>Explorando IA generativa aplicada al desarrollo web.</p>
          </div>
          <ul className="footer-links">
            <li><a href="#intro">Inicio</a></li>
            <li><a href="#model">Gemini</a></li>
            <li><a href="#capabilities">Capacidades</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Alan Sesin <span className="dot">·</span> <span className="highlight">Web Developer</span>
          </p>
        </div>
      </footer>
    </div>
  );
}