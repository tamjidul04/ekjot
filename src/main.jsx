import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { DemoProvider } from './state/DemoContext.jsx';
import { LangProvider } from './state/LangContext.jsx';
import { ViewProvider } from './state/ViewContext.jsx';
import App from './App.jsx';
import './styles/base.css';
import './styles/components.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <LangProvider>
        <ViewProvider>
          <DemoProvider>
            <App />
          </DemoProvider>
        </ViewProvider>
      </LangProvider>
    </HashRouter>
  </StrictMode>,
);
