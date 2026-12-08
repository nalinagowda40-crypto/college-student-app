import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import Studentregistrationcomponent from './components/Studentregistrationcomponent.jsx'
import UseState from './components/UseState.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode>,
)
