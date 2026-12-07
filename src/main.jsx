import React from 'react';
import { createRoot } from 'react-dom/client';
import Site from './site/Site';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Site />
  </React.StrictMode>
);
