// Importa "Outlet" y "NavLink" de react-router-dom
// - Outlet: renderiza el componente hijo de la ruta actual
// - NavLink: enlace de navegación con estilos activos
import { Outlet, NavLink } from 'react-router-dom'

// Importa un ícono (signo de "+") desde Heroicons para usar en el botón "Nuevo"
import { PlusIcon } from '@heroicons/react/24/outline'

// Componente principal de Layout que define la estructura de la aplicación
export default function Layout() {
  return (
    // Contenedor general: ocupa toda la pantalla en alto (min-h-screen)
    // y organiza los hijos en columna (flex-col)
    <div className="min-h-screen flex flex-col">

      {/* Header superior con borde inferior y fondo blanco */}
      <header className="border-b border-slate-200 bg-white">
        {/* Contenedor centrado (container-app) con flexbox para separar logo y navegación */}
        <div className="container-app flex items-center justify-between h-14">
          
          {/* Logo / enlace principal que lleva a la ruta raíz "/" */}
          <NavLink to="/" className="font-semibold text-slate-900">
            FleetTracker
          </NavLink>

          {/* Menú de navegación (parte derecha del header) */}
          <nav className="flex items-center gap-2">
            {/* Enlace hacia "/vehicles/new" con estilo de botón primario */}
            <NavLink to="/vehicles/new" className="btn btn-primary">
              {/* Icono de "+" */}
              <PlusIcon className="w-5 h-5" />
              {/* Texto "Nuevo" visible solo en pantallas sm o mayores */}
              <span className="hidden sm:inline">Nuevo</span>
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Contenido principal de la página */}
      <main className="flex-1">
        {/* Contenedor con padding vertical */}
        <div className="container-app py-4 sm:py-6">
          {/* Outlet de React Router: aquí se renderiza la página hija */}
          <Outlet />
        </div>
      </main>
    </div>
  )
}
