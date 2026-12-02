import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {FingerprintProvider} from '@fingerprint/react';
import App from './App.tsx';
import FingerprintBridge from './components/FingerprintBridge.tsx';
import './index.css';

const fpApiKey = import.meta.env.VITE_FINGERPRINT_PUBLIC_API_KEY;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {fpApiKey ? (
      <FingerprintProvider apiKey={fpApiKey} scriptUrlPattern="https://api.fpjs.io/v4/loader_v{loaderVersion}.js?apiKey={apiKey}&region=us&endpoint=https://api.fpjs.io">
        <FingerprintBridge />
        <App />
      </FingerprintProvider>
    ) : (
      <App />
    )}
  </StrictMode>,
);
