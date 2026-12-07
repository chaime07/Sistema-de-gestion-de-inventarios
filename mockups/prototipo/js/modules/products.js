window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  let currentPage = 1;
  const pageSize = 5;

  function renderProducts() {
    const { money, getCatName, getStatusInfo } = app.utils;
    const q = document.getElementById('filterProdSearch').value.toLowerCase();
    const cat = document.getElementById('filterProdCat').value;
    const sup = document.getElementById('filterProdSup').value;
    const status = document.getElementById('filterProdStatus').value;

    const filtered = app.state.products.filter((p) => {
      const st = getStatusInfo(p).code;
      return (
        (!q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || (p.barcode && p.barcode.includes(q))) &&
        (!cat || String(p.categoryId) === cat) &&
        (!sup || String(p.supplierId) === sup) &&
        (!status || st === status)
      );
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * pageSize;
    const pageItems = filtered.slice(start, start + pageSize);

    document.getElementById('productsTableBody').innerHTML =
      pageItems
        .map((p) => {
          const st = getStatusInfo(p);
          const criticalCls = p.stock <= p.minStock ? 'text-danger fw-bold' : 'fw-semibold';
          return `
          <tr>
            <td class="font-mono small text-muted">${p.sku}</td>
            <td>
              <div class="fw-medium">${p.name}</div>
              <div class="font-mono text-muted" style="font-size: 0.75rem;">${p.barcode || '-'} · ${p.unit || 'Unidad'}</div>
            </td>
            <td>${getCatName(p.categoryId)}</td>
            <td class="small font-mono">${money(p.buyPrice)} / ${money(p.sellPrice)}</td>
            <td class="text-center font-mono ${criticalCls}">${p.stock} / ${p.minStock}</td>
            <td><span class="badge-status ${st.cls}">${st.label}</span></td>
            <td class="text-end">
              <button class="btn btn-sm btn-outline-subtle me-1" title="Editar ficha" onclick="openProductModal(${p.id})">
                <span class="material-symbols-outlined" style="font-size: 16px;">edit</span>
              </button>
              <button class="btn btn-sm btn-outline-subtle" title="Registrar movimiento" onclick="openMovementModal(${p.id})">
                <span class="material-symbols-outlined" style="font-size: 16px;">swap_horiz</span>
              </button>
            </td>
          </tr>
        `;
        })
        .join('') ||
      `<tr><td colspan="7" class="text-center text-muted py-4">No se encontraron productos con los filtros actuales.</td></tr>`;

    // Pagination summary
    const showFrom = total === 0 ? 0 : start + 1;
    const showTo = Math.min(start + pageSize, total);
    document.getElementById('productsPaginationInfo').textContent = `Mostrando ${showFrom}–${showTo} de ${total} productos`;

    const controls = document.getElementById('productsPaginationControls');
    let btns = `<button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="setProductsPage(${currentPage - 1})">Anterior</button>`;
    for (let i = 1; i <= totalPages; i++) {
      btns += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="setProductsPage(${i})">${i}</button>`;
    }
    btns += `<button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="setProductsPage(${currentPage + 1})">Siguiente</button>`;
    controls.innerHTML = btns;
  }

  function setProductsPage(page) {
    currentPage = page;
    renderProducts();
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
      document.getElementById('prodBarcode').value = p.barcode || '';
      document.getElementById('prodName').value = p.name;
      document.getElementById('prodUnit').value = p.unit || 'Unidad';
      document.getElementById('prodCategory').value = p.categoryId;
      document.getElementById('prodSupplier').value = p.supplierId;
      document.getElementById('prodBuyPrice').value = p.buyPrice;
      document.getElementById('prodSellPrice').value = p.sellPrice;
      stockInput.value = p.stock;
      stockInput.disabled = true; // RF-05: Stock no editable desde ficha
      document.getElementById('prodMinStock').value = p.minStock;
    } else {
      document.getElementById('productModalTitle').textContent = 'Nuevo Producto';
      stockInput.disabled = false;
    }
    bootstrap.Modal.getOrCreateInstance(document.getElementById('productModal')).show();
  }

  function initProducts() {
    ['filterProdSearch', 'filterProdCat', 'filterProdSup', 'filterProdStatus'].forEach((id) => {
      document.getElementById(id).addEventListener('input', () => {
        currentPage = 1;
        renderProducts();
      });
      document.getElementById(id).addEventListener('change', () => {
        currentPage = 1;
        renderProducts();
      });
    });

    document.querySelectorAll('.mobile-prod-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.mobile-prod-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        document.getElementById('filterProdStatus').value = chip.dataset.status || '';
        currentPage = 1;
        renderProducts();
      });
    });

    document.getElementById('productForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const { getProd, showToast } = app.utils;
      const id = document.getElementById('prodId').value;
      const payload = {
        sku: document.getElementById('prodSku').value.trim(),
        barcode: document.getElementById('prodBarcode').value.trim(),
        name: document.getElementById('prodName').value.trim(),
        unit: document.getElementById('prodUnit').value.trim() || 'Unidad',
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
  window.setProductsPage = setProductsPage;
})(window.InvenPro);
