// src/main.jsx

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // ou './globals.css' ou './App.css' selon ton choix

// Optionnel : si tu veux un wrapper global (theme, auth, query client, etc.)
// import { ThemeProvider } from './context/ThemeContext';
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const rootElement = document.getElementById('root');

if (rootElement) {
  createRoot(rootElement).render(
    <React.StrictMode>
      {/* Exemple de providers futurs – décommente quand tu en auras besoin */}
      {/* <QueryClientProvider client={new QueryClient()}> */}
        {/* <ThemeProvider defaultTheme="dark"> */}
          <App />
        {/* </ThemeProvider> */}
      {/* </QueryClientProvider> */}
    </React.StrictMode>
  );
} else {
  console.error("Erreur : l'élément #root n'a pas été trouvé dans index.html");
}