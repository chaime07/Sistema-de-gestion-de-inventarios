window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  function renderSuppliers() {
    const q = document.getElementById('filterSupSearch').value.toLowerCase();
    const statusFilter = document.getElementById('filterSupStatus').value;

    const filtered = app.state.suppliers.filter((s) => {
      const matchText = !q || s.name.toLowerCase().includes(q) || s.taxId.toLowerCase().includes(q);
      const matchStatus =
        !statusFilter || (statusFilter === 'active' && s.active) || (statusFilter === 'inactive' && !s.active);
      return matchText && matchStatus;
    });

    document.getElementById('suppliersTableBody').innerHTML =
      filtered
        .map((s) => {
          const badgeCls = s.active ? 'status-ok' : 'status-inactive';
          const badgeLabel = s.active ? 'Activo' : 'Inactivo';
          return `
          <tr>
            <td>
              <div class="fw-semibold">${s.name}</div>
              <div class="small text-muted">${s.address || '-'}</div>
            </td>
            <td class="font-mono small text-muted">${s.taxId}</td>
            <td>
              <div class="fw-medium">${s.contact}</div>
              <div class="small text-muted">${s.email} · ${s.phone}</div>
            </td>
            <td class="font-mono small">${s.unitsSupplied || 0} uds / ${s.suppliesCount || 0} ent.</td>
            <td><span class="badge-status ${badgeCls}">${badgeLabel}</span></td>
            <td class="text-end">
              <button class="btn btn-sm btn-outline-subtle" title="Ver historial de entregas" onclick="showToast('Historial de ${s.name}: ${s.suppliesCount || 0} entregas')">
                <span class="material-symbols-outlined" style="font-size: 16px;">history</span>
              </button>
            </td>
          </tr>
        `;
        })
        .join('') || `<tr><td colspan="6" class="text-center text-muted py-4">No se encontraron proveedores.</td></tr>`;
  }

  function openSupplierModal() {
    document.getElementById('supplierForm').reset();
    bootstrap.Modal.getOrCreateInstance(document.getElementById('supplierModal')).show();
  }

  function initSuppliers() {
    document.getElementById('filterSupSearch').addEventListener('input', renderSuppliers);
    document.getElementById('filterSupStatus').addEventListener('change', renderSuppliers);

    document.getElementById('supplierForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const newId = Math.max(0, ...app.state.suppliers.map((s) => s.id)) + 1;
      app.state.suppliers.push({
        id: newId,
        taxId: document.getElementById('supTax').value.trim(),
        name: document.getElementById('supName').value.trim(),
        address: document.getElementById('supAddress').value.trim(),
        contact: document.getElementById('supContact').value.trim(),
        phone: document.getElementById('supPhone').value.trim(),
        email: document.getElementById('supEmail').value.trim(),
        suppliesCount: 0,
        unitsSupplied: 0,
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
