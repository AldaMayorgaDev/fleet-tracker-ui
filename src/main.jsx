// Importa StrictMode, que ayuda a detectar prácticas inseguras o warnings en React
import { StrictMode } from 'react'

// Importa createRoot, la nueva API de React 18 para renderizar en el DOM
import { createRoot } from 'react-dom/client'

// Importa RouterProvider de React Router, encargado de proveer el router a toda la app
import { RouterProvider } from 'react-router-dom'

// Importa el router que definiste en router.jsx
import { router } from './router'

// Importa tus estilos globales (Tailwind + CSS custom)
import './index.css'


// Busca el elemento con id="root" en tu index.html y monta ahí la app
createRoot(document.getElementById('root')).render(
  // StrictMode envuelve la app para mostrar advertencias en desarrollo
  <StrictMode>
    {/* Proveemos el router a toda la aplicación */}
    <RouterProvider router={router} />
  </StrictMode>,
)
