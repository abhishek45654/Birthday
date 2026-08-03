import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import { mountExperience } from './app-shell'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

requestAnimationFrame(() => {
  mountExperience()
})
