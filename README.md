# Sistema de Gestión de Inventarios

Aplicación web empresarial para registrar productos, entradas, salidas y existencias en tiempo real, con trazabilidad por usuario, control de stock mínimo y reportes gerenciales.

## Stack Tecnológico

- **Backend:** Laravel (PHP 8.2+)
- **Base de Datos:** MySQL 8.0+
- **Frontend:** Blade + Bootstrap 5.3 + Bootstrap Icons + Chart.js

---

## Entregables — Sprint 1: Análisis y Diseño

| Entregable | Descripción | Enlace |
| :--- | :--- | :--- |
| **Documento de Requisitos (SRS)** | Problemática, roles, 24 requisitos funcionales y 13 no funcionales | [docs/documento_requisitos.md](./docs/documento_requisitos.md) |
| **Product Backlog (25 HU)** | 25 Historias de Usuario con criterios de aceptación en formato Gherkin | [docs/backlog.md](./docs/backlog.md) |
| **Modelo Entidad-Relación** | Diagrama MER en Mermaid.js y convenciones para migraciones Laravel | [docs/modelo_er.md](./docs/modelo_er.md) |
| **Script SQL Base** | DDL para MySQL 8.0+ con claves foráneas, índices y restricciones | [docs/schema.sql](./docs/schema.sql) |
| **Casos de Prueba y SQL** | Matriz de 10 casos de prueba clave y 5 consultas SQL de reportes | [docs/casos_prueba_base.md](./docs/casos_prueba_base.md) |
| **Prototipo Interactivo** | Maqueta navegable (Dashboard, Productos, Categorías, Proveedores, Movimientos, Reportes) | [mockups/prototipo/index.html](./mockups/prototipo/index.html) |

---

## Cómo abrir el prototipo

1. **Directamente en el navegador:** Abre el archivo `mockups/prototipo/index.html` haciendo doble clic desde tu explorador de archivos.
2. **Con servidor local:**
   ```bash
   python -m http.server 8080 -d mockups/prototipo
   ```
   Luego visita `http://localhost:8080`.

---

## Estructura del Proyecto

```text
├── docs/                          # Documentación de análisis y diseño
│   ├── backlog.md
│   ├── casos_prueba_base.md
│   ├── documento_requisitos.md
│   ├── modelo_er.md
│   └── schema.sql
└── mockups/                       # Maquetas y prototipos
    └── prototipo/                 # Prototipo web interactivo
        ├── index.html             # Estructura principal (layout, vistas y modales)
        ├── css/
        │   ├── styles.css         # Variables, layout, sidebar, topbar y responsive
        │   └── components.css     # Tarjetas, KPIs, tablas y badges de estado
        └── js/
            ├── app.js             # Punto de entrada e inicialización
            ├── core/
            │   └── navigation.js  # Navegación entre vistas y búsqueda global
            ├── data/
            │   └── mockData.js    # Datos iniciales de demostración
            ├── modules/           # Lógica de cada módulo (dashboard, CRUD, reportes)
            │   ├── categories.js
            │   ├── dashboard.js
            │   ├── movements.js
            │   ├── products.js
            │   ├── reports.js
            │   ├── proveedores.js
            │   └── users.js
            └── utils/
                └── helpers.js     # Formateadores, utilidades y toasts
```
