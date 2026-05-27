var HomePage = {
  render: function () {
    var schools = Store.getSchools();
    var tasks = Store.getTasks();
    var stats = {
      schools: schools.length,
      known: schools.filter(function (s) { return s.status === 'known' || s.status === 'applied'; }).length,
      urgent: schools.filter(function (s) { return s.status === 'deadline-approaching'; }).length,
      tasksPending: tasks.filter(function (t) { return t.status !== 'completed'; }).length,
    };
    var daysLeft = Utils.daysUntil('2027-09-01') || '—';
    var upcomingTasks = tasks.filter(function (t) { return t.status !== 'completed'; }).slice(0, 3);

    var upcomingHtml = '';
    if (upcomingTasks.length > 0) {
      upcomingHtml = upcomingTasks.map(function (t) {
        var dueStyle = 'color:var(--text-light)';
        if (t.dueDate && Utils.daysUntil(t.dueDate) <= 90) dueStyle = 'color:var(--danger)';
        return '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:13px;">' +
          '<span>' + Utils.escapeHtml(t.title) + '</span>' +
          '<span style="' + dueStyle + '">' + (t.dueDate ? Utils.formatDate(t.dueDate) : '—') + '</span>' +
        '</div>';
      }).join('');
    } else {
      upcomingHtml = '<div style="color:var(--text-light);font-size:13px;padding:8px 0;">\u{1F389} 暂无即将截止的任务</div>';
    }

    var content = document.getElementById('content');
    content.innerHTML = '' +
      '<div class="page-enter">' +
        '<div style="margin-bottom:24px;">' +
          '<h2 style="font-size:22px;">\u{1F44B} 欢迎回来</h2>' +
          '<p style="color:var(--text-secondary);margin-top:4px;font-size:14px;">大二下学期 · 距保研还有 ' + daysLeft + ' 天</p>' +
        '</div>' +
        '<div class="stats-grid">' +
          '<div class="stat-card"><div style="color:var(--primary);" class="stat-num">' + stats.schools + '</div><div class="stat-label">已关注院校</div></div>' +
          '<div class="stat-card"><div style="color:var(--success);" class="stat-num">' + stats.known + '</div><div class="stat-label">已了解院校</div></div>' +
          '<div class="stat-card"><div style="color:var(--danger);" class="stat-num">' + stats.urgent + '</div><div class="stat-label">即将截止</div></div>' +
          '<div class="stat-card"><div style="color:#1565c0;" class="stat-num">' + stats.tasksPending + '</div><div class="stat-label">待办任务</div></div>' +
        '</div>' +
        '<div class="card" style="margin-bottom:16px;">' +
          '<h3 style="font-size:15px;margin-bottom:12px;">\u23F0 即将截止</h3>' +
          upcomingHtml +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button class="btn btn-primary" onclick="Router.navigate(\'/schools\')">\u{1F3EB} 浏览院校</button>' +
          '<button class="btn btn-outline" onclick="Router.navigate(\'/plan\')">\u{1F4CB} 查看规划</button>' +
          '<button class="btn btn-outline" onclick="Router.navigate(\'/materials\')">\u{1F4C4} 编辑材料</button>' +
        '</div>' +
      '</div>';
  }
};