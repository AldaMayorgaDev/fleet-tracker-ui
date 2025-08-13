import api from './http'

export async function listVehicles({ page = 1, limit = 10, q = '', status = '' } = {}) {
  const norm = (s) => String(s ?? '').toLowerCase()
  const qn = norm(q)

  const params = {}
  if (status) params.status = status

  const res = await api.get('/vehicles', { params })
  const all = Array.isArray(res.data) ? res.data : []


  const sorted = [...all].sort((a, b) => Number(a.id) - Number(b.id))

  // Filtro por q (placa, marca, modelo, año, estado)
  const filtered = qn
    ? sorted.filter(v =>
        norm(v.licensePlate).includes(qn) ||
        norm(v.make).includes(qn) ||
        norm(v.model).includes(qn) ||
        String(v.year).includes(qn) ||
        norm(v.status).includes(qn)
      )
    : sorted

  const total = filtered.length
  const start = (Number(page) - 1) * Number(limit)
  const end = start + Number(limit)
  const data = filtered.slice(start, end)

  return { data, total }
}

export const getVehicle = (id) => api.get(`/vehicles/${id}`).then(r => r.data)
export const createVehicle = (data) => api.post('/vehicles', data).then(r => r.data)
export const updateVehicle = (id, data) => api.put(`/vehicles/${id}`, data).then(r => r.data)
export const deleteVehicle = (id) => api.delete(`/vehicles/${id}`).then(r => r.data)
