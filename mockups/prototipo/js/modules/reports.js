window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  function renderReports() {
    const { money, getSupName, getStatusInfo, getProd } = app.utils;

    const totalCost = app.state.products.reduce((acc, p) => acc + p.stock * p.buyPrice, 0);
    const totalSale = app.state.products.reduce((acc, p) => acc + p.stock * p.sellPrice, 0);
    const totalUnits = app.state.products.reduce((acc, p) => acc + p.stock, 0);

    document.getElementById('repTotalCost').textContent = money(totalCost);
    document.getElementById('repTotalSale').textContent = money(totalSale);
    document.getElementById('repTotalUnits').textContent = totalUnits.toLocaleString('en-US');

    // Consolidado por categoría
    document.getElementById('reportsCategoryBody').innerHTML = app.state.categories
      .map((c) => {
        const prods = app.state.products.filter((p) => p.categoryId === c.id);
        const units = prods.reduce((s, p) => s + p.stock, 0);
        const cost = prods.reduce((s, p) => s + p.stock * p.buyPrice, 0);
        const pct = totalCost > 0 ? ((cost / totalCost) * 100).toFixed(1) : '0.0';
        return `
          <tr>
            <td class="fw-semibold">${c.name}</td>
            <td class="text-center font-mono">${prods.length}</td>
            <td class="text-center font-mono">${units}</td>
            <td class="text-end font-mono fw-semibold">${money(cost)}</td>
            <td class="text-end font-mono text-muted">${pct}%</td>
          </tr>
        `;
      })
      .join('');

    // Stock bajo y reposición
    const lowProducts = app.state.products.filter((p) => p.stock <= p.minStock);
    document.getElementById('reportsLowStockBody').innerHTML =
      lowProducts
        .map((p) => {
          const st = getStatusInfo(p);
          const deficit = Math.max(1, p.minStock * 2 - p.stock);
          return `
          <tr>
            <td class="font-mono small text-muted">${p.sku}</td>
            <td class="fw-medium">${p.name}</td>
            <td class="small text-muted">${getSupName(p.supplierId)}</td>
            <td class="text-center font-mono fw-bold text-danger">${p.stock} / ${p.minStock}</td>
            <td class="text-center"><span class="badge bg-warning-subtle text-warning-emphasis">+${deficit} uds</span></td>
            <td><span class="badge-status ${st.cls}">${st.label}</span></td>
          </tr>
        `;
        })
        .join('') || `<tr><td colspan="6" class="text-center text-muted py-4">Todos los productos tienen stock óptimo.</td></tr>`;

    // Movimientos resumen
    document.getElementById('reportsMovementsBody').innerHTML = [...app.state.movements]
      .reverse()
      .map((m) => {
        const p = getProd(m.productId);
        return `
          <tr>
            <td class="font-mono small text-muted">${m.date}</td>
            <td class="text-capitalize fw-semibold">${m.type}</td>
            <td>${p ? p.name : 'Producto'}</td>
            <td class="text-center font-mono">${m.qty}</td>
            <td class="small font-mono">${m.ref || '-'}</td>
            <td class="small text-muted">${m.user}</td>
          </tr>
        `;
      })
      .join('');
  }

  function initReports() {
    document.querySelectorAll('.segmented-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.segmented-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.reportTab;
        document.querySelectorAll('.report-panel').forEach((p) => p.classList.add('d-none'));
        document.getElementById(`report-panel-${target}`).classList.remove('d-none');
      });
    });
  }

  function exportCSV(kind) {
    const { getProd, showToast } = app.utils;
    let csv = '';

    if (kind === 'low_stock') {
      csv =
        'SKU,Producto,Stock Actual,Stock Minimo\n' +
        app.state.products
          .filter((p) => p.stock <= p.minStock)
          .map((p) => `${p.sku},"${p.name}",${p.stock},${p.minStock}`)
          .join('\n');
    } else if (kind === 'valuation') {
      csv =
        'SKU,Producto,Stock,Precio Compra,Valor Total\n' +
        app.state.products
          .map((p) => `${p.sku},"${p.name}",${p.stock},${p.buyPrice},${(p.stock * p.buyPrice).toFixed(2)}`)
          .join('\n');
    } else {
      csv =
        'Fecha,Tipo,Producto,Cantidad,Stock Anterior,Stock Nuevo,Referencia,Motivo,Responsable\n' +
        app.state.movements
          .map(
            (m) =>
              `${m.date},${m.type},"${(getProd(m.productId) || {}).name}",${m.qty},${m.prev},${m.next},"${m.ref}","${m.reason}","${m.user}"`
          )
          .join('\n');
    }

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reporte_${kind}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Reporte ${kind}.csv descargado`);
  }

  app.modules.renderReports = renderReports;
  app.modules.initReports = initReports;
  window.exportCSV = exportCSV;
})(window.InvenPro);
