(function () {
  Store.init();

  Router.route('/', function () { Sidebar.updateActive(); Header.render(); HomePage.render(); });
  Router.route('/schools', function () { Sidebar.updateActive(); Header.render(); SchoolsPage.render(); });
  Router.route('/plan', function () { Sidebar.updateActive(); Header.render(); PlanPage.render(); });
  Router.route('/materials', function () { Sidebar.updateActive(); Header.render(); MaterialsPage.render(); });
  Router.route('/settings', function () { Sidebar.updateActive(); Header.render(); SettingsPage.render(); });

  Sidebar.render();
  Router.init();
})();