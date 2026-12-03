import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LangProvider from './i18n/LangProvider.jsx';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider
      title={{
        en: 'AKARAWIN — Full Stack & Backend Developer',
        th: 'AKARAWIN — Full Stack & Backend Developer',
      }}
    >
      <App />
    </LangProvider>
  </StrictMode>,
);
