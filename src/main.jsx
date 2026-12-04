import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { DemoProvider } from './state/DemoContext.jsx';
import { LangProvider } from './state/LangContext.jsx';
import App from './App.jsx';
import './styles/base.css';
import './styles/components.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <LangProvider>
        <DemoProvider>
          <App />
        </DemoProvider>
      </LangProvider>
    </HashRouter>
  </StrictMode>,
);
