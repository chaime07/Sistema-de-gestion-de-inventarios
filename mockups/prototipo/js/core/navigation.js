window.InvenPro = window.InvenPro || {};

(function (app) {
  const viewTitles = {
    dashboard: 'Dashboard Principal',
    productos: 'Catálogo de Productos',
    categorias: 'Categorías',
    proveedores: 'Proveedores',
    movimientos: 'Movimientos (Kardex)',
    reportes: 'Reportes',
    usuarios: 'Usuarios y Roles'
  };

  function switchView(viewName) {
    document.querySelectorAll('.view-section').forEach((el) => el.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.sidebar-link').forEach((el) => {
      el.classList.toggle('active', el.dataset.view === viewName);
    });

    document.getElementById('pageTitle').textContent = viewTitles[viewName] || 'InvenPro';
    document.getElementById('sidebar').classList.remove('show');

    if (viewName === 'dashboard' && app.modules.renderCharts) {
      app.modules.renderCharts();
    }
  }

  function showAppShell() {
    document.getElementById('loginScreen').classList.add('d-none');
    document.getElementById('appShell').classList.remove('d-none');
    if (app.modules.renderCharts) {
      app.modules.renderCharts();
    }
  }

  function showLoginScreen() {
    document.getElementById('appShell').classList.add('d-none');
    document.getElementById('loginScreen').classList.remove('d-none');
  }

  function initNavigation() {
    document.querySelectorAll('.sidebar-link').forEach((link) => {
      link.addEventListener('click', () => switchView(link.dataset.view));
    });

    document.getElementById('toggleSidebarBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('show');
    });

    document.getElementById('globalSearch').addEventListener('input', (e) => {
      document.getElementById('filterProdSearch').value = e.target.value;
      switchView('productos');
      if (app.modules && typeof app.modules.renderProducts === 'function') {
        app.modules.renderProducts();
      }
    });

    // Login form
    document.getElementById('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const user = app.state.users.find((u) => u.email.toLowerCase() === email && u.active) || app.state.currentUser;
      app.state.currentUser = {
        ...user,
        initials: user.name
          .split(' ')
          .slice(0, 2)
          .map((n) => n[0])
          .join('')
          .toUpperCase()
      };
      document.getElementById('sidebarUserName').textContent = app.state.currentUser.name;
      document.getElementById('sidebarUserRole').textContent = app.utils.getRoleMeta(app.state.currentUser.role).label;
      document.getElementById('sidebarUserAvatar').textContent = app.state.currentUser.initials;
      showAppShell();
      app.utils.showToast(`Bienvenido, ${app.state.currentUser.name}`);
    });

    document.getElementById('togglePasswordBtn').addEventListener('click', () => {
      const input = document.getElementById('loginPassword');
      const icon = document.getElementById('togglePasswordIcon');
      const isPass = input.type === 'password';
      input.type = isPass ? 'text' : 'password';
      icon.textContent = isPass ? 'visibility_off' : 'visibility';
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
      showLoginScreen();
      app.utils.showToast('Sesión cerrada correctamente');
    });
  }

  app.navigation = {
    switchView,
    showAppShell,
    showLoginScreen,
    initNavigation
  };

  window.switchView = switchView;
})(window.InvenPro);
