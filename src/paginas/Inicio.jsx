import React from 'react';
import '../css/Inicio-ia.css';
import gemini from '../images/gemini.jpg';
import { useLang } from '../context/LanguageContext';
import { LangToggle } from '../i18n/LangToggle';

export function Inicio() {
  const { t } = useLang();
  const stats = t('home.stats');
  const useCases = t('home.useCases');
  const caps = t('home.caps');
  const steps = t('home.steps');
  const faqs = t('home.faqs');

  return (
    <div className="dark-theme">
      <nav className="navbar">
        <div className="container nav-container">
          <div className="nav-logo">AI<span>·Implementación</span></div>
          <div className="nav-right">
            <ul className="nav-links">
              <li><a href="#intro">{t('nav.home')}</a></li>
              <li><a href="#model">Gemini</a></li>
              <li><a href="#capabilities">{t('nav.capabilities')}</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
            <LangToggle />
          </div>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section id="intro" className="hero-section">
          <div className="container hero-container">
            <div className="hero-content">
              <span className="badge">{t('home.badge')}</span>
              <h1>{t('home.heroTitleA')}<br />{t('home.heroTitleB')}</h1>
              <p className="hero-subtext">
                {t('home.heroSubtext')}
              </p>
              <div className="hero-actions">
                <a href="/Gemini" className="btn-primary">
                  <span className="prompt-mark">$</span> {t('common.tryDemo')}
                </a>
                <a href="#capabilities" className="btn-ghost">{t('common.viewCapabilities')}</a>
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
                  <text x="835" y="60">{t('home.beam1')}</text>
                </g>
                <g className="beam-label label-2">
                  <circle cx="820" cy="160" r="4" fill="#FF6B5E" />
                  <text x="835" y="165">{t('home.beam2')}</text>
                </g>
                <g className="beam-label label-3">
                  <circle cx="820" cy="265" r="4" fill="#FFB84D" />
                  <text x="835" y="270">{t('home.beam3')}</text>
                </g>
              </svg>
            </div>
          </div>

          <div className="stats-strip">
            {stats.map((s, i) => (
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
                <span className="eyebrow">{t('home.modelEyebrow')}</span>
                <h2 className="section-title">{t('home.modelTitle')}</h2>
                <p>
                  {t('home.modelTextPre')} <strong>{t('home.modelTextStrong')}</strong>
                  {t('home.modelTextPost')}
                </p>
                <div className="button-group">
                  <a href="/Gemini" className="btn-primary">
                    <span className="prompt-mark">$</span> {t('common.tryDemo')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Casos de uso */}
        <section id="use-cases" className="usecases-section">
          <div className="container">
            <span className="eyebrow center">{t('home.useCasesEyebrow')}</span>
            <h2 className="center-title">{t('home.useCasesTitle')}</h2>
            <div className="usecases-grid">
              {useCases.map((u, i) => (
                <div className="usecase-card" style={{ '--accent': ['#6C7BFF', '#FF6B5E', '#FFB84D', '#4DD4B0'][i] }} key={i}>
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
            <span className="eyebrow center">{t('home.capsEyebrow')}</span>
            <h2 className="center-title">{t('home.capsTitle')}</h2>
            <div className="details-grid">
              {caps.map((c, i) => (
                <div className="feature-card" style={{ '--accent': c.accent }} key={i}>
                  <span className="card-index">0{i + 1}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo empezar */}
        <section id="how-it-works" className="steps-section">
          <div className="container">
            <span className="eyebrow center">{t('home.stepsEyebrow')}</span>
            <h2 className="center-title">{t('home.stepsTitle')}</h2>
            <div className="steps-grid">
              {steps.map((s, i) => (
                <div className="step-card" key={i}>
                  <span className="step-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {i < steps.length - 1 && <span className="step-connector" aria-hidden="true">→</span>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq-section">
          <div className="container">
            <span className="eyebrow center">{t('home.faqEyebrow')}</span>
            <h2 className="center-title">{t('home.faqTitle')}</h2>
            <div className="faq-list">
              {faqs.map((f, i) => (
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
            <h2>{t('home.ctaTitle')}</h2>
            <p>{t('home.ctaText')}</p>
            <a href="/Gemini" className="btn-primary">
              <span className="prompt-mark">$</span> {t('common.startConversation')}
            </a>
          </div>
        </section>
      </main>

      <footer className="main-footer">
        <div className="container footer-container">
          <div className="footer-brand">
            <span className="nav-logo">AI<span>·Implementación</span></span>
            <p>{t('home.footerTagline')}</p>
          </div>
          <ul className="footer-links">
            <li><a href="#intro">{t('nav.home')}</a></li>
            <li><a href="#model">Gemini</a></li>
            <li><a href="#capabilities">{t('nav.capabilities')}</a></li>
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
