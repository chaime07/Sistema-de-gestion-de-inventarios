# Documento de Requisitos de Software (SRS)
## Sistema de Gestión de Inventarios

**Versión:** 1.0  
**Sprint:** Semana 1 — Análisis y Diseño  
**Stack Tecnológico:** Laravel (PHP 8.2+), MySQL 8.0+, Bootstrap 5  

---

## 1. Identificación del Problema y Alcance

### 1.1 Planteamiento del Problema
Las pequeñas y medianas empresas (PyMEs) que gestionan sus existencias mediante hojas de cálculo dispersas o registros manuales enfrentan problemas críticos de control operativo:

- **Desfase de inventario:** Diferencias frecuentes entre el stock físico en almacén y el registrado en documentos.
- **Falta de trazabilidad:** Imposibilidad de auditar quién registró una entrada o salida, en qué fecha y bajo qué motivo o documento de respaldo.
- **Quiebres de stock y sobrestock:** Ausencia de alertas tempranas cuando un producto alcanza su umbral mínimo, provocando pérdidas de ventas o compras de emergencia costosas.
- **Baja visibilidad gerencial:** Dificultad para calcular rápidamente la valoración total del inventario, identificar productos de mayor rotación o evaluar el desempeño de proveedores.

### 1.2 Objetivo del Sistema
Desarrollar una aplicación web centralizada para **registrar productos, entradas, salidas y existencias en tiempo real**, organizada en cinco módulos principales (**Productos, Categorías, Proveedores, Movimientos y Reportes**), que garantice la integridad de los datos, la trazabilidad de cada transacción y la generación ágil de reportes gerenciales.

---

## 2. Definición de Usuarios y Roles

El sistema contempla tres roles principales con control de acceso basado en permisos (RBAC):

| Rol | Descripción | Responsabilidades Principales |
| :--- | :--- | :--- |
| **Administrador** | Responsable técnico y operativo del sistema. | Gestión completa de usuarios y roles, configuración de parámetros globales, CRUD total sobre productos, categorías, proveedores, anulación/ajuste de movimientos y acceso a todos los reportes y bitácoras. |
| **Almacenista / Operador** | Personal encargado de la operación diaria en bodega. | Registro de entradas (compras, devoluciones) y salidas (despachos, mermas, ventas), consulta de catálogo de productos, verificación de existencias y actualización de datos básicos de productos/proveedores según permisos. |
| **Auditor / Gerente** | Personal directivo o de control interno. | Acceso en modo lectura a todo el catálogo, historial de movimientos y bitácora de auditoría; generación y exportación de reportes de valoración, stock bajo y movimientos por rango de fechas. |

---

## 3. Requisitos Funcionales (RF)

### 3.1 Módulo de Autenticación y Control de Acceso
- **RF-01:** El sistema debe permitir el inicio y cierre de sesión seguro mediante correo electrónico y contraseña cifrada.
- **RF-02:** El sistema debe restringir las acciones disponibles en cada módulo según el rol asignado al usuario (`Administrador`, `Almacenista`, `Auditor`).

### 3.2 Módulo de Productos
- **RF-03:** El sistema debe permitir registrar nuevos productos con los siguientes campos obligatorios: código SKU único, nombre, categoría, proveedor principal, unidad de medida, precio de compra, precio de venta, stock mínimo y stock inicial.
- **RF-04:** El sistema debe permitir consultar, buscar (por SKU, nombre o código de barras) y filtrar productos por categoría, proveedor y estado de stock (`Disponible`, `Stock Bajo`, `Agotado`).
- **RF-05:** El sistema debe permitir editar la información descriptiva, precios y umbral de stock mínimo de un producto existente, sin alterar directamente el stock físico (el stock solo debe modificarse mediante el módulo de Movimientos).
- **RF-06:** El sistema debe permitir la desactivación o eliminación lógica (*soft delete*) de productos que no deban comercializarse más, conservando su historial en movimientos pasados.
- **RF-07:** El sistema debe calcular y mostrar automáticamente el estado del producto comparando `stock_actual` contra `stock_minimo`.

### 3.3 Módulo de Categorías
- **RF-08:** El sistema debe permitir crear, listar, editar y desactivar categorías de productos (nombre único, descripción y estado).
- **RF-09:** El sistema debe impedir la eliminación física de una categoría que tenga productos activos asociados, ofreciendo en su lugar la desactivación o reasignación.
- **RF-10:** El sistema debe mostrar la cantidad de productos asociados a cada categoría.

### 3.4 Módulo de Proveedores
- **RF-11:** El sistema debe permitir registrar, consultar, editar y desactivar proveedores (razón social, identificación fiscal/NIT/RUC única, nombre de contacto, teléfono, correo electrónico, dirección y estado).
- **RF-12:** El sistema debe permitir consultar el historial de productos y entradas asociadas a un proveedor específico.
- **RF-13:** El sistema debe validar la unicidad de la identificación fiscal del proveedor antes de guardar el registro.

### 3.5 Módulo de Movimientos (Entradas y Salidas)
- **RF-14:** El sistema debe permitir registrar **Entradas** de inventario (ej. compra a proveedor, devolución de cliente, ajuste positivo), incrementando atómicamente el `stock_actual` del producto.
- **RF-15:** El sistema debe permitir registrar **Salidas** de inventario (ej. despacho/venta, consumo interno, merma/daño, ajuste negativo), decrementando atómicamente el `stock_actual` del producto.
- **RF-16:** El sistema debe validar en toda salida que la cantidad solicitada sea mayor a cero y **no supere el `stock_actual` disponible**, bloqueando la operación en caso contrario.
- **RF-17:** Cada movimiento debe almacenar automáticamente: usuario responsable, fecha y hora exacta, tipo de movimiento (`entrada`, `salida`, `ajuste`), cantidad, stock anterior, stock resultante, costo unitario y número de documento o motivo de referencia.
- **RF-18:** El sistema debe ofrecer una vista de historial (Kardex) con filtros por producto, tipo de movimiento, usuario y rango de fechas.

### 3.6 Módulo de Reportes y Dashboard
- **RF-19:** El sistema debe presentar un Dashboard principal con KPIs en tiempo real: total de productos activos, valoración total del inventario, cantidad de productos con stock bajo/agotado y total de movimientos del mes.
- **RF-20:** El sistema debe incluir visualizaciones gráficas de: (a) comparativa de entradas vs. salidas por período y (b) distribución de stock o productos por categoría.
- **RF-21:** El sistema debe generar un **Reporte de Stock Bajo / Reposición** listando productos cuyo `stock_actual <= stock_minimo`, ordenados por criticidad.
- **RF-22:** El sistema debe generar un **Reporte de Movimientos por Rango de Fechas** con totales agrupados por tipo de operación.
- **RF-23:** El sistema debe generar un **Reporte de Valoración de Inventario** calculando el valor total por producto (`stock_actual * precio_compra`) y el consolidado por categoría.
- **RF-24:** El sistema debe permitir exportar los reportes a formatos estándar (CSV / Excel o PDF).

---

## 4. Requisitos No Funcionales (RNF)

### 4.1 Seguridad
- **RNF-01:** Las contraseñas de usuario deben almacenarse utilizando hashing seguro (`bcrypt` o `Argon2id` provisto por Laravel).
- **RNF-02:** Todos los formularios web deben incluir protección contra ataques CSRF (*Cross-Site Request Forgery*) y sanitización contra XSS e inyección SQL mediante Eloquent ORM / consultas parametrizadas.
- **RNF-03:** El acceso a rutas y acciones debe validarse en servidor mediante *Middleware* y *Policies* de Laravel, independientemente de lo oculto en la interfaz.
- **RNF-04:** Las operaciones de actualización de stock deben ejecutarse dentro de transacciones ACID de base de datos (`DB::transaction`) con bloqueo pesimista (`lockForUpdate`) para evitar condiciones de carrera.

### 4.2 Rendimiento y Escalabilidad
- **RNF-05:** Las consultas de listado (productos, movimientos) deben implementar paginación del lado del servidor (15–25 registros por página) y carga ansiosa (*eager loading*) para evitar el problema N+1.
- **RNF-06:** El tiempo de respuesta promedio para vistas estándar y búsquedas indexadas no debe superar los **1.5 segundos** bajo una carga concurrente de hasta 30 usuarios.
- **RNF-07:** La base de datos debe contar con índices en claves foráneas, SKU, fechas de movimiento y campos de búsqueda frecuente.

### 4.3 Usabilidad y Diseño UI/UX
- **RNF-08:** La interfaz debe ser completamente responsiva (*mobile-first*), adaptable a pantallas de escritorio, tabletas y móviles utilizando **Bootstrap 5**.
- **RNF-09:** El diseño debe mantener una jerarquía visual limpia: barra lateral de navegación persistente, tarjetas de métricas claras, tablas legibles con estados codificados por color y retroalimentación inmediata (alertas/toasts) ante acciones del usuario.
- **RNF-10:** Todos los formularios deben mostrar mensajes de validación claros en español, tanto en cliente como en servidor.

### 4.4 Restricciones Tecnológicas
- **RNF-11 (Backend):** Framework **Laravel** (versión 10.x u 11.x) sobre PHP 8.2+.
- **RNF-12 (Base de Datos):** Motor relacional **MySQL 8.0+** (o MariaDB 10.6+ compatible) con juego de caracteres `utf8mb4_unicode_ci`.
- **RNF-13 (Frontend):** Motor de plantillas **Blade**, framework CSS **Bootstrap 5.3+**, **Bootstrap Icons** y **Chart.js** para visualización de datos.
