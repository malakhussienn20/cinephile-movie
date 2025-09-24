import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { HeroUIProvider } from '@heroui/system'
import AuthContextProvider from './Contexts/AuthContext.jsx'
import { WatchlistProvider } from './Contexts/ListContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeroUIProvider>
      <AuthContextProvider>
        <WatchlistProvider> 
          <App />
        </WatchlistProvider>
      </AuthContextProvider>
    </HeroUIProvider>
  </StrictMode>,
)
