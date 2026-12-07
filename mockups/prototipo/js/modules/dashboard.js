window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  let barChartInstance = null;
  let doughnutChartInstance = null;

  function renderKPIs() {
    const { money } = app.utils;
    const { products, categories, movements } = app.state;

    const totalProducts = products.length;
    const activeCats = categories.filter((c) => c.active).length;
    const totalValue = products.reduce((acc, p) => acc + p.stock * p.buyPrice, 0);
    const lowCount = products.filter((p) => p.stock > 0 && p.stock <= p.minStock).length;
    const outCount = products.filter((p) => p.stock === 0).length;
    const entradas = movements.filter((m) => m.type === 'entrada').length;
    const salidas = movements.filter((m) => m.type === 'salida').length;

    document.getElementById('kpiTotalProducts').textContent = totalProducts;
    document.getElementById('kpiActiveCategoriesLabel').textContent = `En ${activeCats} categorías operativas`;
    document.getElementById('kpiTotalValue').textContent = money(totalValue);
    document.getElementById('kpiLowStock').textContent = lowCount + outCount;
    document.getElementById('kpiOutStockLabel').textContent = `${outCount} agotados y ${lowCount} en umbral mínimo`;
    document.getElementById('kpiMovements').textContent = movements.length;
    document.getElementById('kpiMovementsBreakdown').textContent = `${entradas} entradas y ${salidas} salidas`;
  }

  function renderCharts() {
    const { monthlySeries, categories, products } = app.state;

    const ctxBar = document.getElementById('movementsBarChart');
    if (ctxBar) {
      if (barChartInstance) barChartInstance.destroy();
      barChartInstance = new Chart(ctxBar, {
        type: 'bar',
        data: {
          labels: monthlySeries.labels,
          datasets: [
            { label: 'Entradas', data: monthlySeries.entradas, backgroundColor: '#00513C', borderRadius: 6 },
            { label: 'Salidas', data: monthlySeries.salidas, backgroundColor: '#9F1239', borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'top', align: 'end' } },
          scales: {
            y: { beginAtZero: true, grid: { color: '#F1F5F9' } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    const activeCats = categories.filter((c) => c.active);
    const catLabels = activeCats.map((c) => c.name);
    const catStocks = activeCats.map((c) =>
      products.filter((p) => p.categoryId === c.id).reduce((s, p) => s + p.stock, 0)
    );

    const ctxDoughnut = document.getElementById('categoryDoughnutChart');
    if (ctxDoughnut) {
      if (doughnutChartInstance) doughnutChartInstance.destroy();
      doughnutChartInstance = new Chart(ctxDoughnut, {
        type: 'doughnut',
        data: {
          labels: catLabels,
          datasets: [
            {
              data: catStocks,
              backgroundColor: ['#9F1239', '#515F74', '#00513C', '#D97706'],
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
  }

  function renderDashboardProducts() {
    const { getStatusInfo, getProd } = app.utils;

    // Alertas de reposición prioritaria
    const alerts = [...app.state.products]
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 5);

    document.getElementById('dashboardAlertsBody').innerHTML = alerts
      .map((p) => {
        const st = getStatusInfo(p);
        return `
          <tr>
            <td class="font-mono small text-muted">${p.sku}</td>
            <td class="fw-medium">${p.name}</td>
            <td class="font-mono text-center fw-semibold ${p.stock <= p.minStock ? 'text-danger' : ''}">${p.stock} / ${p.minStock}</td>
            <td><span class="badge-status ${st.cls}">${st.label}</span></td>
          </tr>
        `;
      })
      .join('');

    // Actividad reciente (Kardex)
    const recent = [...app.state.movements].reverse().slice(0, 4);
    document.getElementById('dashboardActivityFeed').innerHTML = recent
      .map((m) => {
        const p = getProd(m.productId);
        const isOut = m.type === 'salida';
        const sign = isOut ? '-' : '+';
        const deltaCls = isOut ? 'text-danger' : m.type === 'entrada' ? 'text-success' : 'text-primary';
        return `
          <div class="activity-item">
            <div class="overflow-hidden">
              <div class="fw-medium text-truncate">${p ? p.name : 'Producto'}</div>
              <div class="small text-muted text-truncate">${m.user} · <span class="font-mono">${m.ref || '-'}</span></div>
            </div>
            <div class="text-end flex-shrink-0">
              <div class="fw-bold font-mono ${deltaCls}">${sign}${m.qty} uds</div>
              <div class="small text-muted font-mono" style="font-size: 0.72rem;">${m.date}</div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  app.modules.renderKPIs = renderKPIs;
  app.modules.renderCharts = renderCharts;
  app.modules.renderDashboardProducts = renderDashboardProducts;
})(window.InvenPro);
