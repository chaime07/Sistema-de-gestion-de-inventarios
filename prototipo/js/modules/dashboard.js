window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  let barChartInstance = null;
  let doughnutChartInstance = null;

  function renderKPIs() {
    const { money } = app.utils;
    const { products, movements } = app.state;

    const totalProducts = products.length;
    const totalValue = products.reduce((acc, p) => acc + p.stock * p.buyPrice, 0);
    const lowCount = products.filter((p) => p.stock > 0 && p.stock <= p.minStock).length;
    const outCount = products.filter((p) => p.stock === 0).length;
    const entradas = movements.filter((m) => m.type === 'entrada').length;
    const salidas = movements.filter((m) => m.type === 'salida').length;

    document.getElementById('kpiTotalProducts').textContent = totalProducts;
    document.getElementById('kpiTotalValue').textContent = money(totalValue);
    document.getElementById('kpiLowStock').textContent = lowCount + outCount;
    document.getElementById('kpiOutStockLabel').textContent = `${outCount} agotados, ${lowCount} por reponer`;
    document.getElementById('kpiMovements').textContent = movements.length;
    document.getElementById('kpiMovementsBreakdown').textContent = `${entradas} entradas · ${salidas} salidas`;
  }

  function renderCharts() {
    const { monthlySeries, categories, products } = app.state;

    const ctxBar = document.getElementById('movementsBarChart');
    if (barChartInstance) barChartInstance.destroy();
    barChartInstance = new Chart(ctxBar, {
      type: 'bar',
      data: {
        labels: monthlySeries.labels,
        datasets: [
          { label: 'Entradas', data: monthlySeries.entradas, backgroundColor: '#4f46e5', borderRadius: 6 },
          { label: 'Salidas', data: monthlySeries.salidas, backgroundColor: '#cbd5e1', borderRadius: 6 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'top', align: 'end' } },
        scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } }
      }
    });

    const catLabels = categories.map((c) => c.name);
    const catStocks = categories.map((c) =>
      products.filter((p) => p.categoryId === c.id).reduce((s, p) => s + p.stock, 0)
    );

    const ctxDoughnut = document.getElementById('categoryDoughnutChart');
    if (doughnutChartInstance) doughnutChartInstance.destroy();
    doughnutChartInstance = new Chart(ctxDoughnut, {
      type: 'doughnut',
      data: {
        labels: catLabels,
        datasets: [
          {
            data: catStocks,
            backgroundColor: ['#4f46e5', '#10b981', '#f59e0b', '#0ea5e9', '#8b5cf6'],
            borderWidth: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12 } } }
      }
    });
  }

  function renderDashboardProducts() {
    const { money, getCatName, getStatusInfo } = app.utils;
    const tbody = document.getElementById('dashboardProductsBody');

    tbody.innerHTML = app.state.products
      .slice(0, 6)
      .map((p) => {
        const st = getStatusInfo(p);
        return `
          <tr>
            <td class="fw-semibold text-muted small">${p.sku}</td>
            <td class="fw-medium">${p.name}</td>
            <td>${getCatName(p.categoryId)}</td>
            <td class="text-end">${money(p.sellPrice)}</td>
            <td class="text-center fw-bold">${p.stock}</td>
            <td class="text-center text-muted">${p.minStock}</td>
            <td><span class="badge-status ${st.cls}">${st.label}</span></td>
          </tr>
        `;
      })
      .join('');
  }

  app.modules.renderKPIs = renderKPIs;
  app.modules.renderCharts = renderCharts;
  app.modules.renderDashboardProducts = renderDashboardProducts;
})(window.InvenPro);
