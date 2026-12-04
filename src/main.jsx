import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const ModelViewer360 = lazy(() => import('./components/ModelViewer360'));

const params =
  typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search)
    : null;
const view360ModelId = params?.get('view360');

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {view360ModelId ? (
      <Suspense
        fallback={
          <div className="app viewer360 viewer360__fallback">
            Loading 360° 3D Studio…
          </div>
        }
      >
        <ModelViewer360 initialModelId={view360ModelId} />
      </Suspense>
    ) : (
      <App />
    )}
  </React.StrictMode>
);
