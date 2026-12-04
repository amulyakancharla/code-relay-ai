import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { resolveMockRelayFromSearch } from './services/mockRelayService';
import './styles/tokens.css';
import './styles/app.css';

const relayAdapter = resolveMockRelayFromSearch(window.location.search);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App relayAdapter={relayAdapter} />
  </StrictMode>,
);
