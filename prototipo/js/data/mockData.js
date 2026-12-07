window.InvenPro = window.InvenPro || {};

window.InvenPro.state = {
  categories: [
    { id: 1, name: 'Electrónica', description: 'Equipos de cómputo, monitores y hardware', active: true },
    { id: 2, name: 'Periféricos', description: 'Teclados, ratones, cámaras y audio', active: true },
    { id: 3, name: 'Mobiliario', description: 'Sillas ergonómicas y escritorios de oficina', active: true },
    { id: 4, name: 'Redes', description: 'Switches, routers y cableado estructurado', active: true },
    { id: 5, name: 'Suministros', description: 'Papelería, tóner y consumibles', active: true }
  ],
  suppliers: [
    { id: 1, taxId: '900.123.456-1', name: 'TechDistribuciones S.A.', contact: 'Laura Gómez', phone: '+57 300 412 8890', email: 'ventas@techdist.com', active: true },
    { id: 2, taxId: '800.987.654-3', name: 'OfiMuebles Corporativos', contact: 'Andrés Silva', phone: '+57 310 554 1122', email: 'comercial@ofimuebles.co', active: true },
    { id: 3, taxId: '901.345.678-9', name: 'NetConnect Mayorista', contact: 'Sofía Ruiz', phone: '+57 315 778 9034', email: 'soporte@netconnect.com', active: true }
  ],
  products: [
    { id: 1, sku: 'PRD-101', name: 'Laptop Pro 14" i7 16GB', categoryId: 1, supplierId: 1, buyPrice: 850, sellPrice: 1150, stock: 18, minStock: 5 },
    { id: 2, sku: 'PRD-102', name: 'Monitor IPS 24" Full HD', categoryId: 1, supplierId: 1, buyPrice: 140, sellPrice: 210, stock: 6, minStock: 8 },
    { id: 3, sku: 'PRD-103', name: 'Teclado Mecánico RGB', categoryId: 2, supplierId: 1, buyPrice: 45, sellPrice: 79, stock: 34, minStock: 10 },
    { id: 4, sku: 'PRD-104', name: 'Silla Ergonómica Mesh', categoryId: 3, supplierId: 2, buyPrice: 160, sellPrice: 249, stock: 0, minStock: 4 },
    { id: 5, sku: 'PRD-105', name: 'Router Wi-Fi 6 Dual Band', categoryId: 4, supplierId: 3, buyPrice: 75, sellPrice: 120, stock: 9, minStock: 10 },
    { id: 6, sku: 'PRD-106', name: 'Resma Papel Carta x500', categoryId: 5, supplierId: 2, buyPrice: 4.5, sellPrice: 7.5, stock: 120, minStock: 25 },
    { id: 7, sku: 'PRD-107', name: 'Mouse Inalámbrico Ergo', categoryId: 2, supplierId: 1, buyPrice: 18, sellPrice: 32, stock: 42, minStock: 12 }
  ],
  movements: [
    { id: 1, date: '2026-11-28 09:15', type: 'entrada', productId: 1, qty: 10, prev: 8, next: 18, ref: 'FAC-8821', reason: 'Compra reposición mensual', user: 'Carlos Mendoza' },
    { id: 2, date: '2026-11-28 14:30', type: 'salida', productId: 2, qty: 4, prev: 10, next: 6, ref: 'PED-309', reason: 'Despacho cliente corporativo', user: 'Ana Torres' },
    { id: 3, date: '2026-11-29 11:05', type: 'salida', productId: 4, qty: 3, prev: 3, next: 0, ref: 'PED-314', reason: 'Venta sala de juntas', user: 'Ana Torres' },
    { id: 4, date: '2026-11-30 08:40', type: 'entrada', productId: 6, qty: 50, prev: 70, next: 120, ref: 'FAC-8840', reason: 'Abastecimiento papelería', user: 'Carlos Mendoza' }
  ],
  monthlySeries: {
    labels: ['Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov'],
    entradas: [85, 110, 95, 130, 120, 145],
    salidas: [62, 88, 91, 102, 115, 98]
  }
};
