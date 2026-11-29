import { LocaleProvider, ToastRegion } from '@frantsiles/components';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { PreferenciasProvider, usePreferencias } from './demo/preferencias';
import './index.css';

function Raiz() {
  const { idioma } = usePreferencias();
  return (
    <LocaleProvider locale={idioma}>
      <App />
      <ToastRegion />
    </LocaleProvider>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Falta #root en index.html');

createRoot(root).render(
  <StrictMode>
    <PreferenciasProvider>
      <Raiz />
    </PreferenciasProvider>
  </StrictMode>,
);
