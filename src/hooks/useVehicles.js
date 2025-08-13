import { useEffect, useState } from 'react'
import { listVehicles } from '../api/vehicles'
import { useUIStore } from '../store/uiStore'

export function useVehicles() {
  const { page, limit, q, status } = useUIStore()
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    listVehicles({ page, limit, q, status })
      .then(({ data, total }) => {
        setData(data)
        setTotal(total)
      })
      .finally(() => setLoading(false))
  }, [page, limit, q, status])

  return { data, total, loading }
}