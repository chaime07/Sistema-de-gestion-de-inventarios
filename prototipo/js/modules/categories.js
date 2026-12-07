window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  function renderCategories() {
    document.getElementById('categoriesTableBody').innerHTML = app.state.categories
      .map((c) => {
        const prods = app.state.products.filter((p) => p.categoryId === c.id);
        const units = prods.reduce((s, p) => s + p.stock, 0);
        return `
          <tr>
            <td class="text-muted small">#${c.id}</td>
            <td class="fw-semibold">${c.name}</td>
            <td class="text-muted small">${c.description || '-'}</td>
            <td class="text-center"><span class="badge bg-light text-dark border">${prods.length}</span></td>
            <td class="text-center fw-semibold">${units}</td>
            <td><span class="badge-status status-ok">Activa</span></td>
            <td class="text-end"><button class="btn btn-sm btn-light border" onclick="showToast('Categoría ${c.name} verificada')"><i class="bi bi-check2"></i></button></td>
          </tr>
        `;
      })
      .join('');
  }

  function openCategoryModal() {
    document.getElementById('categoryForm').reset();
    bootstrap.Modal.getOrCreateInstance(document.getElementById('categoryModal')).show();
  }

  function initCategories() {
    document.getElementById('categoryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const newId = app.state.categories.length + 1;
      app.state.categories.push({
        id: newId,
        name: document.getElementById('catName').value.trim(),
        description: document.getElementById('catDesc').value.trim(),
        active: true
      });
      bootstrap.Modal.getInstance(document.getElementById('categoryModal')).hide();
      app.utils.showToast('Categoría agregada');
      app.renderAll();
    });
  }

  app.modules.renderCategories = renderCategories;
  app.modules.initCategories = initCategories;
  window.openCategoryModal = openCategoryModal;
})(window.InvenPro);
