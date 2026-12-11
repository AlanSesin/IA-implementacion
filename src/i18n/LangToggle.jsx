import React from 'react';
import { useLang } from '../context/LanguageContext';
import '../css/LangToggle.css';

export function LangToggle() {
  const { lang, toggleLang, t } = useLang();
  const next = lang === 'es' ? 'EN' : 'ES';

  return (
    <button
      className="lang-toggle"
      onClick={toggleLang}
      aria-label={t('nav.langLabel')}
      title={t('nav.langLabel')}
    >
      {next}
    </button>
  );
}
