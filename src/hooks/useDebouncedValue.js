import { useEffect, useState } from 'react'

/* Custom hook: useDebouncedValue
Este hook recibe un valor y devuelve ese mismo valor, pero con un retraso controlado (debounce). 
Útil para evitar ejecuciones constantes mientras el usuario escribe o cuando cambian valores muy rápido (ej: búsquedas en vivo).
*/

export function useDebouncedValue(value, delay = 300) {
  // Estado que almacena el valor "debounced" (con retraso), es el valor recibido
  const [debounced, setDebounced] = useState(value)

  // se ejecuta cada vez que cambia "value" o "delay"
  useEffect(() => {
    // Crea un temporizador que actualiza el estado después del tiempo indicado
    const id = setTimeout(() => setDebounced(value), delay)
    // Limpieza: si "value" cambia antes de que termine el tiempo,
    // se cancela el temporizador anterior para evitar actualizaciones innecesarias.
    return () => clearTimeout(id)
  }, [value, delay]) 

  return debounced
}
