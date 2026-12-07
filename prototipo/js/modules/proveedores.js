window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  function renderSuppliers() {
    document.getElementById('suppliersTableBody').innerHTML = app.state.suppliers
      .map((s) => {
        const count = app.state.products.filter((p) => p.supplierId === s.id).length;
        return `
          <tr>
            <td class="small text-muted fw-semibold">${s.taxId}</td>
            <td class="fw-semibold">${s.name}</td>
            <td>${s.contact}</td>
            <td class="small">${s.phone}</td>
            <td class="small text-muted">${s.email}</td>
            <td class="text-center"><span class="badge bg-light text-dark border">${count}</span></td>
            <td><span class="badge-status status-ok">Activo</span></td>
          </tr>
        `;
      })
      .join('');
  }

  function openSupplierModal() {
    document.getElementById('supplierForm').reset();
    bootstrap.Modal.getOrCreateInstance(document.getElementById('supplierModal')).show();
  }

  function initSuppliers() {
    document.getElementById('supplierForm').addEventListener('submit', (e) => {
      e.preventDefault();
      app.state.suppliers.push({
        id: app.state.suppliers.length + 1,
        taxId: document.getElementById('supTax').value.trim(),
        name: document.getElementById('supName').value.trim(),
        contact: document.getElementById('supContact').value.trim(),
        phone: document.getElementById('supPhone').value.trim(),
        email: document.getElementById('supEmail').value.trim(),
        active: true
      });
      bootstrap.Modal.getInstance(document.getElementById('supplierModal')).hide();
      app.utils.showToast('Proveedor registrado');
      app.renderAll();
    });
  }

  app.modules.renderSuppliers = renderSuppliers;
  app.modules.initSuppliers = initSuppliers;
  window.openSupplierModal = openSupplierModal;
})(window.InvenPro);
