const Sidebar = {
  navItems: [
    { path: '/', icon: '\u{1F4CA}', label: '首页' },
    { path: '/schools', icon: '\u{1F3EB}', label: '院校' },
    { path: '/plan', icon: '\u{1F4CB}', label: '规划' },
    { path: '/materials', icon: '\u{1F4C4}', label: '材料' },
    { path: '/settings', icon: '\u{2699}\u{FE0F}', label: '设置' },
  ],

  render() {
    const el = document.getElementById('sidebar');
    el.innerHTML = '<div class="logo">\u{1F393}</div>' +
      this.navItems.map(item =>
        '<a class="nav-item' + (Router._current === item.path ? ' active' : '') + '" href="#' + item.path + '" title="' + item.label + '">' + item.icon + '</a>'
      ).join('');
  },

  updateActive() {
    document.querySelectorAll('#sidebar .nav-item').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('href') === '#' + Router._current);
    });
  }
};