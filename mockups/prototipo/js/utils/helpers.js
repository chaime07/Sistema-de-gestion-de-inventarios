window.InvenPro = window.InvenPro || {};

(function (app) {
  const money = (value) =>
    '$' + Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const getCatName = (id) => (app.state.categories.find((c) => c.id === id) || {}).name || '-';
  const getSupName = (id) => (app.state.suppliers.find((s) => s.id === id) || {}).name || '-';
  const getProd = (id) => app.state.products.find((p) => p.id === id);

  function slugify(text) {
    return String(text)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function getStatusInfo(product) {
    if (product.stock === 0) return { code: 'out', label: 'Agotado', cls: 'status-out' };
    if (product.stock <= product.minStock) return { code: 'low', label: 'Stock Bajo', cls: 'status-low' };
    return { code: 'ok', label: 'Disponible', cls: 'status-ok' };
  }

  function getRoleMeta(role) {
    if (role === 'admin') return { label: 'Administrador', cls: 'role-admin' };
    if (role === 'almacenista') return { label: 'Almacenista', cls: 'role-almacenista' };
    return { label: 'Auditor / Gerente', cls: 'role-auditor' };
  }

  function showToast(msg) {
    document.getElementById('toastMsg').textContent = msg;
    bootstrap.Toast.getOrCreateInstance(document.getElementById('liveToast')).show();
  }

  function populateSelects() {
    const catOpts = app.state.categories.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
    const supOpts = app.state.suppliers.map((s) => `<option value="${s.id}">${s.name}</option>`).join('');
    const prodOpts = app.state.products
      .map((p) => `<option value="${p.id}">${p.sku} — ${p.name} (Stock: ${p.stock})</option>`)
      .join('');
    const userOpts = [...new Set(app.state.movements.map((m) => m.user))]
      .map((u) => `<option value="${u}">${u}</option>`)
      .join('');

    document.getElementById('filterProdCat').innerHTML = `<option value="">Todas las categorías</option>${catOpts}`;
    document.getElementById('filterProdSup').innerHTML = `<option value="">Todos los proveedores</option>${supOpts}`;
    document.getElementById('prodCategory').innerHTML = catOpts;
    document.getElementById('prodSupplier').innerHTML = supOpts;
    document.getElementById('movProduct').innerHTML = prodOpts;
    document.getElementById('filterMovUser').innerHTML = `<option value="">Todos los usuarios</option>${userOpts}`;

    if (typeof app.updateMovStockHint === 'function') {
      app.updateMovStockHint();
    }
  }

  app.utils = {
    money,
    getCatName,
    getSupName,
    getProd,
    slugify,
    getStatusInfo,
    getRoleMeta,
    showToast,
    populateSelects
  };

  window.showToast = showToast;
})(window.InvenPro);
