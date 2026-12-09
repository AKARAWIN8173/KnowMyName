import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LangProvider from '../i18n/LangProvider.jsx';
import PageNavigation from '../components/PageNavigation.jsx';
import '../styles/index.css';
import '../styles/global.css';
import AboutPage from '../pages/AboutPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider title={{ en: 'Know Me — AKARAWIN', th: 'ทำความรู้จักผม — AKARAWIN' }}>
      <AboutPage />
      <PageNavigation />
    </LangProvider>
  </StrictMode>,
);
