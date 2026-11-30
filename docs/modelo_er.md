# Modelo Entidad-Relación (MER)
## Sistema de Gestión de Inventarios

Este documento describe la arquitectura de datos relacional del sistema, diseñada bajo las convenciones de **Laravel Eloquent** y optimizada para **MySQL 8.0+**.

---

## 1. Diagrama Entidad-Relación (Mermaid.js)

```mermaid
erDiagram
    USERS {
        bigint id PK
        string name
        string email UK
        string password
        enum role "admin, almacenista, auditor"
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    CATEGORIES {
        bigint id PK
        string name UK
        string slug UK
        text description
        boolean is_active
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }

    SUPPLIERS {
        bigint id PK
        string business_name
        string tax_id UK "NIT o RUC"
        string contact_name
        string phone
        string email
        string address
        boolean is_active
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }

    PRODUCTS {
        bigint id PK
        string sku UK
        string barcode
        string name
        text description
        bigint category_id FK
        bigint supplier_id FK
        string unit_of_measure "unidad, caja, kg, lt"
        decimal purchase_price "12,2"
        decimal sale_price "12,2"
        int current_stock
        int min_stock
        boolean is_active
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }

    INVENTORY_MOVEMENTS {
        bigint id PK
        bigint product_id FK
        bigint user_id FK
        bigint supplier_id FK "nullable"
        enum type "entrada, salida, ajuste"
        int quantity
        int previous_stock
        int new_stock
        decimal unit_cost "12,2"
        string reference_document
        text reason
        timestamp movement_date
        timestamp created_at
        timestamp updated_at
    }

    CATEGORIES ||--o{ PRODUCTS : "clasifica"
    SUPPLIERS ||--o{ PRODUCTS : "suministra"
    PRODUCTS ||--o{ INVENTORY_MOVEMENTS : "registra"
    USERS ||--o{ INVENTORY_MOVEMENTS : "ejecuta"
    SUPPLIERS |o--o{ INVENTORY_MOVEMENTS : "respalda_entrada"
```

---

## 2. Descripción de Entidades y Cardinalidades

1. **`users` (Usuarios)**
   - Almacena las cuentas de acceso con su rol (`admin`, `almacenista`, `auditor`).
   - **Relación:** Un usuario ejecuta cero o muchos movimientos de inventario (`1:N`).

2. **`categories` (Categorías)**
   - Agrupa los productos de forma lógica (`Electrónica`, `Periféricos`, `Mobiliario`, etc.).
   - **Relación:** Una categoría clasifica cero o muchos productos (`1:N`). Protegida con `ON DELETE RESTRICT` para evitar borrar categorías con productos vinculados.

3. **`suppliers` (Proveedores)**
   - Registra los datos fiscales y de contacto de los proveedores.
   - **Relación:** Un proveedor puede ser proveedor principal de muchos productos (`1:N`) y puede asociarse opcionalmente a movimientos de entrada (`0..1:N`).

4. **`products` (Productos)**
   - Entidad central del catálogo. Mantiene `current_stock` sincronizado transaccionalmente y `min_stock` para alertas de reposición.
   - **Relación:** Pertenece a una categoría y a un proveedor principal; posee un historial de movimientos (`1:N`).

5. **`inventory_movements` (Movimientos de Inventario / Kardex)**
   - Tabla inmutable de auditoría de entradas, salidas y ajustes. Almacena `previous_stock` y `new_stock` para reconstruir el saldo en cualquier punto del tiempo.

---

## 3. Buenas Prácticas Aplicadas para Futuras Migraciones Laravel

- **Claves primarias:** `BIGINT UNSIGNED AUTO_INCREMENT` (`$table->id()`).
- **Soft Deletes:** `deleted_at` en `categories`, `suppliers` y `products` (`$table->softDeletes()`) para preservar la integridad referencial histórica en `inventory_movements`.
- **Precisión monetaria:** `DECIMAL(12,2)` en precios y costos unitarios, evitando errores de coma flotante (`FLOAT`/`DOUBLE`).
- **Integridad de stock:** Uso de `CHECK (current_stock >= 0)` en MySQL 8.0+ como última línea de defensa junto con transacciones y `lockForUpdate()` en Laravel.
- **Índices estratégicos:** Índices compuestos en `(product_id, movement_date)` y `(type, movement_date)` para acelerar consultas de Kardex y reportes por rango de fechas.

> El script DDL completo se encuentra en [schema.sql](./schema.sql).
