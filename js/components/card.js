const Card = {
  schoolCard: function (school) {
    var statusMap = { researching: ['badge-orange', '待了解'], known: ['badge-green', '已了解'], 'deadline-approaching': ['badge-red', '即将截止'], applied: ['badge-blue', '已申请'] };
    var s = statusMap[school.status] || ['badge-gray', '未知'];
    var badgeCls = s[0], badgeText = s[1];
    return '' +
      '<div class="item-row" data-id="' + school.id + '" onclick="SchoolsPage.showDetail(\'' + school.id + '\')">' +
        '<div class="item-icon" style="background:var(--primary-light);color:var(--primary);">\u{1F3EB}</div>' +
        '<div class="item-body">' +
          '<div class="item-title">' + Utils.escapeHtml(school.name) + '</div>' +
          '<div class="item-meta">' + school.type + (school.affil ? ' · ' + school.affil : '') + ' · ' + school.location + ' · ' + school.major + '</div>' +
          '<div class="item-meta" style="color:var(--primary);margin-top:2px;">\u{1F4C5} ' + (school.summerCamp ? '\u{7761}\u{4EE4}\u{8425}\u{FF1A}' + school.summerCamp : '') + (school.preAdmit ? ' · \u{9884}\u{63A8}\u{514D}\u{FF1A}' + school.preAdmit : '') + '</div>' +
        '</div>' +
        '<div class="item-right">' +
          '<span class="badge ' + badgeCls + '">' + badgeText + '</span>' +
        '</div>' +
      '</div>';
  },

  taskCard: function (task) {
    var statusMap = { ongoing: ['status-line-ongoing', 'badge-orange', '进行中'], completed: ['status-line-completed', 'badge-green', '已完成'], urgent: ['status-line-urgent', 'badge-red', '❗ 紧急'], pending: ['status-line-pending', 'badge-gray', '待办'] };
    var s = statusMap[task.status] || ['', 'badge-gray', '未知'];
    var lineCls = s[0], badgeCls = s[1], badgeText = s[2];
    var daysInfo = '';
    if (task.dueDate) {
      var d = Utils.daysUntil(task.dueDate);
      daysInfo = ' · 还剩 ' + d + ' 天';
    }
    return '' +
      '<div class="item-row ' + lineCls + '" data-id="' + task.id + '">' +
        '<div class="item-body" onclick="PlanPage.toggleTask(\'' + task.id + '\')" style="cursor:pointer;">' +
          '<div class="item-title">' + Utils.escapeHtml(task.title) + '</div>' +
          '<div class="item-meta">\u{1F4C5} ' + (task.dueDate ? Utils.formatDate(task.dueDate) : '无截止日期') + daysInfo + '</div>' +
        '</div>' +
        '<div class="item-right" style="display:flex;gap:6px;align-items:center;">' +
          '<span class="badge ' + badgeCls + '">' + badgeText + '</span>' +
          '<button class="btn btn-sm btn-outline" onclick="PlanPage.editTask(\'' + task.id + '\')">\u{270F}\u{FE0F}</button>' +
          '<button class="btn btn-sm btn-danger" onclick="PlanPage.deleteTask(\'' + task.id + '\')">\u{1F5D1}\u{FE0F}</button>' +
        '</div>' +
      '</div>';
  },

  materialCard: function (mat) {
    var statusMap = { draft: ['badge-orange', '草稿'], reviewing: ['badge-blue', '审核中'], final: ['badge-green', '定稿'] };
    var s = statusMap[mat.status] || ['badge-gray', '未知'];
    var badgeCls = s[0], badgeText = s[1];
    var icons = { ps: '\u{1F4DD}', cv: '\u{1F4C4}', recommendation: '\u{2709}\u{FE0F}', transcript: '\u{1F4CA}', certificate: '\u{1F3C6}', other: '\u{1F4CE}' };
    return '' +
      '<div class="item-row" onclick="MaterialsPage.openEditor(\'' + mat.id + '\')">' +
        '<div class="item-icon" style="background:var(--primary-light);color:var(--primary);">' + (icons[mat.type] || '\u{1F4CE}') + '</div>' +
        '<div class="item-body">' +
          '<div class="item-title">' + Utils.escapeHtml(mat.title) + '</div>' +
          '<div class="item-meta">版本 ' + mat.currentVersion + ' · 最后编辑 ' + Utils.formatDate(mat.updatedAt) + '</div>' +
        '</div>' +
        '<div class="item-right">' +
          '<span class="badge ' + badgeCls + '">' + badgeText + '</span>' +
        '</div>' +
      '</div>';
  }
};