import api from './http'

export async function listVehicles({ page = 1, limit = 10, q = '', status = '' } = {}) {
  const params = { _page: page, _limit: limit }
  if (q) params.q = q
  if (status) params.status = status

  const res = await api.get('/vehicles', { params })
  const total = Number(res.headers['x-total-count'] ?? res.data.length)
  return { data: res.data, total }
}

export const getVehicle = (id) => api.get(`/vehicles/${id}`).then(r => r.data)
export const createVehicle = (data) => api.post('/vehicles', data).then(r => r.data)
export const updateVehicle = (id, data) => api.put(`/vehicles/${id}`, data).then(r => r.data)
export const deleteVehicle = (id) => api.delete(`/vehicles/${id}`).then(r => r.data)