window.InvenPro = window.InvenPro || {};

(function (app) {
  const money = (value) =>
    '$' + Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const getCatName = (id) => (app.state.categories.find((c) => c.id === id) || {}).name || '-';

  const getSupName = (id) => (app.state.suppliers.find((s) => s.id === id) || {}).name || '-';

  const getProd = (id) => app.state.products.find((p) => p.id === id);

  function getStatusInfo(product) {
    if (product.stock === 0) return { code: 'out', label: 'Agotado', cls: 'status-out' };
    if (product.stock <= product.minStock) return { code: 'low', label: 'Stock Bajo', cls: 'status-low' };
    return { code: 'ok', label: 'Disponible', cls: 'status-ok' };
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

    document.getElementById('filterProdCat').innerHTML = `<option value="">Todas las categorías</option>${catOpts}`;
    document.getElementById('prodCategory').innerHTML = catOpts;
    document.getElementById('prodSupplier').innerHTML = supOpts;
    document.getElementById('movProduct').innerHTML = prodOpts;
    document.getElementById('filterMovProduct').innerHTML = `<option value="">Todos los productos</option>${prodOpts}`;

    if (typeof app.updateMovStockHint === 'function') {
      app.updateMovStockHint();
    }
  }

  app.utils = {
    money,
    getCatName,
    getSupName,
    getProd,
    getStatusInfo,
    showToast,
    populateSelects
  };

  window.showToast = showToast;
})(window.InvenPro);
