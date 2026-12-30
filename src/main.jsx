import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/js/dist/collapse'
import '@fontsource/lilita-one'
import '@fontsource-variable/onest'
import './style.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
