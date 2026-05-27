var SchoolsPage = {
  _filter: 'all',
  _affilFilter: 'all',
  _search: '',
  _view: 'list',

  render: function () {
    this._view = 'list';
    this._filter = 'all';
    this._affilFilter = 'all';
    this._search = '';
    this._renderList();
    this._renderActions();
  },

  _renderActions: function () {
    Header.setActions('' +
      '<button class="btn btn-primary btn-sm" onclick="SchoolsPage.showQuickAdd()">\u{1F50D} 快捷添加</button>' +
      '<button class="btn btn-outline btn-sm" onclick="SchoolsPage.showForm()">\u{270F}\u{FE0F} 手动</button>' +
      '<button class="btn btn-outline btn-sm" onclick="SchoolsPage.showBatchImport()">\u{1F4C1} 批量</button>');
  },

  _renderTabs: function (content) {
    var tabs = [
      { key: 'list', label: '\u{1F3EB} 我的院校' },
      { key: 'quickAdd', label: '\u{1F50D} 数据库' },
      { key: 'directions', label: '\u{1F4DA} 专业方向' }
    ];
    return '<div style="display:flex;gap:0;margin-bottom:16px;border-bottom:2px solid var(--border);">' +
      tabs.map(function (t) {
        var active = SchoolsPage._view === t.key;
        return '<div style="padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;border-bottom:2px solid ' + (active ? 'var(--primary)' : 'transparent') + ';margin-bottom:-2px;color:' + (active ? 'var(--primary)' : 'var(--text-secondary)') + ';transition:all 0.2s;" onclick="SchoolsPage._switchView(\'' + t.key + '\')">' + t.label + '</div>';
      }).join('') +
    '</div>' + content;
  },

  _switchView: function (key) {
    if (key === 'list') this.render();
    else if (key === 'quickAdd') this.showQuickAdd();
    else if (key === 'directions') this.showDirections();
  },

  _getFiltered: function () {
    var list = Store.getSchools();
    if (this._filter !== 'all') list = list.filter(function (s) { return s.type === SchoolsPage._filter; });
    if (this._affilFilter !== 'all') {
      list = list.filter(function (s) {
        if (SchoolsPage._affilFilter === '部属') return s.affil && s.affil.indexOf('直属') !== -1;
        return s.affil === SchoolsPage._affilFilter;
      });
    }
    if (this._search) {
      var q = this._search.toLowerCase();
      list = list.filter(function (s) { return s.name.toLowerCase().indexOf(q) !== -1 || s.location.toLowerCase().indexOf(q) !== -1 || (s.affil && s.affil.toLowerCase().indexOf(q) !== -1) || s.major.toLowerCase().indexOf(q) !== -1; });
    }
    return list;
  },

  _renderList: function () {
    var list = this._getFiltered();
    var all = Store.getSchools();
    var total = all.length;
    var known = all.filter(function (s) { return s.status === 'known' || s.status === 'applied'; }).length;
    var urgent = all.filter(function (s) { return s.status === 'deadline-approaching'; }).length;
    var types = ['all', '985', '211', '双一流', '外语类', '其他'];
    var affils = ['all', '教育部直属', '部属', '省属'];
    var content = document.getElementById('content');
    var listHtml = list.length > 0
      ? list.map(function (s) { return Card.schoolCard(s); }).join('')
      : '<div class="empty-state"><div class="empty-icon">\u{1F3EB}</div><p>还没有添加院校，点击右上角「+ 添加院校」开始吧</p></div>';
    content.innerHTML = this._renderTabs('' +
        '<div class="stats-bar">' +
          '<div class="stat-card"><div style="color:var(--primary);" class="stat-num">' + total + '</div><div class="stat-label">已关注</div></div>' +
          '<div class="stat-card"><div style="color:var(--success);" class="stat-num">' + known + '</div><div class="stat-label">已了解</div></div>' +
          '<div class="stat-card"><div style="color:var(--danger);" class="stat-num">' + urgent + '</div><div class="stat-label">即将截止</div></div>' +
        '</div>' +
        '<div class="filters">' +
          '<div class="search-wrap"><span class="search-icon">\u{1F50D}</span><input class="form-input" placeholder="搜索院校、城市、专业..." oninput="SchoolsPage._onSearch(this.value)"></div>' +
          types.map(function (t) { return '<div class="filter-btn' + (SchoolsPage._filter === t ? ' active' : '') + '" onclick="SchoolsPage._setFilter(\'' + t + '\')">' + (t === 'all' ? '全部' : t) + '</div>'; }).join('') +
          '<div style="width:100%;height:6px;"></div>' +
          affils.map(function (t) { return '<div class="filter-btn filter-btn-sm' + (SchoolsPage._affilFilter === t ? ' active' : '') + '" onclick="SchoolsPage._setAffilFilter(\'' + t + '\')">' + (t === 'all' ? '全部' : t) + '</div>'; }).join('') +
        '</div>' +
        '<div class="item-list">' + listHtml + '</div>' +
      '');
  },

  _onSearch: Utils.debounce(function (val) { SchoolsPage._search = val; SchoolsPage._renderList(); }, 150),

  _setFilter: function (filter) { this._filter = filter; this._renderList(); },
  _setAffilFilter: function (filter) { this._affilFilter = filter; this._renderList(); },

  showDetail: function (id) {
    var school = Store.getSchool(id);
    if (!school) return;
    var statusOpts = ['researching', 'known', 'deadline-approaching', 'applied'];
    var statusLabels = { researching: '待了解', known: '已了解', 'deadline-approaching': '即将截止', applied: '已申请' };
    var statusBadge = '<span class="badge badge-orange">' + (statusLabels[school.status] || '未知') + '</span>';
    var fields = [
      ['类型', '<span class="badge badge-orange">' + school.type + '</span>'],
      ['隶属', school.affil || '\u2014'],
      ['城市', school.location],
      ['专业', school.major],
      ['学位', school.degree],
      ['夏令营', school.summerCamp || '\u2014'],
      ['预推免', school.preAdmit || '\u2014'],
      ['要求', school.requirements || '\u2014'],
      ['状态', statusBadge]
    ];
    var detailHtml = '<div style="display:grid;grid-template-columns:80px 1fr;gap:8px;font-size:13px;">' +
      fields.map(function (f) { return '<span style="color:var(--text-secondary);">' + f[0] + '</span><span>' + f[1] + '</span>'; }).join('') +
      '</div>';
    if (school.notes) {
      detailHtml += '<div style="margin-top:12px;padding:10px;background:var(--primary-light);border-radius:8px;font-size:13px;">\u{1F4DD} ' + Utils.escapeHtml(school.notes) + '</div>';
    }
    if (school.links && school.links.length > 0) {
      detailHtml += '<div style="margin-top:12px;font-size:13px;">\u{1F517} ' + school.links.map(function (l) { return '<a href="' + l + '" target="_blank" style="color:var(--primary);">' + l + '</a>'; }).join('<br>') + '</div>';
    }
    detailHtml += '<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;">' +
      '<button class="btn btn-outline btn-sm" onclick="SchoolsPage.showEditForm(\'' + id + '\')">\u{270F}\u{FE0F} 编辑</button>' +
      '<button class="btn btn-outline btn-sm" onclick="SchoolsPage.cloneSchool(\'' + id + '\')">\u{1F4A1} 克隆</button>' +
      '<button class="btn btn-sm btn-danger" onclick="SchoolsPage._delete(\'' + id + '\')">\u{1F5D1}\u{FE0F} 删除</button>' +
    '</div>';
    Modal.show(school.name, detailHtml, null);
  },

  showForm: function () { this._showForm(null, '\u{2795} 添加院校', {}); },

  showEditForm: function (id) { var s = Store.getSchool(id); if (s) this._showForm(id, '\u{270F}\u{FE0F} 编辑院校', s); },

  _showForm: function (id, title, defaults) {
    var types = ['985', '211', '双一流', '外语类', '其他'];
    var statuses = [{ v: 'researching', l: '待了解' }, { v: 'known', l: '已了解' }, { v: 'deadline-approaching', l: '即将截止' }, { v: 'applied', l: '已申请' }];
    var priorities = [{ v: 'high', l: '高' }, { v: 'medium', l: '中' }, { v: 'low', l: '低' }];
    Modal.showForm(title, '' +
      '<div class="form-row">' +
        '<div class="form-group"><label>院校名称 *</label><input class="form-input" id="f-name" value="' + Utils.escapeHtml(defaults.name || '') + '" required></div>' +
        '<div class="form-group"><label>类型</label><select class="form-select" id="f-type">' + types.map(function (t) { return '<option' + (defaults.type === t ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label>隶属</label><input class="form-input" id="f-affil" value="' + Utils.escapeHtml(defaults.affil || '') + '" placeholder="省属 / 教育部直属"></div>' +
        '<div class="form-group"><label>城市</label><input class="form-input" id="f-location" value="' + Utils.escapeHtml(defaults.location || '') + '"></div>' +
      '</div>' +
      '<div class="form-row">' +
        '<div class="form-group"><label>专业</label><input class="form-input" id="f-major" value="' + Utils.escapeHtml(defaults.major || '') + '"></div>' +
        '<div class="form-group"><label>学位</label><select class="form-select" id="f-degree"><option' + (defaults.degree === '硕士' ? ' selected' : '') + '>硕士</option><option' + (defaults.degree === '直博' ? ' selected' : '') + '>直博</option></select></div>' +
        '<div class="form-group"><label>优先级</label><select class="form-select" id="f-priority">' + priorities.map(function (p) { return '<option value="' + p.v + '"' + (defaults.priority === p.v ? ' selected' : '') + '>' + p.l + '</option>'; }).join('') + '</select></div>' +
      '</div>' +
      '<div class="form-row">' +
        '<div class="form-group"><label>夏令营时间</label><input class="form-input" id="f-camp" value="' + Utils.escapeHtml(defaults.summerCamp || '') + '"></div>' +
        '<div class="form-group"><label>预推免时间</label><input class="form-input" id="f-preadmit" value="' + Utils.escapeHtml(defaults.preAdmit || '') + '"></div>' +
      '</div>' +
      '<div class="form-group"><label>时间备注</label><input class="form-input" id="f-deadline" value="' + Utils.escapeHtml(defaults.deadlineNote || '') + '"></div>' +
      '<div class="form-group"><label>招生要求</label><textarea class="form-textarea" id="f-reqs">' + Utils.escapeHtml(defaults.requirements || '') + '</textarea></div>' +
      '<div class="form-group"><label>状态</label><select class="form-select" id="f-status">' + statuses.map(function (s) { return '<option value="' + s.v + '"' + (defaults.status === s.v ? ' selected' : '') + '>' + s.l + '</option>'; }).join('') + '</select></div>' +
      '<div class="form-group"><label>备注</label><textarea class="form-textarea" id="f-notes">' + Utils.escapeHtml(defaults.notes || '') + '</textarea></div>'
    , function () {
      var data = {
        name: document.getElementById('f-name').value.trim(),
        type: document.getElementById('f-type').value,
        affil: document.getElementById('f-affil').value.trim(),
        location: document.getElementById('f-location').value.trim(),
        major: document.getElementById('f-major').value.trim(),
        degree: document.getElementById('f-degree').value,
        priority: document.getElementById('f-priority').value,
        summerCamp: document.getElementById('f-camp').value.trim(),
        preAdmit: document.getElementById('f-preadmit').value.trim(),
        deadlineNote: document.getElementById('f-deadline').value.trim(),
        requirements: document.getElementById('f-reqs').value.trim(),
        status: document.getElementById('f-status').value,
        notes: document.getElementById('f-notes').value.trim(),
      };
      if (!data.name) { alert('请输入院校名称'); return false; }
      if (id) Store.updateSchool(id, data);
      else Store.addSchool(data);
      SchoolsPage._renderList();
      return true;
    });
  },

  cloneSchool: function (id) {
    var s = Store.getSchool(id);
    if (!s) return;
    var clone = {};
    var fields = ['name','type','affil','location','major','degree','summerCamp','preAdmit','deadlineNote','requirements','status','priority','notes'];
    fields.forEach(function (k) { clone[k] = s[k]; });
    clone.name = s.name + ' (复制)';
    Store.addSchool(clone);
    Modal.hide();
    this._renderList();
  },

  showBatchImport: function () {
    var content = document.getElementById('content');
    content.innerHTML = this._renderTabs('' +
      '<div class="card">' +
        '<h3 style="font-size:15px;margin-bottom:12px;">\u{1F4C1} 批量导入院校</h3>' +
        '<p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">' +
          '方式一：下载模板，在 Excel 或文本编辑器中填好后拖入下方区域即可批量导入。<br>' +
          '模板字段：name, type, location, major, degree, summerCamp, preAdmit, requirements, status, priority, notes' +
        '</p>' +
        '<button class="btn btn-outline btn-sm" onclick="Store.downloadTemplate()" style="margin-bottom:16px;">\u{1F4E5} 下载模板</button>' +
        '<div style="border:2px dashed var(--border);border-radius:10px;padding:40px;text-align:center;background:var(--bg);cursor:pointer;"' +
          ' ondragover="event.preventDefault();this.style.borderColor=\'var(--primary)\';this.style.background=\'var(--primary-light)\'"' +
          ' ondragleave="this.style.borderColor=\'var(--border)\';this.style.background=\'var(--bg)\'"' +
          ' ondrop="event.preventDefault();SchoolsPage._handleBatchFile(event.dataTransfer.files[0]);this.style.borderColor=\'var(--border)\';this.style.background=\'var(--bg)\'">' +
          '<div style="font-size:40px;margin-bottom:8px;">\u{1F4C2}</div>' +
          '<p style="font-size:13px;color:var(--text-secondary);">将 JSON 文件拖拽到此处</p>' +
          '<p style="font-size:12px;color:var(--text-light);margin-top:4px;">或 <a href="#" onclick="document.getElementById(\'batch-file-input\').click();return false;" style="color:var(--primary);">点击选择文件</a></p>' +
          '<input type="file" accept=".json" id="batch-file-input" style="display:none;" onchange="SchoolsPage._handleBatchFile(this.files[0])">' +
        '</div>' +
        '<div id="batch-status" style="margin-top:12px;font-size:13px;"></div>' +
      '</div>');
    Header.setActions('' +
      '<button class="btn btn-outline btn-sm" onclick="SchoolsPage.render()">\u{2190} 返回列表</button>');
  },

  _handleBatchFile: function (file) {
    if (!file) return;
    var status = document.getElementById('batch-status');
    status.innerHTML = '<span style="color:var(--text-secondary);">\u23F3 正在导入...</span>';
    var reader = new FileReader();
    reader.onload = function (e) {
      try {
        var data = JSON.parse(e.target.result);
        if (!Array.isArray(data)) { status.innerHTML = '<span style="color:var(--danger);">\u274C 文件格式错误：需要一个 JSON 数组</span>'; return; }
        var count = Store.importSchools(data);
        status.innerHTML = '<span style="color:var(--success);">\u2705 成功导入 ' + count + ' 所院校！</span>' +
          '<div style="margin-top:8px;"><button class="btn btn-primary btn-sm" onclick="SchoolsPage.render()">\u{2190} 返回查看列表</button></div>';
      } catch (err) {
        status.innerHTML = '<span style="color:var(--danger);">\u274C 导入失败：' + err.message + '</span>';
      }
    };
    reader.readAsText(file);
  },

  /* ===== 快捷添加（从数据库） ===== */
  showQuickAdd: function () {
    this._view = 'quickAdd';
    var types = ['all', '985', '211', '外语类', '双一流', '其他'];
    var majors = SchoolDatabase.getMajors();
    majors.unshift('全部专业');
    var filterType = 'all';
    var filterMajor = '全部专业';
    var searchQ = '';

    function render() {
      var list = SchoolDatabase.list;
      if (filterType !== 'all') list = list.filter(function (s) { return s.type === filterType; });
      if (filterMajor !== '全部专业') list = list.filter(function (s) { return s.majors.indexOf(filterMajor) !== -1; });
      if (searchQ) { var q = searchQ.toLowerCase(); list = list.filter(function (s) { return s.name.toLowerCase().indexOf(q) !== -1 || s.location.indexOf(q) !== -1; }); }
      var existingNames = {};
      Store.getSchools().forEach(function (s) { existingNames[s.name] = true; });
      var content = document.getElementById('content');
      content.innerHTML = SchoolsPage._renderTabs('' +
        '<p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">共 ' + SchoolDatabase.list.length + ' 所招收西班牙语硕士的院校，点「添加」一键加入你的情报库</p>' +
        '<div class="filters">' +
          '<div class="search-wrap"><span class="search-icon">\u{1F50D}</span><input class="form-input" placeholder="搜索院校名称或城市..." oninput="SchoolsPage._quickSearch(this.value)" id="quick-search-input"></div>' +
        '</div>' +
        '<div class="filters">' +
          types.map(function (t) { return '<div class="filter-btn' + (filterType === t ? ' active' : '') + '" onclick="SchoolsPage._quickFilterType(\'' + t + '\')">' + (t === 'all' ? '全部' : t) + '</div>'; }).join('') +
        '</div>' +
        '<div class="filters" style="margin-bottom:16px;">' +
          '<select class="form-select" style="width:auto;" onchange="SchoolsPage._quickFilterMajor(this.value)"><option>全部专业</option>' + majors.slice(1).map(function (m) { return '<option' + (filterMajor === m ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select>' +
          '<span style="font-size:12px;color:var(--text-light);margin-left:8px;">找到 ' + list.length + ' 所</span>' +
        '</div>' +
        '<div class="item-list">' +
          (list.length === 0 && searchQ
            ? '<div class="empty-state"><div class="empty-icon">\u{1F50D}</div><p>数据库中没有「' + Utils.escapeHtml(searchQ) + '」</p><button class="btn btn-primary btn-sm" onclick="SchoolsPage._quickAddCustom(\'' + Utils.escapeHtml(searchQ.replace(/'/g, "\\'")) + '\')">\u{2795} 手动添加</button></div>'
            : list.map(function (s) {
            var added = existingNames[s.name];
            return '' +
              '<div class="item-row" style="cursor:default;">' +
                '<div class="item-icon" style="background:var(--primary-light);color:var(--primary);">\u{1F3EB}</div>' +
                '<div class="item-body">' +
                  '<div class="item-title">' + s.name + '</div>' +
                  '<div class="item-meta">' + s.type + ' \u00B7 ' + s.location + ' \u00B7 ' + s.majors.join(' / ') + '</div>' +
                  '<div class="item-meta" style="color:var(--primary);margin-top:2px;">\u{1F4C5} 夏令营 ' + (s.summerCamp || '待确认') + (s.preAdmit ? ' \u00B7 预推免 ' + s.preAdmit : '') + '</div>' +
                '</div>' +
                '<div class="item-right">' +
                  (added
                    ? '<span class="badge badge-green">\u2714\uFE0F 已添加</span>'
                    : '<button class="btn btn-primary btn-sm" onclick="SchoolsPage._quickAdd(\'' + s.name.replace(/'/g, "\\'") + '\')">+ 添加</button>') +
                '</div>' +
              '</div>';
          }).join('')) +
        '</div>');
      Header.setActions('');
    }

    this._quickSearch = function (val) { searchQ = val; var input = document.getElementById('quick-search-input'); if (input) input.value = val; render(); };
    this._quickFilterType = function (t) { filterType = t; render(); };
    this._quickFilterMajor = function (m) { filterMajor = m; render(); };

    render();
  },

  _quickAddCustom: function (name) {
    Modal.hide();
    this.showForm();
    setTimeout(function () {
      var el = document.getElementById('f-name');
      if (el) { el.value = name; }
    }, 50);
  },

  _quickAdd: function (name) {
    var src = null;
    for (var i = 0; i < SchoolDatabase.list.length; i++) {
      if (SchoolDatabase.list[i].name === name) { src = SchoolDatabase.list[i]; break; }
    }
    if (!src) return;
    var existing = Store.getSchools().some(function (s) { return s.name === name; });
    if (existing) { alert('该院校已在你的列表中'); return; }
    Store.addSchool({
      name: src.name, type: src.type, affil: src.affil || '', location: src.location, major: src.majors[0],
      degree: src.degree || '硕士', summerCamp: src.summerCamp || '', preAdmit: src.preAdmit || '',
      deadlineNote: '', requirements: '', status: 'researching', priority: 'medium', notes: '', links: []
    });
    this.showQuickAdd();
  },

  /* ===== 专业方向浏览 ===== */
  showDirections: function () {
    this._view = 'directions';
    var content = document.getElementById('content');
    var existingNames = {};
    Store.getSchools().forEach(function (s) { existingNames[s.name] = true; });

    var html = '<p style="font-size:13px;color:var(--text-secondary);margin-bottom:16px;">按专业方向浏览目标院校，点击方向名称查看开设院校并一键添加</p>';

    MajorDatabase.categories.forEach(function (cat) {
      html += '<div class="card" style="margin-bottom:14px;">' +
        '<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">' +
          '<span style="font-size:18px;">' + cat.icon + '</span>' +
          '<div><span style="font-weight:700;font-size:14px;">' + cat.type + '</span>' +
          '<span style="font-size:12px;color:var(--text-secondary);margin-left:8px;">' + cat.desc + '</span></div>' +
        '</div>';

      cat.directions.forEach(function (d) {
        html += '<div style="padding:10px 12px;border:1px solid var(--border);border-radius:8px;margin-bottom:8px;transition:all 0.15s;" onmouseover="this.style.borderColor=\'var(--primary)\'" onmouseout="this.style.borderColor=\'var(--border)\'">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">' +
            '<div>' +
              '<span style="font-weight:600;font-size:13px;">' + d.name + '</span>' +
              (d.code ? '<span style="font-size:11px;color:var(--text-light);margin-left:6px;">' + d.code + '</span>' : '') +
              '<span class="badge ' + (cat.type === '学硕' ? 'badge-orange' : cat.type === '专硕' ? 'badge-blue' : 'badge-gray') + '" style="margin-left:8px;font-size:10px;">' + cat.type + '</span>' +
            '</div>' +
            '<div>' +
              '<button class="btn btn-primary btn-sm" style="font-size:11px;padding:3px 10px;" onclick="SchoolsPage._addDirectionSchools(\'' + d.name + '\')">+ 添加所有院校</button>' +
            '</div>' +
          '</div>' +
          (d.note ? '<p style="font-size:12px;color:var(--text-secondary);margin-bottom:6px;">' + d.note + '</p>' : '') +
          '<div style="display:flex;flex-wrap:wrap;gap:4px;">' +
            d.schools.map(function (s) {
              var added = existingNames[s];
              return '<span style="padding:2px 8px;border-radius:4px;font-size:11px;background:' + (added ? 'var(--success-bg)' : 'var(--bg)') + ';color:' + (added ? 'var(--success)' : 'var(--text-secondary)') + ';cursor:pointer;" onclick="SchoolsPage._searchSchool(\'' + s + '\')">' + s + (added ? ' \u2714\uFE0F' : '') + '</span>';
            }).join('') +
          '</div>' +
        '</div>';
      });

      html += '</div>';
    });

    content.innerHTML = this._renderTabs(html);
    Header.setActions('');
  },

  _addDirectionSchools: function (dirName) {
    var schools = MajorDatabase.getSchoolsByDirection(dirName);
    var added = 0;
    var existing = Store.getSchools().map(function (s) { return s.name; });
    schools.forEach(function (name) {
      if (existing.indexOf(name) === -1) {
        var src = null;
        for (var i = 0; i < SchoolDatabase.list.length; i++) {
          if (SchoolDatabase.list[i].name === name) { src = SchoolDatabase.list[i]; break; }
        }
        if (src) {
          Store.addSchool({
            name: src.name, type: src.type, affil: src.affil || '', location: src.location, major: src.majors[0],
            degree: src.degree || '硕士', summerCamp: src.summerCamp || '', preAdmit: src.preAdmit || '',
            deadlineNote: '', requirements: '', status: 'researching', priority: 'medium', notes: '', links: []
          });
          added++;
        }
      }
    });
    if (added > 0) {
      alert('\u2705 成功添加 ' + added + ' 所开设「' + dirName + '」的院校到你的列表！');
      this.showDirections();
    } else {
      alert('\u2139\uFE0F 这些院校已在你的列表中');
    }
  },

  _searchSchool: function (name) {
    this._view = 'quickAdd';
    this.showQuickAdd();
    var input = document.getElementById('quick-search-input');
    if (input) { input.value = name; this._quickSearch(name); }
  },

  _delete: function (id) {
    Modal.confirm('确认删除', '确定要删除这条院校记录吗？', function () {
      Store.deleteSchool(id);
      Modal.hide();
      SchoolsPage._renderList();
    });
  }
};
