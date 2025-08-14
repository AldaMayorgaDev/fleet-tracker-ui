
import { useEffect, useState } from 'react'
import { listVehicles } from '../api/vehicles'
import { useUIStore } from '../store/uiStore'
import { useDebouncedValue } from './useDebouncedValue'

export function useVehicles() {
  const { page, limit, q: rawQ, status, setPage } = useUIStore()
  const q = useDebouncedValue(rawQ, 300)
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0) 

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)
    listVehicles({ page, limit, q, status })
      .then(({ data, total }) => {
        if (!alive) return
        setData(data)
        setTotal(total)
      })
      .catch(() => alive && setError('No se pudo cargar la información'))
      .finally(() => alive && setLoading(false))
    return () => { alive = false }
  }, [page, limit, q, status, reloadKey])

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(total / limit))
    if (page > totalPages) setPage(totalPages)
  }, [total, limit, page, setPage])

  const reload = () => setReloadKey(k => k + 1)

  return { data, total, loading, error, reload }
}
