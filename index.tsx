import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

/**
 * ARCHITECTURAL HANDSHAKE
 * Ensures the boot loader stays active until React is fully hydrated.
 */
const mount = () => {
  const container = document.getElementById('root');
  
  if (!container) {
    console.error("FATAL: #root container missing from DOM.");
    return;
  }

  try {
    const root = createRoot(container);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );

    // Fade out the boot screen once mounting is initialized
    // We add a slight delay to ensure the initial paint of the virtual DOM
    const win = window as any;
    if (win.hideAppLoader) {
      setTimeout(() => win.hideAppLoader(), 500);
    }
  } catch (err) {
    console.error("CRITICAL: React mount failure:", err);
  }
};

mount();
