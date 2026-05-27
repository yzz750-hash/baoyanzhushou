(function () {
  Store.init();

  function boot() {
    Router.route('/', function () { Sidebar.updateActive(); Header.render(); HomePage.render(); });
    Router.route('/schools', function () { Sidebar.updateActive(); Header.render(); SchoolsPage.render(); });
    Router.route('/plan', function () { Sidebar.updateActive(); Header.render(); PlanPage.render(); });
    Router.route('/materials', function () { Sidebar.updateActive(); Header.render(); MaterialsPage.render(); });
    Router.route('/settings', function () { Sidebar.updateActive(); Header.render(); SettingsPage.render(); });

    Sidebar.render();
    Router.init();
  }

  if (Store.isAuthenticated()) {
    document.getElementById('login-overlay').classList.add('hidden');
    boot();
  } else {
    document.getElementById('login-overlay').classList.remove('hidden');
    document.getElementById('login-btn').addEventListener('click', function () {
      var pwd = document.getElementById('login-password').value;
      if (Store.login(pwd)) {
        document.getElementById('login-overlay').classList.add('hidden');
        boot();
      } else {
        document.getElementById('login-error').textContent = '❌ 密码错误，请重试';
        document.getElementById('login-password').value = '';
        document.getElementById('login-password').focus();
      }
    });
    document.getElementById('login-password').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { document.getElementById('login-btn').click(); }
    });
    document.getElementById('login-password').focus();
  }
})();