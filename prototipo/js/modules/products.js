window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  function renderProducts() {
    const { money, getCatName, getSupName, getStatusInfo } = app.utils;
    const q = document.getElementById('filterProdSearch').value.toLowerCase();
    const cat = document.getElementById('filterProdCat').value;
    const status = document.getElementById('filterProdStatus').value;

    const filtered = app.state.products.filter((p) => {
      const st = getStatusInfo(p).code;
      return (
        (!q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)) &&
        (!cat || String(p.categoryId) === cat) &&
        (!status || st === status)
      );
    });

    document.getElementById('productsTableBody').innerHTML =
      filtered
        .map((p) => {
          const st = getStatusInfo(p);
          return `
          <tr>
            <td class="fw-semibold text-muted small">${p.sku}</td>
            <td class="fw-medium">${p.name}</td>
            <td>${getCatName(p.categoryId)}</td>
            <td class="small text-muted">${getSupName(p.supplierId)}</td>
            <td class="text-end">${money(p.buyPrice)}</td>
            <td class="text-end">${money(p.sellPrice)}</td>
            <td class="text-center fw-bold">${p.stock}</td>
            <td><span class="badge-status ${st.cls}">${st.label}</span></td>
            <td class="text-end">
              <button class="btn btn-sm btn-light border me-1" title="Editar" onclick="openProductModal(${p.id})"><i class="bi bi-pencil"></i></button>
              <button class="btn btn-sm btn-light border" title="Registrar movimiento" onclick="openMovementModal(${p.id})"><i class="bi bi-arrow-left-right"></i></button>
            </td>
          </tr>
        `;
        })
        .join('') ||
      `<tr><td colspan="9" class="text-center text-muted py-4">No se encontraron productos con los filtros actuales.</td></tr>`;
  }

  function openProductModal(id = null) {
    const { getProd } = app.utils;
    const form = document.getElementById('productForm');
    form.reset();
    document.getElementById('prodId').value = id || '';
    const stockInput = document.getElementById('prodStock');

    if (id) {
      const p = getProd(id);
      document.getElementById('productModalTitle').textContent = 'Editar Producto';
      document.getElementById('prodSku').value = p.sku;
      document.getElementById('prodName').value = p.name;
      document.getElementById('prodCategory').value = p.categoryId;
      document.getElementById('prodSupplier').value = p.supplierId;
      document.getElementById('prodBuyPrice').value = p.buyPrice;
      document.getElementById('prodSellPrice').value = p.sellPrice;
      stockInput.value = p.stock;
      stockInput.disabled = true; // RF-05: Stock no se edita directamente aquí
      document.getElementById('prodMinStock').value = p.minStock;
    } else {
      document.getElementById('productModalTitle').textContent = 'Nuevo Producto';
      stockInput.disabled = false;
    }
    bootstrap.Modal.getOrCreateInstance(document.getElementById('productModal')).show();
  }

  function initProducts() {
    ['filterProdSearch', 'filterProdCat', 'filterProdStatus'].forEach((id) => {
      document.getElementById(id).addEventListener('input', renderProducts);
      document.getElementById(id).addEventListener('change', renderProducts);
    });

    document.getElementById('productForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const { getProd, showToast } = app.utils;
      const id = document.getElementById('prodId').value;
      const payload = {
        sku: document.getElementById('prodSku').value.trim(),
        name: document.getElementById('prodName').value.trim(),
        categoryId: Number(document.getElementById('prodCategory').value),
        supplierId: Number(document.getElementById('prodSupplier').value),
        buyPrice: Number(document.getElementById('prodBuyPrice').value),
        sellPrice: Number(document.getElementById('prodSellPrice').value),
        minStock: Number(document.getElementById('prodMinStock').value)
      };

      if (id) {
        const p = getProd(Number(id));
        Object.assign(p, payload);
        showToast('Producto actualizado correctamente');
      } else {
        const newId = Math.max(0, ...app.state.products.map((x) => x.id)) + 1;
        const initStock = Number(document.getElementById('prodStock').value);
        app.state.products.unshift({ id: newId, ...payload, stock: initStock });
        showToast('Producto registrado en el catálogo');
      }
      bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
      app.renderAll();
    });
  }

  app.modules.renderProducts = renderProducts;
  app.modules.initProducts = initProducts;
  window.openProductModal = openProductModal;
})(window.InvenPro);
