// Layout basico 
import { Outlet, NavLink } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-indigo-600 text-white p-4 flex gap-4">
        <NavLink to="/" className="font-bold">FleetTracker</NavLink>
        <NavLink to="/vehicles/new">➕ Nuevo</NavLink>
      </header>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}