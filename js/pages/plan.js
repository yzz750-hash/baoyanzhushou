var PlanPage = {
  render: function () {
    var tasks = Store.getTasks();
    var daysLeft = Utils.daysUntil('2027-09-01') || '—';
    var sorted = [].concat(tasks).sort(function (a, b) {
      var order = { urgent: 0, ongoing: 1, pending: 2, completed: 3 };
      return (order[a.status] || 99) - (order[b.status] || 99);
    });
    var content = document.getElementById('content');
    content.innerHTML = '' +
      '<div class="page-enter">' +
        '<div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;flex-wrap:wrap;">' +
          '<div class="card" style="padding:10px 18px;display:flex;align-items:center;gap:8px;">' +
            '<span style="font-size:14px;">\u{1F4C5}</span>' +
            '<span style="font-size:14px;font-weight:600;">大二下学期 · 2026春</span>' +
          '</div>' +
          '<div class="card" style="padding:10px 18px;display:flex;align-items:center;gap:8px;background:var(--primary-light);border-color:var(--primary);">' +
            '<span style="font-size:14px;">\u23F3</span>' +
            '<span style="font-size:14px;font-weight:600;color:var(--primary);">距保研还有 ' + daysLeft + ' 天</span>' +
          '</div>' +
        '</div>' +
        '<div class="item-list">' +
          sorted.map(function (t) { return Card.taskCard(t); }).join('') +
        '</div>' +
        '<div style="margin-top:12px;">' +
          '<button class="btn btn-primary" onclick="PlanPage.showForm()">+ 新增任务</button>' +
        '</div>' +
      '</div>';
    Header.setActions('');
  },

  toggleTask: function (id) {
    Store.toggleTask(id);
    this.render();
  },

  showForm: function (id) {
    var t = id ? Store.getTask(id) : null;
    var statuses = [{ v: 'ongoing', l: '进行中' }, { v: 'pending', l: '待办' }, { v: 'urgent', l: '紧急' }, { v: 'completed', l: '已完成' }];
    var categories = [{ v: 'study', l: '学习' }, { v: 'exam', l: '考试' }, { v: 'material', l: '材料' }, { v: 'application', l: '申请' }];
    Modal.showForm(id ? '编辑任务' : '新增任务', '' +
      '<div class="form-group"><label>任务标题 *</label><input class="form-input" id="t-title" value="' + (t ? Utils.escapeHtml(t.title) : '') + '"></div>' +
      '<div class="form-group"><label>描述</label><textarea class="form-textarea" id="t-desc">' + (t ? Utils.escapeHtml(t.description) : '') + '</textarea></div>' +
      '<div class="form-row">' +
        '<div class="form-group"><label>截止日期</label><input class="form-input" id="t-due" type="date" value="' + (t ? t.dueDate : '') + '"></div>' +
        '<div class="form-group"><label>优先级</label><select class="form-select" id="t-priority"><option value="high"' + (t && t.priority === 'high' ? ' selected' : '') + '>高</option><option value="medium"' + (t && t.priority === 'medium' ? ' selected' : '') + '>中</option><option value="low"' + (t && t.priority === 'low' ? ' selected' : '') + '>低</option></select></div>' +
      '</div>' +
      '<div class="form-row">' +
        '<div class="form-group"><label>状态</label><select class="form-select" id="t-status">' + statuses.map(function (s) { return '<option value="' + s.v + '"' + (t && t.status === s.v ? ' selected' : '') + '>' + s.l + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label>类别</label><select class="form-select" id="t-category">' + categories.map(function (c) { return '<option value="' + c.v + '"' + (t && t.category === c.v ? ' selected' : '') + '>' + c.l + '</option>'; }).join('') + '</select></div>' +
      '</div>'
    , function () {
      var data = {
        title: document.getElementById('t-title').value.trim(),
        description: document.getElementById('t-desc').value.trim(),
        dueDate: document.getElementById('t-due').value,
        priority: document.getElementById('t-priority').value,
        status: document.getElementById('t-status').value,
        category: document.getElementById('t-category').value
      };
      if (!data.title) { alert('请输入任务标题'); return false; }
      if (id) Store.updateTask(id, data);
      else Store.addTask(data);
      PlanPage.render();
      return true;
    });
  },

  editTask: function (id) { this.showForm(id); },

  deleteTask: function (id) {
    Modal.confirm('确认删除', '确定要删除这个任务吗？', function () {
      Store.deleteTask(id);
      PlanPage.render();
    });
  }
};