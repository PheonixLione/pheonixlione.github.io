import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/archivo-black/latin-400.css'
import '@fontsource/space-mono/latin-400.css'
import '@fontsource/space-mono/latin-700.css'
import '@fontsource-variable/inter'
import './style.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
)
