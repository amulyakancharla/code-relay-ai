import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { resolveMockRelayFromSearch } from './services/mockRelayService';
import { WorkerDesk } from './worker/WorkerDesk';
import './styles/tokens.css';
import './styles/app.css';

const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
const isWorkerRoute = normalizedPath === '/worker';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isWorkerRoute ? (
      <WorkerDesk />
    ) : (
      <App relayAdapter={resolveMockRelayFromSearch(window.location.search)} />
    )}
  </StrictMode>,
);
