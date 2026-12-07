window.InvenPro = window.InvenPro || {};

(function (app) {
  const viewMeta = {
    dashboard: ['Dashboard', 'Resumen general de existencias y movimientos'],
    productos: ['Productos', 'Catálogo maestro de artículos y precios'],
    categorias: ['Categorías', 'Clasificación de productos del almacén'],
    proveedores: ['Proveedores', 'Gestión de aliados y abastecimiento'],
    movimientos: ['Movimientos (Kardex)', 'Registro transaccional de entradas y salidas'],
    reportes: ['Reportes', 'Alertas de reposición, valoración y exportación']
  };

  function switchView(viewName) {
    document.querySelectorAll('.view-section').forEach((el) => el.classList.remove('active'));
    document.getElementById(`view-${viewName}`).classList.add('active');
    document.querySelectorAll('.sidebar-link').forEach((el) => {
      el.classList.toggle('active', el.dataset.view === viewName);
    });
    const [title, sub] = viewMeta[viewName];
    document.getElementById('pageTitle').textContent = title;
    document.getElementById('pageSubtitle').textContent = sub;
    document.getElementById('sidebar').classList.remove('show');
  }

  function initNavigation() {
    document.querySelectorAll('.sidebar-link').forEach((link) => {
      link.addEventListener('click', () => switchView(link.dataset.view));
    });

    document.getElementById('toggleSidebarBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('showf');
    });

    document.getElementById('globalSearch').addEventListener('input', (e) => {
      document.getElementById('filterProdSearch').value = e.target.value;
      switchView('productos');
      if (app.modules && typeof app.modules.renderProducts === 'function') {
        app.modules.renderProducts();
      }
    });
  }

  app.navigation = {
    switchView,
    initNavigation
  };

  window.switchView = switchView;
})(window.InvenPro);
