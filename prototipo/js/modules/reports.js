window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  function renderReports() {
    const { money, getSupName } = app.utils;
    let grandTotal = 0;

    const rows = app.state.products
      .map((p) => {
        const val = p.stock * p.buyPrice;
        grandTotal += val;
        const deficit = p.stock <= p.minStock ? Math.max(1, p.minStock * 2 - p.stock) : 0;
        return `
          <tr>
            <td class="small text-muted fw-semibold">${p.sku}</td>
            <td class="fw-medium">${p.name}</td>
            <td class="small text-muted">${getSupName(p.supplierId)}</td>
            <td class="text-center fw-bold ${p.stock <= p.minStock ? 'text-danger' : ''}">${p.stock}</td>
            <td class="text-center text-muted">${p.minStock}</td>
            <td class="text-center">${
              deficit > 0
                ? `<span class="badge bg-warning-subtle text-warning-emphasis">+${deficit} uds</span>`
                : '<span class="text-muted small">Óptimo</span>'
            }</td>
            <td class="text-end fw-semibold">${money(val)}</td>
          </tr>
        `;
      })
      .join('');

    document.getElementById('reportsTableBody').innerHTML = rows;
    document.getElementById('reportTotalValBadge').textContent = `Valoración Total: ${money(grandTotal)}`;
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
        'Fecha,Tipo,Producto,Cantidad,Stock Anterior,Stock Nuevo,Referencia,Motivo\n' +
        app.state.movements
          .map(
            (m) =>
              `${m.date},${m.type},"${(getProd(m.productId) || {}).name}",${m.qty},${m.prev},${m.next},"${m.ref}","${m.reason}"`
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
  window.exportCSV = exportCSV;
})(window.InvenPro);
