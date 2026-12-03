import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LangProvider from './i18n/LangProvider.jsx';
import './index.css';
import './App.css';
import ProjectDetail from './pages/ProjectDetail.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
      <ProjectDetail />
    </LangProvider>
  </StrictMode>,
);
