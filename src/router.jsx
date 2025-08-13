import { createBrowserRouter } from 'react-router-dom'
import Layout from './ui/Layout'
import VehiclesPage from './pages/VehiclesPage'
import VehicleDetail from './pages/VehicleDetail'
import VehicleNew from './pages/VehicleNew'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <VehiclesPage /> },
      { path: 'vehicles/new', element: <VehicleNew /> },
      { path: 'vehicles/:id', element: <VehicleDetail /> }
    ]
  }
])