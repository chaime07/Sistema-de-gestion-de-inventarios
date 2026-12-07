window.InvenPro = window.InvenPro || {};

(function (app) {
  function renderAll() {
    app.utils.populateSelects();
    app.modules.renderKPIs();
    app.modules.renderCharts();
    app.modules.renderDashboardProducts();
    app.modules.renderProducts();
    app.modules.renderCategories();
    app.modules.renderSuppliers();
    app.modules.renderMovements();
    app.modules.renderReports();
    app.modules.renderUsers();
  }

  app.renderAll = renderAll;

  document.addEventListener('DOMContentLoaded', () => {
    app.navigation.initNavigation();
    app.modules.initProducts();
    app.modules.initCategories();
    app.modules.initSuppliers();
    app.modules.initMovements();
    app.modules.initReports();
    app.modules.initUsers();
    renderAll();
  });
})(window.InvenPro);
