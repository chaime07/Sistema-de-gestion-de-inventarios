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
| **Prototipo Interactivo** | Maqueta navegable (Dashboard, Productos, Categorías, Proveedores, Movimientos, Reportes) | [prototipo/index.html](./prototipo/index.html) |

---

## Cómo abrir el prototipo

1. **Directamente en el navegador:** Abre el archivo `prototipo/index.html` haciendo doble clic desde tu explorador de archivos.
2. **Con servidor local:**
   ```bash
   python -m http.server 8080 -d prototipo
   ```
   Luego visita `http://localhost:8080`.
