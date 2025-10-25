import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // <= important pour que Tailwind s’applique
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
