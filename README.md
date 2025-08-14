# 🚗 FleetTracker UI

Aplicación **React**  para la gestión de flotas, con búsqueda, filtros, paginación y CRUD completo.

Incluye integración con mapas y un diseño responsivo optimizado para desktop, tablet y móvil.

---

## 📜 Índice

1. Características
2. Estructura del proyecto
3. Instalación y ejecución
4. Uso de la aplicación
5. Diseño y estilos
6. Decisiones técnicas

---

## ✨ Características

- 🔍 **Búsqueda en tiempo real** con debounce para optimizar el rendimiento.
- 🎯 **Filtro por estado** (Disponible, En servicio, Taller).
- 📄 **Paginación en cliente** con conteo de resultados.
- 🗺️ **Detalle de vehículo** con mapa (Leaflet) y datos organizados en una sola card.
- 🛠 **CRUD completo**: crear, editar y eliminar con confirmación mediante SweetAlert2.
- 📱 **Diseño responsivo** para escritorio, tablet y dispositivos móviles.
- 🏷 **Badges de estado** con colores estandarizados y tamaños consistentes.

---

## 📂 Estructura del proyecto

```
src/
  data/db.json  # Base de datos mock para json-server
  api/          # Funciones para consumo de API (axios)
  pages/        # Páginas principales
  ui/           # Componentes reutilizables (formularios, tablas, modales, etc.)
  store/        # Estado global con Zustand
  hooks/        # Custom hooks
  App.jsx       # Configuración principal de rutas
  main.jsx      # Punto de entrada de la app

```

---

## ⚙️ Instalación y ejecución

1. **Clonar repositorio**
    
    ```bash
    git clone https://github.com/AldaMayorgaDev/fleet-tracker-ui.git
    cd fleettracker-ui
    
    ```
    
2. **Instalar dependencias**
    
    ```bash
    npm install
    
    ```
    
3. **Ejecutar API mock**
    
    ```bash
    npm run mock
    
    ```
    
4. **Ejecutar frontend**
    
    ```bash
    npm run dev
    
    ```
    

---

## 🖱 Uso de la aplicación

- **Listado de vehículos**: búsqueda y filtrado en tiempo real.
- **Crear vehículo**: botón "Nuevo" en la barra de navegación.
- **Editar vehículo**: botón "Editar" en el detalle.
- **Eliminar vehículo**: desde el listado, con confirmación.
- **Ver ubicación**: en el detalle, con mapa interactivo.

---

## 🎨 Diseño y estilos

- **Framework CSS**: Tailwind CSS.
- **Paleta principal**:
    - Indigo → Elementos principales (botones primarios, encabezados).
    - Slate → Textos y fondos secundarios.
    - Emerald → Estado "Disponible".
    - Amber → Estado "En servicio".
    - Rose → Estado "Taller".
- **Badges**:
    - Mismo tamaño y bordes redondeados.
    - Colores por estado:
        - 🟢 Disponible
        - 🟡 En servicio
        - 🔴 Taller

---

## 🧠 Decisiones técnicas

- **Estado global** con Zustand para filtros y paginación, evitando prop drilling.
- **Paginación y búsqueda en cliente** para simplificar integración con `json-server`.
- **Inicialización perezosa** en formularios (`useState` con función inicial) para prevenir loops de render.
- **Mapas con Leaflet** para control total del estilo y los marcadores.
- **Uso de SweetAlert2** para confirmaciones y feedback visual.