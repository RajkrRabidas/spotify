import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

if (window.location.hostname === 'localhost') {
  const loopbackUrl = `${window.location.protocol}//127.0.0.1:${window.location.port}${window.location.pathname}${window.location.search}${window.location.hash}`
  window.location.replace(loopbackUrl)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
