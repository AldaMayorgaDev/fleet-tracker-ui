import { useEffect, useState } from 'react'
import { listVehicles } from '../api/vehicles'
import { useUIStore } from '../store/uiStore'
import { useDebouncedValue } from './useDebouncedValue'

/**
 * useVehicles
 * Hook que centraliza la carga de vehículos con:
 * - búsqueda con debounce
 * - paginación
 * - filtrado por estado
 * - control de loading / error
 * - recarga manual
 * @returns {{ data: Array, total: number, loading: boolean, error: string|null, reload: () => void }}
 */
export function useVehicles() {
  // Extraer estado de UI global (Zustand): página, límite, query, estado y setter de página
  const { page, limit, q: rawQ, status, setPage } = useUIStore()

  // Aplica debounce a la query para no disparar fetch en cada tecla (300ms)
  const q = useDebouncedValue(rawQ, 300)

  // Estados locales del hook
  const [data, setData] = useState([])       // Datos paginados a renderizar
  const [total, setTotal] = useState(0)      // Total de resultados (antes de paginar)
  const [loading, setLoading] = useState(false) // Indicador de carga
  const [error, setError] = useState(null)      // Mensaje de error si falla la carga
  const [reloadKey, setReloadKey] = useState(0) // Clave para forzar recargas manuales

  // Efecto: cargar datos cuando cambian los parámetros que afectan la consulta
  useEffect(() => {
    let alive = true // Flag de vida para evitar setState si el componente se desmonta

    setLoading(true)   // inicia loading
    setError(null)     // limpia error previo

    // Llama a la API (o capa que simule API) con página, límite, búsqueda debounced y estado
    listVehicles({ page, limit, q, status })
      .then(({ data, total }) => {
        if (!alive) return          // si el efecto fue limpiado, no actualiza estados
        setData(data)               // guarda los datos paginados
        setTotal(total)             // guarda el total de coincidencias
      })
      .catch(() => alive && setError('No se pudo cargar la información')) // setea error si falla
      .finally(() => alive && setLoading(false)) // apaga loading si sigue “vivo”

    // limpieza del efecto: marca como “no vivo” para bloquear updates pendientes
    return () => { alive = false }
  }, [page, limit, q, status, reloadKey])

  // si la página actual queda fuera de rango tras un cambio de total/limit, corrige a la última válida
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(total / limit)) // al menos 1 página
    if (page > totalPages) setPage(totalPages)               // corrige página si es mayor a totalPages
  }, [total, limit, page, setPage])

  // cuando creas, editas o borras un vehículo, y quieres que la lista se actualice, aunque los filtros (page, q, status) no hayan cambiado.
  const reload = () => setReloadKey(k => k + 1)

  // Devuelve todo lo necesario para la UI
  return { data, total, loading, error, reload }
}
