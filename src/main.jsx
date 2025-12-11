import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ExpensesContainer from './Component/ExpensesContainer.jsx'

createRoot(document.getElementById('root')).render(
  <>
    {/* <App /> */}
    <ExpensesContainer/>
    
 </>
 
)
