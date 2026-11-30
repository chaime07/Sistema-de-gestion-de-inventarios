# Product Backlog e Historias de Usuario (25 HU)
## Sistema de Gestión de Inventarios

**Convenciones:**
- **Prioridad:** Alta (MVP / Crítico), Media (Operación estándar), Baja (Mejora / Conveniencia).
- **Criterios de Aceptación:** Formato Gherkin (`Dado / Cuando / Entonces`).

---

## Módulo 1: Autenticación, Usuarios y Seguridad

### HU-01: Inicio de sesión y control de acceso por roles
- **Prioridad:** Alta
- **Historia:** Como **usuario del sistema**, quiero **autenticarme con mis credenciales**, para **acceder únicamente a los módulos y acciones permitidos según mi rol**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Inicio de sesión exitoso
    Dado que el usuario tiene una cuenta activa con rol "Almacenista"
    Cuando ingresa su correo y contraseña válidos en el formulario de acceso
    Entonces el sistema redirige al Dashboard principal y muestra solo las opciones habilitadas para su rol.

  Escenario: Intento de acceso no autorizado a ruta protegida
    Dado que un usuario autenticado con rol "Auditor" intenta acceder a la ruta de creación de productos
    Cuando realiza la petición HTTP correspondiente
    Entonces el sistema responde con estado 403 (Acceso Denegado) y registra el evento.
  ```

### HU-02: Cierre de sesión seguro
- **Prioridad:** Alta
- **Historia:** Como **usuario autenticado**, quiero **cerrar mi sesión de forma explícita**, para **proteger la cuenta y los datos del inventario cuando deje de usar el equipo**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Cierre de sesión e invalidación de token
    Dado que estoy autenticado en el sistema
    Cuando hago clic en "Cerrar sesión"
    Entonces la sesión se invalida en el servidor, se regenera el token CSRF y el sistema redirige a la pantalla de inicio de sesión.
  ```

### HU-03: Gestión de usuarios y asignación de roles
- **Prioridad:** Media
- **Historia:** Como **Administrador**, quiero **crear, editar y desactivar cuentas de usuario asignándoles un rol específico**, para **controlar quién opera o audita el almacén**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Creación de nuevo almacenista
    Dado que estoy en el panel de Usuarios como Administrador
    Cuando registro a "Ana Torres" con correo único y rol "Almacenista"
    Entonces el usuario queda activo en MySQL con contraseña cifrada y puede iniciar sesión.

  Escenario: Desactivación de cuenta sin perder historial
    Dado que un almacenista deja la empresa
    Cuando desactivo su cuenta (`is_active = 0`)
    Entonces no puede iniciar sesión, pero su nombre se conserva en los movimientos históricos que ejecutó.
  ```

### HU-04: Cambio y recuperación de contraseña
- **Prioridad:** Baja
- **Historia:** Como **usuario del sistema**, quiero **actualizar mi contraseña actual o solicitar restablecimiento si la olvido**, para **mantener la seguridad de mi acceso sin depender siempre del administrador**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Cambio de contraseña desde el perfil
    Dado que estoy autenticado
    Cuando ingreso mi contraseña actual correcta y una nueva contraseña de al menos 8 caracteres
    Entonces la contraseña se actualiza cifrada y se muestra confirmación.
  ```

---

## Módulo 2: Categorías

### HU-05: Registro de nueva categoría
- **Prioridad:** Alta
- **Historia:** Como **Administrador**, quiero **crear categorías de productos**, para **clasificar y organizar el catálogo del inventario de forma estructurada**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Creación exitosa de categoría
    Dado que estoy autenticado como Administrador en el módulo de Categorías
    Cuando ingreso un nombre único "Electrónica" y una descripción opcional y hago clic en "Guardar"
    Entonces la categoría se guarda en MySQL con estado activo y aparece en el listado.

  Escenario: Nombre de categoría duplicado
    Dado que ya existe una categoría llamada "Electrónica"
    Cuando intento registrar otra categoría con el nombre "Electrónica"
    Entonces el sistema muestra un mensaje de error indicando que el nombre ya está en uso y no crea el registro.
  ```

### HU-06: Edición y desactivación de categorías
- **Prioridad:** Media
- **Historia:** Como **Administrador**, quiero **editar o desactivar categorías existentes**, para **mantener actualizada la taxonomía sin perder el historial de productos**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Protección ante eliminación con productos asociados
    Dado que la categoría "Mobiliario" tiene 5 productos activos asociados
    Cuando intento eliminarla físicamente
    Entonces el sistema bloquea la eliminación y sugiere desactivar la categoría o reasignar los productos.
  ```

### HU-07: Visualización de métricas por categoría
- **Prioridad:** Baja
- **Historia:** Como **Auditor o Gerente**, quiero **ver cuántos productos y cuántas unidades totales pertenecen a cada categoría**, para **identificar las líneas con mayor concentración de inventario**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Conteo agregado en listado de categorías
    Dado que existen productos activos asignados a distintas categorías
    Cuando consulto la vista de Categorías
    Entonces cada fila muestra la cantidad de productos asociados y la suma de sus unidades en stock.
  ```

---

## Módulo 3: Proveedores

### HU-08: Registro de proveedor
- **Prioridad:** Alta
- **Historia:** Como **Administrador o Almacenista**, quiero **registrar los datos completos de un proveedor**, para **vincularlo a los productos y a las entradas de mercancía**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Registro exitoso de proveedor
    Dado que estoy en el formulario de nuevo proveedor
    Cuando completo razón social, NIT/RUC único, contacto, teléfono y correo válido
    Entonces el sistema almacena el proveedor con estado "Activo" y lo habilita en los selectores de productos y entradas.

  Escenario: Validación de NIT/RUC duplicado y correo inválido
    Dado que ingreso un NIT/RUC ya registrado o un correo sin formato válido
    Cuando envío el formulario
    Entonces el sistema resalta los campos con error y conserva los datos ingresados para su corrección.
  ```

### HU-09: Búsqueda y actualización de proveedores
- **Prioridad:** Media
- **Historia:** Como **Almacenista**, quiero **buscar proveedores y actualizar sus datos de contacto**, para **coordinar reposiciones de mercancía con información vigente**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Búsqueda de proveedor por nombre o NIT
    Dado que existen múltiples proveedores registrados
    Cuando escribo parte de la razón social o NIT en el buscador
    Entonces la tabla filtra y muestra únicamente los proveedores coincidentes junto con la cantidad de productos suministrados.
  ```

### HU-10: Historial de suministros y entradas por proveedor
- **Prioridad:** Media
- **Historia:** Como **Auditor o Gerente**, quiero **consultar los productos asociados y las entradas recibidas de un proveedor específico**, para **evaluar la frecuencia de abastecimiento y costos históricos**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Detalle de proveedor
    Dado que selecciono un proveedor en el directorio
    Cuando abro su ficha de detalle
    Entonces visualizo la lista de productos que suministra y las últimas entradas registradas con su número de factura.
  ```

### HU-11: Desactivación lógica de proveedores
- **Prioridad:** Baja
- **Historia:** Como **Administrador**, quiero **desactivar proveedores con los que ya no trabajamos**, para **evitar que se seleccionen en nuevas compras sin perder el historial pasado**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Proveedor inactivo oculto en nuevos formularios
    Dado que marco un proveedor como inactivo (`is_active = 0`)
    Cuando creo una nueva entrada de inventario
    Entonces ese proveedor no aparece en el selector de proveedores activos, pero sigue visible en movimientos antiguos.
  ```

---

## Módulo 4: Productos

### HU-12: Registro de producto en el catálogo
- **Prioridad:** Alta
- **Historia:** Como **Administrador**, quiero **registrar un nuevo producto con su SKU, precios, categoría, proveedor y stock mínimo**, para **habilitar su control de existencias en almacén**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Creación exitosa de producto
    Dado que existen al menos una categoría y un proveedor activos
    Cuando registro un producto con SKU único "PROD-001", nombre, precios positivos, stock mínimo "10" y stock inicial "25"
    Entonces el producto se guarda en el catálogo con estado "Disponible" y, si el stock inicial > 0, se genera un movimiento inicial de entrada.

  Escenario: Validación de precios y SKU único
    Dado que el SKU "PROD-001" ya existe o el precio de venta es negativo
    Cuando intento guardar el producto
    Entonces el sistema rechaza la operación mostrando los errores de validación correspondientes.
  ```

### HU-13: Búsqueda, filtrado y visualización de estado de stock
- **Prioridad:** Alta
- **Historia:** Como **Almacenista o Auditor**, quiero **buscar productos por SKU, código de barras o nombre y filtrarlos por categoría o estado**, para **localizar existencias e identificar faltantes de forma inmediata**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Cálculo visual del estado de stock
    Dado un producto con stock_minimo = 10
    Cuando su stock_actual es 0, el sistema muestra el badge "Agotado"
    Cuando su stock_actual está entre 1 y 10, el sistema muestra el badge "Stock Bajo"
    Cuando su stock_actual es mayor a 10, el sistema muestra el badge "Disponible".
  ```

### HU-14: Edición de ficha de producto con protección de stock
- **Prioridad:** Media
- **Historia:** Como **Administrador**, quiero **editar la ficha descriptiva, precios y stock mínimo de un producto**, para **mantener actualizadas sus condiciones comerciales sin alterar el stock físico manualmente**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Protección del stock físico en edición
    Dado que edito un producto existente
    Cuando guardo cambios en nombre, descripción o precios
    Entonces el campo stock_actual no es editable directamente desde este formulario y solo cambia mediante Movimientos.
  ```

### HU-15: Eliminación lógica (Soft Delete) y restauración de productos
- **Prioridad:** Media
- **Historia:** Como **Administrador**, quiero **archivar productos descontinuados y poder restaurarlos si vuelven a comercializarse**, para **mantener limpio el catálogo activo sin romper la trazabilidad histórica**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Archivado de producto
    Dado un producto sin movimientos pendientes
    Cuando ejecuto la acción "Desactivar / Archivar"
    Entonces el producto recibe fecha en `deleted_at`, deja de mostrarse en el catálogo activo y conserva su historial en `inventory_movements`.
  ```

### HU-16: Vista de detalle del producto con resumen de movimientos
- **Prioridad:** Baja
- **Historia:** Como **Almacenista o Auditor**, quiero **ver la ficha completa de un producto incluyendo sus últimos movimientos y margen estimado**, para **consultar rápidamente su comportamiento sin cambiar de módulo**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Consulta de ficha de producto
    Dado que hago clic en un producto del catálogo
    Cuando se abre su vista de detalle
    Entonces visualizo precios, categoría, proveedor, estado de stock y los últimos 10 movimientos registrados para ese artículo.
  ```

---

## Módulo 5: Movimientos (Entradas, Salidas y Ajustes)

### HU-17: Registro de entrada de inventario
- **Prioridad:** Alta
- **Historia:** Como **Almacenista**, quiero **registrar una entrada de mercancía asociada a un producto, proveedor y documento de referencia**, para **incrementar las existencias disponibles con trazabilidad**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Entrada exitosa de mercancía
    Dado que el producto "Monitor LED 24" tiene stock_actual = 15
    Cuando registro una Entrada de 10 unidades con referencia "FAC-9021" y costo unitario
    Entonces el stock_actual del producto se actualiza atómicamente a 25
    Y se crea un registro en el historial con stock_anterior = 15, stock_nuevo = 25 y el usuario autenticado.
  ```

### HU-18: Registro de salida de inventario con validación de stock
- **Prioridad:** Alta
- **Historia:** Como **Almacenista**, quiero **registrar salidas de productos validando que exista stock suficiente**, para **evitar existencias negativas e inconsistencias contables**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Salida exitosa dentro del stock disponible
    Dado que el producto "Teclado Mecánico" tiene stock_actual = 20
    Cuando registro una Salida de 5 unidades con motivo "Despacho Pedido #402"
    Entonces el stock_actual se reduce a 15 y el movimiento queda registrado.

  Escenario: Bloqueo de salida superior al stock disponible
    Dado que el producto "Teclado Mecánico" tiene stock_actual = 3
    Cuando intento registrar una Salida de 5 unidades
    Entonces el sistema cancela la transacción, mantiene el stock_actual en 3 y muestra el mensaje "Stock insuficiente (disponible: 3)".
  ```

### HU-19: Registro de ajuste de inventario por conteo físico
- **Prioridad:** Media
- **Historia:** Como **Administrador**, quiero **registrar ajustes de inventario debidamente justificados**, para **conciliar diferencias encontradas durante inventarios físicos o por mermas**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Registro de ajuste con motivo obligatorio
    Dado que soy Administrador en el módulo de Movimientos
    Cuando selecciono tipo "Ajuste" e intento guardar sin ingresar un motivo
    Entonces el sistema exige una justificación obligatoria antes de actualizar el stock.
  ```

### HU-20: Consulta de Kardex con filtros avanzados y paginación
- **Prioridad:** Media
- **Historia:** Como **Auditor o Administrador**, quiero **filtrar el historial de movimientos por producto, tipo, usuario y rango de fechas**, para **auditar cada variación de inventario de forma ágil**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Filtrado de Kardex
    Dado que existen movimientos de entrada y salida en distintas fechas
    Cuando filtro por tipo "Salida" y un rango de fechas específico
    Entonces la tabla paginada muestra solo las salidas dentro de ese rango ordenadas de la más reciente a la más antigua.
  ```

### HU-21: Bloqueo de concurrencia en movimientos simultáneos
- **Prioridad:** Alta
- **Historia:** Como **Arquitecto / Administrador**, quiero **que las actualizaciones de stock usen transacciones y bloqueo de fila en MySQL**, para **evitar que dos operadores vendan o despachen las últimas unidades al mismo tiempo**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Dos salidas concurrentes sobre el último stock
    Dado un producto con stock_actual = 5
    Cuando dos usuarios envían simultáneamente una salida de 4 unidades cada uno
    Entonces la primera transacción descuenta a 1 y la segunda es rechazada por stock insuficiente sin generar saldo negativo.
  ```

---

## Módulo 6: Reportes y Dashboard

### HU-22: Dashboard ejecutivo con KPIs y gráficos
- **Prioridad:** Alta
- **Historia:** Como **Gerente o Administrador**, quiero **visualizar un panel principal con indicadores clave y gráficos de movimientos y categorías**, para **conocer el estado general del almacén al instante**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Carga de indicadores del Dashboard
    Dado que existen productos y movimientos registrados en la base de datos
    Cuando ingreso al Dashboard principal
    Entonces visualizo las 4 tarjetas KPI (Total Productos, Valoración Total, Alertas Stock Bajo, Movimientos del Mes), el gráfico de barras Entradas vs. Salidas, el gráfico circular por categoría y la tabla de productos recientes.
  ```

### HU-23: Reporte de stock bajo para reposición
- **Prioridad:** Alta
- **Historia:** Como **Almacenista o Gerente**, quiero **generar un listado de productos con stock igual o inferior al mínimo**, para **planificar órdenes de compra a proveedores a tiempo**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Generación de reporte de stock bajo
    Dado que existen productos con stock_actual <= stock_minimo
    Cuando abro el reporte de Stock Bajo
    Entonces se listan esos productos mostrando SKU, nombre, proveedor, teléfono de contacto, stock actual, stock mínimo y déficit sugerido a comprar.
  ```

### HU-24: Reporte de valoración de inventario y exportación CSV/PDF
- **Prioridad:** Media
- **Historia:** Como **Auditor o Gerente**, quiero **consultar la valoración económica del inventario y exportar los reportes a CSV o PDF**, para **presentar informes contables y de auditoría**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Cálculo y exportación de valoración
    Dado que los productos tienen precio_compra y stock_actual definidos
    Cuando genero el reporte de Valoración de Inventario
    Entonces el sistema muestra el subtotal por producto (stock_actual * precio_compra), el total por categoría y el gran total del almacén, permitiendo descargar el archivo CSV.
  ```

### HU-25: Reporte de productos sin movimiento (baja rotación)
- **Prioridad:** Baja
- **Historia:** Como **Gerente**, quiero **identificar productos con existencias que no han tenido movimientos en los últimos 60 días**, para **detectar capital inmovilizado y tomar decisiones de liquidación o promoción**.
- **Criterios de Aceptación:**
  ```gherkin
  Escenario: Detección de inventario sin rotación
    Dado que un producto tiene stock_actual > 0 y su último movimiento fue hace más de 60 días
    Cuando consulto el reporte de Baja Rotación
    Entonces el producto aparece listado junto con la fecha de su último movimiento y el capital inmovilizado.
  ```
