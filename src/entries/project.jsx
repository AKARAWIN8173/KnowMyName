import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LangProvider from '../i18n/LangProvider.jsx';
import PageNavigation from '../components/PageNavigation.jsx';
import '../styles/index.css';
import '../styles/global.css';
import ProjectDetail from '../pages/ProjectDetail.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
      <ProjectDetail />
      <PageNavigation />
    </LangProvider>
  </StrictMode>,
);
