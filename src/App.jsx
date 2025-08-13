/* import { useUIStore } from './store/uiStore' */
function App() {
  /* const view = useUIStore(s => s.view) */

  return (
    <>
    {/* <pre className="mt-4 text-xs opacity-70">Vista actual: {view}</pre> */}
      <h1 className="text-center text-indigo-800">React</h1>
          <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-neutral-900 dark:text-neutral-100">
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-semibold tracking-tight">FleetTracker UI</h1>
        <p className="mt-2 text-sm opacity-80">Reto Técnico Frontend – Aldahir Mayorga Garcia</p>
        <div className="mt-6 rounded-2xl border border-black/10 dark:border-white/10 p-4">
          <span className="inline-flex items-center rounded-full px-3 py-1 text-sm border border-black/10 dark:border-white/20">Estado: En construcción...</span>
        </div>
      </div>
    </div>  
    </>
  )
}

export default App
