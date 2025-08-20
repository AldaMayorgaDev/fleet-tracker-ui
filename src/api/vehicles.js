import api from './http' 

// Función para listar vehículos con soporte de búsqueda, filtrado, ordenamiento y paginación
export async function listVehicles({ page = 1, limit = 10, q = '', status = '' } = {}) {
  // Normaliza un texto a minúsculas
  const norm = (s) => String(s ?? '').toLowerCase()
  const qn = norm(q) // término de búsqueda normalizado

  // Construye los parámetros para la petición
  const params = {}
  if (status) params.status = status // solo agrega 'status' si viene definido

  // Petición GET a la API para obtener todos los vehículos
  const res = await api.get('/vehicles', { params })
  // Si la respuesta es un arreglo lo usamos, si no devolvemos []
  const all = Array.isArray(res.data) ? res.data : []

  // Ordena los vehículos por ID en orden ascendente
  const sorted = [...all].sort((a, b) => Number(a.id) - Number(b.id))

  // Filtra los resultados si hay un término de búsqueda `q`
  const filtered = qn
    ? sorted.filter(v =>
        norm(v.licensePlate).includes(qn) || // placa
        norm(v.make).includes(qn) ||         // marca
        norm(v.model).includes(qn) ||        // modelo
        String(v.year).includes(qn) ||       // año
        norm(v.status).includes(qn)          // estado
      )
    : sorted // si no hay búsqueda, se regresan todos

  // Calcula el total de vehículos filtrados
  const total = filtered.length
  // Calcula los índices de inicio y fin para la paginación
  const start = (Number(page) - 1) * Number(limit)
  const end = start + Number(limit)
  // Obtiene solo los registros de la página actual
  const data = filtered.slice(start, end)

  // Devuelve los datos paginados y el total de coincidencias
  return { data, total }
}

// ---------- CRUD para vehículos ----------

// Obtener un vehículo por su ID
export const getVehicle = (id) => api.get(`/vehicles/${id}`).then(r => r.data)

// Crear un nuevo vehículo
export const createVehicle = (data) => api.post('/vehicles', data).then(r => r.data)

// Actualizar un vehículo existente por ID
export const updateVehicle = (id, data) => api.put(`/vehicles/${id}`, data).then(r => r.data)

// Eliminar un vehículo por ID
export const deleteVehicle = (id) => api.delete(`/vehicles/${id}`).then(r => r.data)
