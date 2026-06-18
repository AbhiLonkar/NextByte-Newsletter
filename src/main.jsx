import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const now = new Date();
const monthYear = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
document.title = `NextByte - ${monthYear}`;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
