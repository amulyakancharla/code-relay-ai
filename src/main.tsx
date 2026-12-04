import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import {
  createLiveRelayService,
  getSessionIdFromSearch,
} from './services/liveRelayService';
import { resolveMockRelayFromSearch } from './services/mockRelayService';
import { WorkerDesk } from './worker/WorkerDesk';
import './styles/tokens.css';
import './styles/app.css';

const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
const isWorkerRoute = normalizedPath === '/worker';
const sessionId = getSessionIdFromSearch(window.location.search);

const visitorRelayAdapter = sessionId
  ? createLiveRelayService(sessionId)
  : resolveMockRelayFromSearch(window.location.search);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isWorkerRoute ? (
      <WorkerDesk sessionId={sessionId} />
    ) : (
      <App relayAdapter={visitorRelayAdapter} />
    )}
  </StrictMode>,
);
