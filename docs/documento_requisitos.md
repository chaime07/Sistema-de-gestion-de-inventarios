# Especificación de Requisitos de Software (SRS)
## Sistema de Gestión de Inventarios (InvenPro)

**Estándar de referencia:** IEEE Std 830-1998 (*IEEE Recommended Practice for Software Requirements Specifications*)  
**Versión:** 1.1  
**Fecha:** 7 de diciembre de 2026  
**Estado:** Borrador inicial (Sprint 1 — Análisis y Diseño)  

---

### Control de Versiones

| Versión | Fecha | Descripción del cambio | Responsable |
| :--- | :--- | :--- | :--- |
| 1.0 | 2026-12-06 | Creación inicial del documento de requisitos (RF-01 a RF-24 y RNF-01 a RNF-13). | Equipo de Análisis y Desarrollo |
| 1.1 | 2026-12-07 | Reestructuración formal del SRS bajo el estándar IEEE Std 830-1998 con matrices RBAC y de trazabilidad. | Equipo de Análisis y Desarrollo |

---

## Tabla de Contenido

1. [Introducción](#1-introducción)
   - [1.1 Propósito](#11-propósito)
   - [1.2 Alcance](#12-alcance)
   - [1.3 Definiciones, acrónimos y abreviaturas](#13-definiciones-acrónimos-y-abreviaturas)
   - [1.4 Referencias](#14-referencias)
   - [1.5 Visión general del documento](#15-visión-general-del-documento)
2. [Descripción General](#2-descripción-general)
   - [2.1 Perspectiva del producto](#21-perspectiva-del-producto)
   - [2.2 Funciones del producto](#22-funciones-del-producto)
   - [2.3 Características de los usuarios](#23-características-de-los-usuarios)
   - [2.4 Restricciones](#24-restricciones)
   - [2.5 Suposiciones y dependencias](#25-suposiciones-y-dependencias)
   - [2.6 Distribución de requisitos](#26-distribución-de-requisitos)
3. [Requisitos Específicos](#3-requisitos-específicos)
   - [3.1 Requisitos de interfaces externas](#31-requisitos-de-interfaces-externas)
   - [3.2 Requisitos funcionales](#32-requisitos-funcionales)
   - [3.3 Requisitos de rendimiento](#33-requisitos-de-rendimiento)
   - [3.4 Restricciones de diseño](#34-restricciones-de-diseño)
   - [3.5 Atributos del sistema de software](#35-atributos-del-sistema-de-software)
   - [3.6 Otros requisitos (Base de datos lógica y reglas de negocio)](#36-otros-requisitos-base-de-datos-lógica-y-reglas-de-negocio)
4. [Apéndices](#4-apéndices)
   - [Apéndice A: Matriz de permisos por rol (RBAC)](#apéndice-a-matriz-de-permisos-por-rol-rbac)
   - [Apéndice B: Matriz de trazabilidad (Módulo ↔ HU ↔ RF ↔ Entidad)](#apéndice-b-matriz-de-trazabilidad-módulo--hu--rf--entidad)

---

## 1. Introducción

### 1.1 Propósito
El propósito de este documento es definir de manera formal, completa e inequívoca los requisitos funcionales, no funcionales, de interfaz, de datos y de calidad del **Sistema de Gestión de Inventarios (InvenPro)**, siguiendo la estructura recomendada por el estándar **IEEE Std 830-1998**.

Este documento está dirigido a:
- **Equipo de desarrollo (Backend y Frontend):** como base técnica para implementar migraciones, modelos, controladores, políticas de acceso y vistas Blade.
- **Equipo de aseguramiento de la calidad (QA):** como criterio de verificación y validación frente a los requisitos, casos de prueba y criterios de aceptación.
- **Gerencia y operación de almacén:** como acuerdo formal sobre el alcance, reglas de negocio y capacidades del Producto Mínimo Viable (MVP).

### 1.2 Alcance
El sistema a desarrollar es una **Aplicación Web centralizada de Gestión de Inventarios** orientada a pequeñas y medianas empresas (PyMEs), construida sobre **PHP 8.2+ (Laravel 10.x/11.x MVC)** y **MySQL 8.0+**, con interfaz web responsiva (**Blade, HTML5, CSS3, JavaScript y Bootstrap 5.3+**) y visualización estadística (**Chart.js**).

El MVP cubre **6 módulos funcionales** (`Autenticación y Usuarios`, `Categorías`, `Proveedores`, `Productos`, `Movimientos (Kardex)` y `Reportes y Dashboard`) y **3 roles de usuario** (`Administrador`, `Almacenista / Operador` y `Auditor / Gerente`), permitiendo:
- Centralizar el catálogo de productos, categorías y proveedores con integridad referencial.
- Registrar entradas, salidas y ajustes de inventario de forma atómica y transaccional, conservando trazabilidad completa por usuario, fecha, documento de referencia y saldos (`previous_stock` y `new_stock`).
- Detectar automáticamente productos en estado **Stock Bajo** (`current_stock <= min_stock`) o **Agotado** (`current_stock = 0`).
- Generar dashboards con KPIs en tiempo real, gráficos comparativos y reportes exportables (CSV / Excel o PDF).

**Fuera del alcance del MVP:** facturación electrónica / punto de venta (POS), contabilidad general, gestión multi-bodega avanzada con transferencias entre sucursales y aplicaciones móviles nativas.

### 1.3 Definiciones, acrónimos y abreviaturas

| Término / Acrónimo | Definición |
| :--- | :--- |
| **SRS** | *Software Requirements Specification* (Especificación de Requisitos de Software). |
| **MVP** | *Minimum Viable Product* (Producto Mínimo Viable). |
| **RF / RNF** | Requisito Funcional / Requisito No Funcional. |
| **HU** | Historia de Usuario del Product Backlog. |
| **MER** | Modelo Entidad-Relación. |
| **RBAC** | *Role-Based Access Control* (Control de Acceso Basado en Roles). |
| **SKU** | *Stock Keeping Unit*, código único identificador de cada producto en el catálogo. |
| **Kardex** | Registro cronológico e inmutable de entradas, salidas y ajustes de inventario con saldo anterior y resultante. |
| **Stock Bajo** | Estado automático asignado cuando `current_stock > 0` y `current_stock <= min_stock`. |
| **Agotado** | Estado automático asignado cuando `current_stock = 0`. |
| **ACID** | Propiedades de atomicidad, consistencia, aislamiento y durabilidad en transacciones de base de datos. |

### 1.4 Referencias
1. **IEEE Std 830-1998:** *IEEE Recommended Practice for Software Requirements Specifications*.
2. `README.md`: Descripción general, stack tecnológico e instrucciones de ejecución del prototipo.
3. `docs/backlog.md`: Product Backlog con 25 Historias de Usuario (`HU-01` a `HU-25`) en formato Gherkin.
4. `docs/modelo_er.md`: Modelo Entidad-Relación (5 entidades) y convenciones para migraciones Laravel.
5. `docs/schema.sql`: Script DDL base para MySQL 8.0+ con claves foráneas, índices y restricciones.
6. `docs/casos_prueba_base.md`: Matriz de 10 casos de prueba base y 5 consultas SQL de reportes.
7. [mockups/prototipo/index.html](../mockups/prototipo/index.html): Prototipo interactivo / mockups navegables del MVP (HTML5 + Bootstrap 5.3 + Chart.js).
8. [Mockups en Stitch](https://stitch.google.com/projects/14147025504909657794): Diseño visual de interfaces y mockups del sistema en Google Stitch.

### 1.5 Visión general del documento
El resto de este SRS se organiza conforme a la Sección 5 del estándar **IEEE Std 830-1998**:
- La **Sección 2 (Descripción General)** contextualiza la problemática de las PyMEs, resume las funciones de los 6 módulos, describe los 3 perfiles de usuario y establece restricciones y dependencias.
- La **Sección 3 (Requisitos Específicos)** detalla las interfaces externas, los 24 requisitos funcionales organizados por módulo, los requisitos de rendimiento, restricciones de diseño, atributos de calidad y el modelo lógico de base de datos.
- La **Sección 4 (Apéndices)** incluye la matriz de permisos por rol (RBAC) y la trazabilidad completa entre módulos, historias de usuario, requisitos funcionales y entidades del MER.

---

## 2. Descripción General

### 2.1 Perspectiva del producto
Las pequeñas y medianas empresas (PyMEs) que gestionan sus existencias mediante hojas de cálculo dispersas o registros manuales enfrentan problemas críticos de control operativo:
- **Desfase de inventario:** Diferencias frecuentes entre el stock físico en almacén y el registrado en documentos.
- **Falta de trazabilidad:** Imposibilidad de auditar quién registró una entrada o salida, en qué fecha y bajo qué motivo o documento de respaldo.
- **Quiebres de stock y sobrestock:** Ausencia de alertas tempranas cuando un producto alcanza su umbral mínimo, provocando pérdidas de ventas o compras de emergencia costosas.
- **Baja visibilidad gerencial:** Dificultad para calcular rápidamente la valoración total del inventario, identificar productos de mayor rotación o evaluar el desempeño de proveedores.

El **Sistema de Gestión de Inventarios (InvenPro)** es una aplicación web independiente (monolito modular bajo patrón **MVC** en **Laravel**) que centraliza toda la operación del almacén en una única base de datos relacional (**MySQL 8.0+**).

```text
[ Navegador Web (Blade + Bootstrap 5.3 + Chart.js) ]
                        │ HTTPS
                        ▼
[ Backend PHP 8.2+ / Laravel MVC + Middleware / Policies ]
                        │ Eloquent ORM (DB::transaction + lockForUpdate)
                        ▼
[ Base de Datos MySQL 8.0+ (5 Entidades MER) ]
```

### 2.2 Funciones del producto
El sistema agrupa sus capacidades en 6 módulos principales:
1. **Autenticación y Control de Acceso:** Inicio y cierre de sesión seguro, gestión de usuarios, asignación de 3 roles (`admin`, `almacenista`, `auditor`) y cambio/recuperación de contraseña.
2. **Categorías:** Creación, edición y desactivación lógica de categorías con nombre y slug únicos, protección ante borrado físico con productos activos y conteo de productos/unidades.
3. **Proveedores:** Registro con NIT/RUC único, razón social, datos de contacto, desactivación lógica y consulta de historial de productos y entradas suministradas.
4. **Productos:** Catálogo maestro con SKU único, código de barras, unidad de medida, precios de compra/venta (`DECIMAL(12,2)`), stock mínimo, cálculo automático de estado y protección contra edición directa del stock físico.
5. **Movimientos (Kardex):** Registro transaccional de entradas, salidas y ajustes con validación de stock disponible, bloqueo pesimista contra concurrencia (`lockForUpdate`), registro de saldo anterior/nuevo y filtros avanzados.
6. **Reportes y Dashboard:** Dashboard ejecutivo con KPIs en tiempo real y gráficos con Chart.js, reportes de stock bajo/reposición, valoración de inventario, movimientos por rango de fechas, baja rotación y exportación a CSV / Excel o PDF.

### 2.3 Características de los usuarios

| Rol (`role`) | Perfil y nivel técnico | Responsabilidades principales en el sistema |
| :--- | :--- | :--- |
| **`admin` (Administrador)** | Responsable técnico y operativo del sistema con dominio alto. | Gestión completa de usuarios y roles, configuración de parámetros globales, CRUD total sobre productos, categorías y proveedores, registro/ajuste de movimientos y acceso a todos los reportes y bitácoras. |
| **`almacenista` (Almacenista / Operador)** | Personal encargado de la operación diaria en bodega con dominio básico-medio. | Registro de entradas (compras, devoluciones) y salidas (despachos, mermas, ventas), consulta de catálogo de productos, verificación de existencias y actualización de datos básicos de productos/proveedores según permisos. |
| **`auditor` (Auditor / Gerente)** | Personal directivo o de control interno enfocado en análisis. | Acceso en modo lectura a todo el catálogo, historial de movimientos y bitácora de auditoría; generación y exportación de reportes de valoración, stock bajo y movimientos por rango de fechas. |

### 2.4 Restricciones
- **Tecnológicas:** Backend obligatorio en **Laravel (10.x u 11.x) sobre PHP 8.2+**; base de datos **MySQL 8.0+** (o MariaDB 10.6+ compatible) con codificación `utf8mb4_unicode_ci`; vistas en **Blade + Bootstrap 5.3+ + Bootstrap Icons + Chart.js**.
- **Regla crítica de stock:** El stock físico (`current_stock`) **no puede editarse directamente** desde la ficha del producto; toda variación debe registrarse obligatoriamente en el módulo de **Movimientos** para garantizar la trazabilidad del Kardex.
- **Integridad histórica:** Uso obligatorio de borrado lógico (`softDeletes`) en `categories`, `suppliers` y `products`, y restricción `ON DELETE RESTRICT` para preservar el historial en `inventory_movements`.
- **Precisión monetaria:** Todos los precios y costos unitarios deben almacenarse con tipo `DECIMAL(12,2)`, evitando errores de coma flotante (`FLOAT`/`DOUBLE`).
- **Control de versiones:** Desarrollo versionado en Git/GitHub siguiendo flujo de ramas (`main`, `develop`, ramas `feature/*`).

### 2.5 Suposiciones y dependencias
- Se asume que la PyME cuenta con acceso a un navegador web moderno (Google Chrome, Microsoft Edge o Mozilla Firefox) en equipos de escritorio, tabletas o dispositivos móviles.
- Se asume conectividad hacia el servidor web/base de datos institucional (o servidor local en despliegues internos).
- Para la exportación de reportes a PDF/Excel o renderizado de gráficos, se asume disponibilidad de las librerías configuradas (Bootstrap 5.3, Bootstrap Icons, Chart.js y paquetes de exportación del servidor).

### 2.6 Distribución de requisitos
Todos los requisitos funcionales (`RF-01` a `RF-24`) y no funcionales (`RNF-01` a `RNF-13`) descritos en la Sección 3 forman parte del alcance base del **MVP**. Cualquier funcionalidad fuera de alcance (como POS, multi-bodega o facturación electrónica) quedará para iteraciones posteriores tras el cierre del MVP.

---

## 3. Requisitos Específicos

### 3.1 Requisitos de interfaces externas

#### 3.1.1 Interfaces de usuario (UI)
- La interfaz web debe ser **100% responsiva** (*mobile-first*) usando **Bootstrap 5.3+** y plantillas **Blade**, siguiendo el diseño validado en los mockups de [Google Stitch](https://stitch.google.com/projects/14147025504909657794) y el prototipo interactivo ([mockups/prototipo/index.html](../mockups/prototipo/index.html)):
  - Barra lateral de navegación persistente (`sidebar`) colapsable en dispositivos móviles, con acceso directo a Dashboard, Productos, Categorías, Proveedores, Movimientos y Reportes.
  - Barra superior (`topbar`) con título contextual, búsqueda rápida global por SKU/nombre y accesos rápidos a creación de productos y movimientos.
  - Tarjetas de métricas (KPIs), tablas legibles con estados codificados por color (`Disponible`, `Stock Bajo`, `Agotado`; `Entrada`, `Salida`, `Ajuste`) y retroalimentación inmediata mediante alertas/toasts.
  - Mensajes de validación claros en español, tanto en cliente como en servidor.

#### 3.1.2 Interfaces de hardware
No requiere hardware especializado. Opera sobre servidores compatibles con PHP 8.2+ y MySQL 8.0+, y terminales cliente (PC, portátil, tablet o móvil) con navegador web moderno. Si se utilizan lectores de códigos de barras USB/Bluetooth en bodega, estos actúan como entrada estándar de teclado sobre el campo `barcode` / búsqueda.

#### 3.1.3 Interfaces de software
- **Motor de base de datos:** MySQL 8.0+ (o MariaDB 10.6+) gestionado mediante **Eloquent ORM**, migraciones y seeders de Laravel.
- **Visualización estadística:** **Chart.js** para gráficos de barras (comparativa mensual de entradas vs. salidas) y gráfico de dona (distribución de stock por categoría).
- **Exportación de datos:** Generación de reportes descargables en formatos **CSV / Excel o PDF**.

#### 3.1.4 Interfaces de comunicaciones
- Comunicación cliente-servidor mediante protocolo **HTTP/HTTPS**, con protección **CSRF** en todos los formularios web y gestión segura de sesiones.

---

### 3.2 Requisitos funcionales

#### 3.2.1 Módulo 1: Autenticación y Control de Acceso
- **RF-01:** El sistema debe permitir el inicio y cierre de sesión seguro mediante correo electrónico y contraseña cifrada.
- **RF-02:** El sistema debe restringir las acciones disponibles en cada módulo según el rol asignado al usuario (`Administrador`, `Almacenista`, `Auditor`).

#### 3.2.2 Módulo 2: Productos
- **RF-03:** El sistema debe permitir registrar nuevos productos con los siguientes campos obligatorios: código SKU único, nombre, categoría, proveedor principal, unidad de medida, precio de compra, precio de venta, stock mínimo y stock inicial.
- **RF-04:** El sistema debe permitir consultar, buscar (por SKU, nombre o código de barras) y filtrar productos por categoría, proveedor y estado de stock (`Disponible`, `Stock Bajo`, `Agotado`).
- **RF-05:** El sistema debe permitir editar la información descriptiva, precios y umbral de stock mínimo de un producto existente, sin alterar directamente el stock físico (el stock solo debe modificarse mediante el módulo de Movimientos).
- **RF-06:** El sistema debe permitir la desactivación o eliminación lógica (*soft delete*) de productos que no deban comercializarse más, conservando su historial en movimientos pasados.
- **RF-07:** El sistema debe calcular y mostrar automáticamente el estado del producto comparando `stock_actual` contra `stock_minimo`.

#### 3.2.3 Módulo 3: Categorías
- **RF-08:** El sistema debe permitir crear, listar, editar y desactivar categorías de productos (nombre único, descripción y estado).
- **RF-09:** El sistema debe impedir la eliminación física de una categoría que tenga productos activos asociados, ofreciendo en su lugar la desactivación o reasignación.
- **RF-10:** El sistema debe mostrar la cantidad de productos asociados a cada categoría.

#### 3.2.4 Módulo 4: Proveedores
- **RF-11:** El sistema debe permitir registrar, consultar, editar y desactivar proveedores (razón social, identificación fiscal/NIT/RUC única, nombre de contacto, teléfono, correo electrónico, dirección y estado).
- **RF-12:** El sistema debe permitir consultar el historial de productos y entradas asociadas a un proveedor específico.
- **RF-13:** El sistema debe validar la unicidad de la identificación fiscal del proveedor antes de guardar el registro.

#### 3.2.5 Módulo 5: Movimientos (Entradas y Salidas)
- **RF-14:** El sistema debe permitir registrar **Entradas** de inventario (ej. compra a proveedor, devolución de cliente, ajuste positivo), incrementando atómicamente el `stock_actual` del producto.
- **RF-15:** El sistema debe permitir registrar **Salidas** de inventario (ej. despacho/venta, consumo interno, merma/daño, ajuste negativo), decrementando atómicamente el `stock_actual` del producto.
- **RF-16:** El sistema debe validar en toda salida que la cantidad solicitada sea mayor a cero y **no supere el `stock_actual` disponible**, bloqueando la operación en caso contrario.
- **RF-17:** Cada movimiento debe almacenar automáticamente: usuario responsable, fecha y hora exacta, tipo de movimiento (`entrada`, `salida`, `ajuste`), cantidad, stock anterior, stock resultante, costo unitario y número de documento o motivo de referencia.
- **RF-18:** El sistema debe ofrecer una vista de historial (Kardex) con filtros por producto, tipo de movimiento, usuario y rango de fechas.

#### 3.2.6 Módulo 6: Reportes y Dashboard
- **RF-19:** El sistema debe presentar un Dashboard principal con KPIs en tiempo real: total de productos activos, valoración total del inventario, cantidad de productos con stock bajo/agotado y total de movimientos del mes.
- **RF-20:** El sistema debe incluir visualizaciones gráficas de: (a) comparativa de entradas vs. salidas por período y (b) distribución de stock o productos por categoría.
- **RF-21:** El sistema debe generar un **Reporte de Stock Bajo / Reposición** listando productos cuyo `stock_actual <= stock_minimo`, ordenados por criticidad.
- **RF-22:** El sistema debe generar un **Reporte de Movimientos por Rango de Fechas** con totales agrupados por tipo de operación.
- **RF-23:** El sistema debe generar un **Reporte de Valoración de Inventario** calculando el valor total por producto (`stock_actual * precio_compra`) y el consolidado por categoría.
- **RF-24:** El sistema debe permitir exportar los reportes a formatos estándar (CSV / Excel o PDF).

---

### 3.3 Requisitos de rendimiento
- **RNF-05 (Paginación y consultas):** Las consultas de listado (productos, movimientos) deben implementar paginación del lado del servidor (15–25 registros por página) y carga ansiosa (*eager loading*) para evitar el problema `N+1`.
- **RNF-06 (Tiempo de respuesta):** El tiempo de respuesta promedio para vistas estándar y búsquedas indexadas no debe superar los **1.5 segundos** bajo una carga concurrente de hasta **30 usuarios**.
- **RNF-07 (Indexación):** La base de datos debe contar con índices en claves foráneas, SKU, fechas de movimiento y campos de búsqueda frecuente.

---

### 3.4 Restricciones de diseño
- **RNF-11 (Backend):** Framework **Laravel** (versión 10.x u 11.x) sobre **PHP 8.2+** siguiendo el patrón arquitectónico **MVC**.
- **RNF-12 (Base de Datos):** Motor relacional **MySQL 8.0+** (o MariaDB 10.6+ compatible) con juego de caracteres `utf8mb4_unicode_ci`.
- **RNF-13 (Frontend):** Motor de plantillas **Blade**, framework CSS **Bootstrap 5.3+**, **Bootstrap Icons** y **Chart.js** para visualización de datos.
- **Validaciones y concurrencia:** Uso de clases `FormRequest` para validación de entradas y transacciones `DB::transaction` para operaciones de stock.

---

### 3.5 Atributos del sistema de software

#### 3.5.1 Seguridad
- **RNF-01:** Las contraseñas de usuario deben almacenarse utilizando hashing seguro (`bcrypt` o `Argon2id` provisto por Laravel).
- **RNF-02:** Todos los formularios web deben incluir protección contra ataques CSRF (*Cross-Site Request Forgery*) y sanitización contra XSS e inyección SQL mediante Eloquent ORM / consultas parametrizadas.
- **RNF-03:** El acceso a rutas y acciones debe validarse en servidor mediante *Middleware* y *Policies* de Laravel, independientemente de lo oculto en la interfaz.

#### 3.5.2 Fiabilidad e integridad transaccional
- **RNF-04:** Las operaciones de actualización de stock deben ejecutarse dentro de transacciones ACID de base de datos (`DB::transaction`) con bloqueo pesimista (`lockForUpdate`) para evitar condiciones de carrera cuando dos usuarios operan sobre el mismo producto simultáneamente.

#### 3.5.3 Usabilidad
- **RNF-08:** La interfaz debe ser completamente responsiva (*mobile-first*), adaptable a pantallas de escritorio, tabletas y móviles utilizando **Bootstrap 5**.
- **RNF-09:** El diseño debe mantener una jerarquía visual limpia: barra lateral de navegación persistente, tarjetas de métricas claras, tablas legibles con estados codificados por color y retroalimentación inmediata (alertas/toasts) ante acciones del usuario.
- **RNF-10:** Todos los formularios deben mostrar mensajes de validación claros en español, tanto en cliente como en servidor.

---

### 3.6 Otros requisitos (Base de datos lógica y reglas de negocio)

#### 3.6.1 Modelo Entidad-Relación (5 Entidades)

```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : "clasifica"
    SUPPLIERS ||--o{ PRODUCTS : "suministra"
    PRODUCTS ||--o{ INVENTORY_MOVEMENTS : "registra"
    USERS ||--o{ INVENTORY_MOVEMENTS : "ejecuta"
    SUPPLIERS |o--o{ INVENTORY_MOVEMENTS : "respalda_entrada"
```

| Entidad (Tabla) | Descripción y llaves principales |
| :--- | :--- |
| **`users`** | Cuentas de acceso (`id` PK, `name`, `email` UK, `password`, `role` `['admin','almacenista','auditor']`, `is_active`). |
| **`categories`** | Clasificación lógica de productos (`id` PK, `name` UK, `slug` UK, `description`, `is_active`, `deleted_at`). Protegida con `ON DELETE RESTRICT`. |
| **`suppliers`** | Directorio de proveedores (`id` PK, `business_name`, `tax_id` UK, `contact_name`, `phone`, `email`, `address`, `is_active`, `deleted_at`). |
| **`products`** | Catálogo maestro (`id` PK, `sku` UK, `barcode`, `name`, `category_id` FK, `supplier_id` FK, `unit_of_measure`, `purchase_price` `DECIMAL(12,2)`, `sale_price` `DECIMAL(12,2)`, `current_stock`, `min_stock`, `is_active`, `deleted_at`). |
| **`inventory_movements`** | Kardex inmutable (`id` PK, `product_id` FK, `user_id` FK, `supplier_id` FK nullable, `type` `['entrada','salida','ajuste']`, `quantity`, `previous_stock`, `new_stock`, `unit_cost` `DECIMAL(12,2)`, `reference_document`, `reason`, `movement_date`). |

#### 3.6.2 Reglas de cálculo de negocio
1. **Valoración de inventario por producto:**
   $$\text{valor\_producto} = \text{current\_stock} \times \text{purchase\_price}$$
2. **Evaluación automática de estado de stock:**
   - **Agotado:** $\text{current\_stock} = 0$
   - **Stock Bajo:** $0 < \text{current\_stock} \le \text{min\_stock}$
   - **Disponible:** $\text{current\_stock} > \text{min\_stock}$
3. **Cálculo de saldo en Kardex:**
   - **Entrada / Ajuste positivo:** $\text{new\_stock} = \text{previous\_stock} + \text{quantity}$
   - **Salida / Ajuste negativo:** $\text{new\_stock} = \text{previous\_stock} - \text{quantity}$ (siempre sujeto a $\text{quantity} \le \text{previous\_stock}$)

---

## 4. Apéndices

### Apéndice A: Matriz de permisos por rol (RBAC)

| Módulo / Capacidad | Administrador (`admin`) | Almacenista (`almacenista`) | Auditor / Gerente (`auditor`) |
| :--- | :---: | :---: | :---: |
| **1. Autenticación y perfil propio** | Completo | Completo | Completo |
| **1b. Gestión de usuarios y roles** | Completo | — | — |
| **2. Categorías (CRUD y desactivación)** | Completo | Lectura | Lectura |
| **3. Proveedores (CRUD e historial)** | Completo | Registro / Consulta / Edición básica | Lectura |
| **4. Productos (CRUD y soft delete)** | Completo | Consulta / Registro / Edición básica | Lectura |
| **5. Movimientos — Entradas y Salidas** | Completo | Registro y consulta | Lectura (Kardex) |
| **5b. Movimientos — Ajustes de inventario** | Completo | — | Lectura |
| **6. Dashboard, Reportes y Exportación (CSV/PDF)** | Completo | Consulta operativa | Completo |

---

### Apéndice B: Matriz de trazabilidad (Módulo ↔ HU ↔ RF ↔ Entidad)

| Módulo | Historias de Usuario | Requisitos Funcionales | Entidades MER principales |
| :--- | :--- | :--- | :--- |
| **1. Autenticación y Usuarios** | `HU-01` a `HU-04` | `RF-01`, `RF-02` | `users` |
| **2. Categorías** | `HU-05` a `HU-07` | `RF-08` a `RF-10` | `categories`, `products` |
| **3. Proveedores** | `HU-08` a `HU-11` | `RF-11` a `RF-13` | `suppliers`, `products`, `inventory_movements` |
| **4. Productos** | `HU-12` a `HU-16` | `RF-03` a `RF-07` | `products`, `categories`, `suppliers` |
| **5. Movimientos (Kardex)** | `HU-17` a `HU-21` | `RF-14` a `RF-18` | `inventory_movements`, `products`, `users`, `suppliers` |
| **6. Reportes y Dashboard** | `HU-22` a `HU-25` | `RF-19` a `RF-24` | `products`, `categories`, `suppliers`, `inventory_movements` |
