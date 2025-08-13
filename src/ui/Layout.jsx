// Layout basico 
import { Outlet, NavLink } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 dark:bg-neutral-900 dark:text-neutral-100">
      <header className="bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex gap-4 items-center">
          <NavLink to="/" className="font-semibold tracking-tight">FleetTracker</NavLink>
          <NavLink to="/vehicles/new" className="ml-auto underline decoration-white/40 hover:decoration-white">➕ Nuevo</NavLink>
        </div>
      </header>
      <main className="flex-1 px-4 md:px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}