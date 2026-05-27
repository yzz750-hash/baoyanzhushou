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
  },

  setActions(html) {
    document.querySelector('#header .header-actions').innerHTML = html;
  }
};