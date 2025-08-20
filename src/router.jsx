// Importa el creador de routers para apps web (usa la API moderna de React Router v6+)
import { createBrowserRouter } from 'react-router-dom'

// Importa los componentes de página y el layout base
import Layout from './ui/Layout'
import VehiclesPage from './pages/VehiclesPage'
import VehicleDetail from './pages/VehicleDetail'
import VehicleNew from './pages/VehicleNew'

// Crea y exporta el router de la aplicación
export const router = createBrowserRouter([
  {
    // Ruta raíz del sitio
    path: '/',
    // Elemento que se renderiza en esta ruta y que contiene un <Outlet /> para anidar hijos
    element: <Layout />,
    // Rutas hijas que se renderizarán dentro del <Outlet /> del Layout
    children: [
      {
        // Ruta índice: se renderiza cuando la ruta padre ("/") se visita sin subruta
        index: true,
        element: <VehiclesPage />, // Página principal (lista, filtros, etc.)
      },
      {
        // Página para crear un vehículo nuevo ("/vehicles/new")
        path: 'vehicles/new',
        element: <VehicleNew />,
      },
      {
        // Página de detalle/edición de un vehículo por id dinámico ("/vehicles/:id")
        path: 'vehicles/:id',
        element: <VehicleDetail />,
      },
    ],
  },
])
