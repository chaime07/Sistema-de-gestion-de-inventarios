window.InvenPro = window.InvenPro || {};

window.InvenPro.state = {
  currentUser: {
    id: 1,
    name: 'Carlos Mendoza',
    email: 'carlos.mendoza@ferreindustrial.co',
    role: 'admin',
    initials: 'CM'
  },
  users: [
    { id: 1, name: 'Carlos Mendoza', email: 'carlos.mendoza@ferreindustrial.co', role: 'admin', lastAccess: '2026-12-07 11:42', active: true },
    { id: 2, name: 'Lucía Paredes', email: 'lucia.paredes@ferreindustrial.co', role: 'almacenista', lastAccess: '2026-12-07 10:15', active: true },
    { id: 3, name: 'Mateo Silva', email: 'mateo.silva@ferreindustrial.co', role: 'almacenista', lastAccess: '2026-12-06 17:30', active: true },
    { id: 4, name: 'Elena Gómez', email: 'elena.gomez@ferreindustrial.co', role: 'auditor', lastAccess: '2026-12-06 09:05', active: true },
    { id: 5, name: 'Jorge Ramírez', email: 'jorge.ramirez@ferreindustrial.co', role: 'almacenista', lastAccess: '2026-11-28 16:20', active: false }
  ],
  categories: [
    { id: 1, name: 'Válvulas y Tubería', slug: 'valvulas-y-tuberia', description: 'Válvulas de bola, compuerta y accesorios hidráulicos', active: true },
    { id: 2, name: 'Herramientas de Corte', slug: 'herramientas-de-corte', description: 'Discos abrasivos, brocas HSS y hojas de sierra', active: true },
    { id: 3, name: 'EPP y Seguridad', slug: 'epp-y-seguridad', description: 'Guantes, cascos, gafas y protección industrial', active: true },
    { id: 4, name: 'Rodamientos', slug: 'rodamientos', description: 'Chumaceras, retenes y rodamientos rígidos de bolas', active: true },
    { id: 5, name: 'Fijación y Tornillería', slug: 'fijacion-y-tornilleria', description: 'Pernos hexagonales, anclajes y tuercas grado 8', active: false }
  ],
  suppliers: [
    { id: 1, taxId: '900.123.456-1', name: 'Aceros y Válvulas del Norte S.A.', address: 'Parque Industrial Bodega 14, Bogotá', contact: 'Laura Gómez', phone: '+57 300 412 8890', email: 'ventas@acerosnorte.co', suppliesCount: 28, unitsSupplied: 112, active: true },
    { id: 2, taxId: '800.987.654-3', name: 'Seguridad Industrial Pro S.A.S.', address: 'Av. El Dorado #68-42, Bogotá', contact: 'Andrés Silva', phone: '+57 310 554 1122', email: 'comercial@seguridadpro.co', suppliesCount: 19, unitsSupplied: 86, active: true },
    { id: 3, taxId: '901.345.678-9', name: 'Rodamientos & Potencia Ltda.', address: 'Zona Franca Lote 8, Medellín', contact: 'Sofía Ruiz', phone: '+57 315 778 9034', email: 'pedidos@rodamientos.co', suppliesCount: 14, unitsSupplied: 64, active: true }
  ],
  products: [
    { id: 1, sku: 'FER-1094', barcode: '7701023481094', name: 'Válvula Bola Bronce 1" NPT', categoryId: 1, supplierId: 1, unit: 'Unidad', buyPrice: 42, sellPrice: 68, stock: 0, minStock: 25 },
    { id: 2, sku: 'FER-2081', barcode: '7701023482081', name: 'Disco de Corte Metal 7" x 1/8"', categoryId: 2, supplierId: 1, unit: 'Unidad', buyPrice: 6.5, sellPrice: 12, stock: 8, minStock: 15 },
    { id: 3, sku: 'EPP-3120', barcode: '7701023483120', name: 'Guante Nitrilo Anticorte Nivel 5', categoryId: 3, supplierId: 2, unit: 'Par', buyPrice: 8, sellPrice: 15.5, stock: 12, minStock: 30 },
    { id: 4, sku: 'ROD-4012', barcode: '7701023484012', name: 'Rodamiento Rígido 6205-2RS SKF', categoryId: 4, supplierId: 3, unit: 'Unidad', buyPrice: 14, sellPrice: 24, stock: 64, minStock: 20 },
    { id: 5, sku: 'FER-5033', barcode: '7701023485033', name: 'Brida Acero Al Carbón 2" 150LB', categoryId: 1, supplierId: 1, unit: 'Unidad', buyPrice: 28, sellPrice: 46, stock: 45, minStock: 12 },
    { id: 6, sku: 'EPP-3188', barcode: '7701023483188', name: 'Casco Dieléctrico Tipo I Blanco', categoryId: 3, supplierId: 2, unit: 'Unidad', buyPrice: 18, sellPrice: 31, stock: 54, minStock: 15 },
    { id: 7, sku: 'FER-2095', barcode: '7701023482095', name: 'Juego Brocas HSS 1/16"–1/2" (29 pzs)', categoryId: 2, supplierId: 1, unit: 'Estuche', buyPrice: 55, sellPrice: 89, stock: 22, minStock: 8 }
  ],
  movements: [
    { id: 1, date: '2026-12-06 16:45', type: 'salida', productId: 1, qty: 18, prev: 18, next: 0, ref: 'PED-410', reason: 'Despacho planta norte', user: 'Mateo Silva' },
    { id: 2, date: '2026-12-07 08:20', type: 'ajuste', productId: 5, qty: 2, prev: 43, next: 45, ref: 'AJU-019', reason: 'Conteo físico semanal', user: 'Carlos Mendoza' },
    { id: 3, date: '2026-12-07 09:50', type: 'salida', productId: 2, qty: 12, prev: 20, next: 8, ref: 'PED-418', reason: 'Orden taller mantenimiento', user: 'Lucía Paredes' },
    { id: 4, date: '2026-12-07 11:42', type: 'entrada', productId: 4, qty: 40, prev: 24, next: 64, ref: 'FAC-0912', reason: 'Reposición proveedor Rodamientos', user: 'Lucía Paredes' }
  ],
  monthlySeries: {
    labels: ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    entradas: [95, 118, 108, 134, 128, 152],
    salidas: [72, 94, 88, 110, 105, 98]
  }
};
