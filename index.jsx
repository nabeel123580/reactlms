import React from 'react';
import ReactDOM from 'react-dom/client';
import { LMSProvider } from './context/LMSContext';
import App from './App';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LMSProvider>
      <App />
    </LMSProvider>
  </React.StrictMode>
);