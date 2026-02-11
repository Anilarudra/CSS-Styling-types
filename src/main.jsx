import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'

// import Person from '/components/Person.jsx'
import Style from '/Styling/Style.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
   <Style></Style>
  </StrictMode>,
)
