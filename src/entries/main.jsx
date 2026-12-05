import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LangProvider from '../i18n/LangProvider.jsx';
import '../styles/index.css';
import '../styles/global.css';
import HomePage from '../pages/HomePage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider
      title={{
        en: 'AKARAWIN — Full Stack & Backend Developer',
        th: 'AKARAWIN — Full Stack & Backend Developer',
      }}
    >
      <HomePage />
    </LangProvider>
  </StrictMode>,
);
