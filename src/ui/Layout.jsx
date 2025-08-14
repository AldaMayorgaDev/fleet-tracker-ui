// Layout basico 
// src/ui/Layout.jsx
import { Outlet, NavLink } from 'react-router-dom'
import { PlusIcon } from '@heroicons/react/24/outline'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-app flex items-center justify-between h-14">
          <NavLink to="/" className="font-semibold text-slate-900">FleetTracker</NavLink>
          <nav className="flex items-center gap-2">
            <NavLink to="/vehicles/new" className="btn btn-primary">
              <PlusIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Nuevo</span>
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <div className="container-app py-4 sm:py-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
