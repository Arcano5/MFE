import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Inicialização isolada do React
const container = document.getElementById('root');
const root = createRoot(container);

root.render(<App />);
