window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  function renderMovements() {
    const { getProd } = app.utils;
    const t = document.getElementById('filterMovType').value;
    const pid = document.getElementById('filterMovProduct').value;
    const filtered = [...app.state.movements]
      .reverse()
      .filter((m) => (!t || m.type === t) && (!pid || String(m.productId) === pid));

    document.getElementById('movementsTableBody').innerHTML = filtered
      .map((m) => {
        const p = getProd(m.productId);
        const typeCls = m.type === 'entrada' ? 'status-in' : m.type === 'salida' ? 'status-exit' : 'status-adj';
        const sign = m.type === 'salida' ? '-' : '+';
        return `
          <tr>
            <td class="small text-muted">${m.date}</td>
            <td><span class="badge-status ${typeCls} text-capitalize">${m.type}</span></td>
            <td class="fw-medium">${p ? p.name : 'Producto'}</td>
            <td class="text-center fw-bold">${sign}${m.qty}</td>
            <td class="text-center text-muted">${m.prev}</td>
            <td class="text-center fw-semibold">${m.next}</td>
            <td class="small"><span class="fw-semibold">${m.ref || '-'}</span> · ${m.reason}</td>
            <td class="small text-muted">${m.user}</td>
          </tr>
        `;
      })
      .join('');
  }

  function updateMovStockHint() {
    const p = app.utils.getProd(Number(document.getElementById('movProduct').value));
    document.getElementById('movStockHint').textContent = p ? `Stock disponible actual: ${p.stock} unidades` : '';
  }

  function openMovementModal(productId = null) {
    document.getElementById('movementForm').reset();
    document.getElementById('movError').classList.add('d-none');
    if (productId) document.getElementById('movProduct').value = String(productId);
    updateMovStockHint();
    bootstrap.Modal.getOrCreateInstance(document.getElementById('movementModal')).show();
  }

  function initMovements() {
    ['filterMovType', 'filterMovProduct'].forEach((id) => {
      document.getElementById(id).addEventListener('change', renderMovements);
    });

    document.getElementById('movProduct').addEventListener('change', updateMovStockHint);

    document.getElementById('movementForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const { getProd, showToast } = app.utils;
      const errBox = document.getElementById('movError');
      errBox.classList.add('d-none');

      const productId = Number(document.getElementById('movProduct').value);
      const type = document.getElementById('movType').value;
      const qty = Number(document.getElementById('movQty').value);
      const ref = document.getElementById('movRef').value.trim();
      const reason = document.getElementById('movReason').value.trim();

      const p = getProd(productId);
      if (type === 'salida' && qty > p.stock) {
        errBox.textContent = `Stock insuficiente para realizar la salida (disponible: ${p.stock}).`;
        errBox.classList.remove('d-none');
        return;
      }

      const prev = p.stock;
      const next = type === 'salida' ? prev - qty : prev + qty;
      p.stock = next;

      app.state.movements.push({
        id: app.state.movements.length + 1,
        date: new Date().toISOString().slice(0, 16).replace('T', ' '),
        type,
        productId,
        qty,
        prev,
        next,
        ref,
        reason,
        user: 'Carlos Mendoza'
      });

      if (type === 'salida') app.state.monthlySeries.salidas[5] += qty;
      else app.state.monthlySeries.entradas[5] += qty;

      bootstrap.Modal.getInstance(document.getElementById('movementModal')).hide();
      showToast(`Movimiento (${type}) registrado. Nuevo stock: ${next}`);
      app.renderAll();
    });
  }

  app.updateMovStockHint = updateMovStockHint;
  app.modules.renderMovements = renderMovements;
  app.modules.initMovements = initMovements;
  window.openMovementModal = openMovementModal;
})(window.InvenPro);
