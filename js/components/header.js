const Header = {
  titles: {
    '/': '首页仪表盘',
    '/schools': '院校情报库',
    '/plan': '个人规划看板',
    '/materials': '材料管理中心',
    '/settings': '设置'
  },

  render() {
    const el = document.getElementById('header');
    el.innerHTML = '<span class="page-title">' + (this.titles[Router._current] || '保研助手') + '</span><div class="header-actions"></div>';
    this._addLockBtn();
  },

  setActions(html) {
    const container = document.querySelector('#header .header-actions');
    container.innerHTML = html;
    this._addLockBtn();
  },

  _addLockBtn() {
    const container = document.querySelector('#header .header-actions');
    const existing = container.querySelector('.lock-btn');
    if (existing) return;
    const btn = document.createElement('button');
    btn.className = 'btn btn-sm btn-outline lock-btn';
    btn.textContent = '🔒';
    btn.title = '锁定';
    btn.onclick = function () { Store.logout(); location.reload(); };
    container.appendChild(btn);
  }
};