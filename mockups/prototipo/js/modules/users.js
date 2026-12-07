window.InvenPro = window.InvenPro || {};
window.InvenPro.modules = window.InvenPro.modules || {};

(function (app) {
  function renderUsers() {
    const { getRoleMeta } = app.utils;
    const roleFilter = document.getElementById('filterUserRole').value;
    const statusFilter = document.getElementById('filterUserStatus').value;

    const filtered = app.state.users.filter((u) => {
      const matchRole = !roleFilter || u.role === roleFilter;
      const matchStatus =
        !statusFilter || (statusFilter === 'active' && u.active) || (statusFilter === 'inactive' && !u.active);
      return matchRole && matchStatus;
    });

    document.getElementById('usersTableBody').innerHTML =
      filtered
        .map((u) => {
          const role = getRoleMeta(u.role);
          const statusCls = u.active ? 'status-ok' : 'status-inactive';
          const statusLabel = u.active ? 'Activo' : 'Inactivo';
          return `
          <tr>
            <td class="fw-semibold">${u.name}</td>
            <td class="small text-muted">${u.email}</td>
            <td><span class="badge-status ${role.cls}">${role.label}</span></td>
            <td class="font-mono small text-muted">${u.lastAccess}</td>
            <td><span class="badge-status ${statusCls}">${statusLabel}</span></td>
            <td class="text-end">
              <button class="btn btn-sm btn-outline-subtle" title="Activar / Inactivar" onclick="toggleUserStatus(${u.id})">
                <span class="material-symbols-outlined" style="font-size: 16px;">${u.active ? 'person_off' : 'person_check'}</span>
              </button>
            </td>
          </tr>
        `;
        })
        .join('') || `<tr><td colspan="6" class="text-center text-muted py-4">No hay usuarios con los filtros actuales.</td></tr>`;
  }

  function toggleUserStatus(id) {
    const user = app.state.users.find((u) => u.id === id);
    if (!user) return;
    user.active = !user.active;
    app.utils.showToast(`Usuario ${user.name} ${user.active ? 'activado' : 'inactivado'}`);
    renderUsers();
  }

  function openUserModal() {
    document.getElementById('userForm').reset();
    bootstrap.Modal.getOrCreateInstance(document.getElementById('userModal')).show();
  }

  function initUsers() {
    document.getElementById('filterUserRole').addEventListener('change', renderUsers);
    document.getElementById('filterUserStatus').addEventListener('change', renderUsers);

    document.getElementById('userForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const newId = Math.max(0, ...app.state.users.map((u) => u.id)) + 1;
      app.state.users.push({
        id: newId,
        name: document.getElementById('usrName').value.trim(),
        email: document.getElementById('usrEmail').value.trim(),
        role: document.getElementById('usrRole').value,
        lastAccess: 'Pendiente',
        active: true
      });
      bootstrap.Modal.getInstance(document.getElementById('userModal')).hide();
      app.utils.showToast('Usuario registrado en el sistema');
      renderUsers();
    });
  }

  app.modules.renderUsers = renderUsers;
  app.modules.initUsers = initUsers;
  window.openUserModal = openUserModal;
  window.toggleUserStatus = toggleUserStatus;
})(window.InvenPro);
