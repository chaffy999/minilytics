import './personal'; // personal theme: dark by default (before App reads the theme)
import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';
import './personal.css'; // personal theme, after upstream's styles
import './lib/motion'; // sets html.ml-motion before the first paint

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
