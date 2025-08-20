/*
Instancia de Axios para manejar las peticiones HTTP dentro de la aplicación.
  -Se establecen cabeceras por defecto (Content-Type: application/json) para 
  enviar y recibir datos en formato JSON.
  - Exportó instancia, para usar api.get(), api.post(), api.put(), api.delete(), etc. sin repetir configuración en todo el proyecto.
**/
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
})

export default api