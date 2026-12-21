import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource/newsreader/400.css'
import '@fontsource/newsreader/500.css'
import '@fontsource/schibsted-grotesk/400.css'
import '@fontsource/schibsted-grotesk/500.css'
import '@fontsource/schibsted-grotesk/600.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import './index.css'

import App from './App.jsx'

// Entrance animations are keyed off this class, so without JS nothing starts hidden.
document.documentElement.classList.add('js')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
