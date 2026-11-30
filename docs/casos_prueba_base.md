# Casos de Prueba Base y Consultas SQL de Reportes
## Sistema de Gestión de Inventarios

Este documento sirve como línea base para la generación de pruebas automatizadas en Laravel (PHPUnit / Pest) y para las consultas analíticas en MySQL 8.0+.

---

## 1. Casos de Prueba Clave (Matriz Inicial)

| ID | Módulo | Caso de Prueba | Precondiciones | Datos / Pasos de Entrada | Resultado Esperado | Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CP-01** | Autenticación | Control de acceso por rol (`Auditor` vs `Admin`) | Usuario autenticado con rol `auditor` | Enviar petición `POST /products` con datos válidos | El servidor responde HTTP `403 Forbidden` y no inserta registros en `products`. | Funcional / Feature |
| **CP-02** | Categorías | Bloqueo de eliminación con productos asociados | Categoría "Electrónica" con 3 productos activos | Intentar `DELETE /categories/{id}` | El sistema bloquea el borrado físico y retorna mensaje informativo sugiriendo desactivación. | Integración |
| **CP-03** | Proveedores | Validación de NIT/RUC único | Existe proveedor con `tax_id = '900.123.456-1'` | Registrar nuevo proveedor con el mismo `tax_id` | Validación falla (`422` / error en formulario); no se duplica el proveedor. | Funcional |
| **CP-04** | Productos | Registro de producto con SKU único y stock inicial | Existen categoría y proveedor activos | Crear producto `SKU = 'PRD-200'`, `stock = 10`, `min_stock = 5` | Se crea producto con `current_stock = 10` y estado calculado `Disponible`. | Funcional |
| **CP-05** | Productos | Protección de edición directa de stock | Producto existente con `current_stock = 10` | Enviar `PUT /products/{id}` intentando inyectar `current_stock = 999` | El controlador ignora/rechaza `current_stock`; el stock permanece en `10`. | Seguridad / Feature |
| **CP-06** | Movimientos | Entrada de mercancía actualiza stock atómicamente | Producto con `current_stock = 15` | Registrar `entrada` de `10` unidades | `current_stock` pasa a `25`; se crea movimiento con `previous_stock = 15`, `new_stock = 25`. | Integración / DB |
| **CP-07** | Movimientos | Bloqueo de salida mayor al stock disponible | Producto con `current_stock = 3` | Registrar `salida` de `5` unidades | Transacción revertida (`rollback`); `current_stock` sigue en `3`; mensaje de stock insuficiente. | Unitario / Feature |
| **CP-08** | Movimientos | Concurrencia en salidas simultáneas | Producto con `current_stock = 5` | Dos peticiones simultáneas de `salida` por `4` unidades cada una | Solo la primera tiene éxito (`new_stock = 1`); la segunda falla por `lockForUpdate()` sin dejar stock negativo. | Concurrencia |
| **CP-09** | Reportes | Listado exacto de stock bajo | Productos con stock `0`, `6` (mín `8`) y `20` (mín `5`) | Consultar reporte de Stock Bajo | Retorna únicamente los productos con stock `0` y `6`, ordenados por criticidad. | Funcional |
| **CP-10** | Reportes | Cálculo de valoración total | Productos activos con `current_stock` y `purchase_price` | Consultar reporte de Valoración | La suma de `current_stock * purchase_price` coincide con el total consolidado por categoría. | Unitario |

---

## 2. Consultas SQL Útiles para Reportes (MySQL 8.0+)

### 2.1 Reporte de Stock Bajo y Agotados (Reposición)
Lista todos los productos activos cuyo inventario actual es igual o inferior al mínimo, incluyendo datos de contacto del proveedor y déficit sugerido.

```sql
SELECT
    p.sku,
    p.name AS producto,
    c.name AS categoria,
    s.business_name AS proveedor,
    s.phone AS telefono_proveedor,
    p.current_stock AS stock_actual,
    p.min_stock AS stock_minimo,
    GREATEST(0, (p.min_stock * 2) - p.current_stock) AS sugerido_compra,
    CASE
        WHEN p.current_stock = 0 THEN 'AGOTADO'
        ELSE 'STOCK BAJO'
    END AS estado
FROM products p
INNER JOIN categories c ON c.id = p.category_id
INNER JOIN suppliers s ON s.id = p.supplier_id
WHERE p.deleted_at IS NULL
  AND p.is_active = 1
  AND p.current_stock <= p.min_stock
ORDER BY p.current_stock ASC, p.name ASC;
```

### 2.2 Reporte de Movimientos por Rango de Fechas (Kardex)
Devuelve el detalle de movimientos entre dos fechas con el usuario responsable y documento de referencia.

```sql
SELECT
    m.movement_date AS fecha,
    m.type AS tipo,
    p.sku,
    p.name AS producto,
    m.quantity AS cantidad,
    m.previous_stock AS stock_anterior,
    m.new_stock AS stock_nuevo,
    m.unit_cost AS costo_unitario,
    (m.quantity * m.unit_cost) AS costo_total,
    m.reference_document AS documento,
    m.reason AS motivo,
    u.name AS responsable
FROM inventory_movements m
INNER JOIN products p ON p.id = m.product_id
INNER JOIN users u ON u.id = m.user_id
WHERE m.movement_date BETWEEN '2026-11-01 00:00:00' AND '2026-11-30 23:59:59'
ORDER BY m.movement_date DESC, m.id DESC;
```

### 2.3 Valoración de Inventario Consolidada por Categoría
Calcula el valor económico del stock actual agrupado por categoría (ideal para el Dashboard y reportes contables).

```sql
SELECT
    c.id AS category_id,
    c.name AS categoria,
    COUNT(p.id) AS total_productos,
    COALESCE(SUM(p.current_stock), 0) AS total_unidades,
    COALESCE(SUM(p.current_stock * p.purchase_price), 0.00) AS valor_costo,
    COALESCE(SUM(p.current_stock * p.sale_price), 0.00) AS valor_venta_potencial
FROM categories c
LEFT JOIN products p
    ON p.category_id = c.id
    AND p.deleted_at IS NULL
    AND p.is_active = 1
WHERE c.deleted_at IS NULL
GROUP BY c.id, c.name
ORDER BY valor_costo DESC;
```

### 2.4 Resumen Mensual de Entradas vs. Salidas (Gráfico de Barras)
Agrupa las unidades movilizadas por mes para alimentar el gráfico comparativo del Dashboard.

```sql
SELECT
    DATE_FORMAT(movement_date, '%Y-%m') AS periodo,
    SUM(CASE WHEN type IN ('entrada', 'ajuste') THEN quantity ELSE 0 END) AS total_entradas,
    SUM(CASE WHEN type = 'salida' THEN quantity ELSE 0 END) AS total_salidas
FROM inventory_movements
WHERE movement_date >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
GROUP BY DATE_FORMAT(movement_date, '%Y-%m')
ORDER BY periodo ASC;
```

### 2.5 Productos sin Movimientos en los Últimos 60 Días (Baja Rotación)
Identifica capital inmovilizado en almacén sin entradas ni salidas recientes.

```sql
SELECT
    p.sku,
    p.name AS producto,
    p.current_stock AS stock_actual,
    (p.current_stock * p.purchase_price) AS capital_inmovilizado,
    MAX(m.movement_date) AS ultimo_movimiento
FROM products p
LEFT JOIN inventory_movements m ON m.product_id = p.id
WHERE p.deleted_at IS NULL
  AND p.is_active = 1
  AND p.current_stock > 0
GROUP BY p.id, p.sku, p.name, p.current_stock, p.purchase_price
HAVING ultimo_movimiento IS NULL
    OR ultimo_movimiento < DATE_SUB(NOW(), INTERVAL 60 DAY)
ORDER BY capital_inmovilizado DESC;
```
