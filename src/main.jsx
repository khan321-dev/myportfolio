import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TamboProvider } from '@tambo-ai/react'
import { tamboComponents } from './tamboComponents'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TamboProvider
      apiKey={import.meta.env.VITE_TAMBO_API_KEY}
      components={tamboComponents}
    >
      <App />
    </TamboProvider>
  </StrictMode>,
)
