import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { SistemaProvider } from './Context/index.jsx'

createRoot(document.getElementById('root')).render(
  <SistemaProvider>
    <App />
  </SistemaProvider>
  ,
)
