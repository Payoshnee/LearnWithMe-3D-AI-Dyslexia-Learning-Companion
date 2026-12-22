import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import LiveApp from './LiveApp'
createRoot(document.getElementById('root')).render(<React.StrictMode><LiveApp /></React.StrictMode>)
