window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  function renderCategories() {
    const statusFilter = document.getElementById('filterCatStatus').value;
    const filtered = app.state.categories.filter((c) => {
      if (statusFilter === 'active') return c.active;
      if (statusFilter === 'inactive') return !c.active;
      return true;
    });

    document.getElementById('categoriesTableBody').innerHTML =
      filtered
        .map((c) => {
          const prods = app.state.products.filter((p) => p.categoryId === c.id);
          const badgeCls = c.active ? 'status-ok' : 'status-inactive';
          const badgeLabel = c.active ? 'Activa' : 'Inactiva';
          return `
          <tr>
            <td class="fw-semibold">${c.name}</td>
            <td class="font-mono small text-muted">${c.slug}</td>
            <td class="text-muted small">${c.description || '-'}</td>
            <td class="text-center"><span class="badge bg-light text-dark border">${prods.length}</span></td>
            <td><span class="badge-status ${badgeCls}">${badgeLabel}</span></td>
            <td class="text-end">
              <button class="btn btn-sm btn-outline-subtle" title="Cambiar estado" onclick="toggleCategoryStatus(${c.id})">
                <span class="material-symbols-outlined" style="font-size: 16px;">${c.active ? 'toggle_on' : 'toggle_off'}</span>
              </button>
            </td>
          </tr>
        `;
        })
        .join('') || `<tr><td colspan="6" class="text-center text-muted py-4">Sin categorías para el filtro seleccionado.</td></tr>`;
  }

  function toggleCategoryStatus(id) {
    const cat = app.state.categories.find((c) => c.id === id);
    if (!cat) return;
    cat.active = !cat.active;
    app.utils.showToast(`Categoría "${cat.name}" marcada como ${cat.active ? 'Activa' : 'Inactiva'}`);
    app.renderAll();
  }

  function openCategoryModal() {
    document.getElementById('categoryForm').reset();
    bootstrap.Modal.getOrCreateInstance(document.getElementById('categoryModal')).show();
  }

  function initCategories() {
    document.getElementById('filterCatStatus').addEventListener('change', renderCategories);

    document.getElementById('categoryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('catName').value.trim();
      const newId = Math.max(0, ...app.state.categories.map((c) => c.id)) + 1;
      app.state.categories.push({
        id: newId,
        name,
        slug: app.utils.slugify(name),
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
  window.toggleCategoryStatus = toggleCategoryStatus;
})(window.InvenPro);
