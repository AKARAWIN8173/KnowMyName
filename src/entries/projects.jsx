import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LangProvider from '../i18n/LangProvider.jsx';
import '../styles/index.css';
import '../styles/global.css';
import ProjectsPage from '../pages/ProjectsPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider title={{ en: 'All Projects — AKARAWIN', th: 'ผลงานทั้งหมด — AKARAWIN' }}>
      <ProjectsPage />
    </LangProvider>
  </StrictMode>,
);
