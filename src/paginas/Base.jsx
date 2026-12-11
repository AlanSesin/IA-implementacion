import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import '../css/Base.css';
import { useLang } from '../context/LanguageContext';
import { LangToggle } from '../i18n/LangToggle';

export function Base() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { t } = useLang();

  const NAV_LINKS = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/Gemini', label: 'Gemini', badge: 'IA' },
    // { to: '/Google', label: 'DialogFlow' },
  ];

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen);
  }, [menuOpen]);

  return (
    <header className="main-header">
      <nav className="nav-container">
        <div className="logo-section">
          <NavLink to="/" className="logo-link">
            <span className="logo-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                <path
                  d="M12 2l2.4 7.2L21.6 12l-7.2 2.4L12 21.6l-2.4-7.2L2.4 12l7.2-2.4L12 2z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="logo-text">AI<span>Implementación</span></span>
          </NavLink>
        </div>

        <button
          className={`nav-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={t('nav.menuAria')}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${menuOpen ? 'open' : ''}`}>
          {NAV_LINKS.map(link => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
              >
                {link.label}
                {link.badge && <span className="nav-badge">{link.badge}</span>}
              </NavLink>
            </li>
          ))}
        </ul>

        <LangToggle />
      </nav>
    </header>
  );
}
