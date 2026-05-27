var MaterialsPage = {
  render: function () {
    var materials = Store.getMaterials();
    var content = document.getElementById('content');
    content.innerHTML = '' +
      '<div class="page-enter">' +
        '<div class="item-list">' +
          (materials.length > 0
            ? materials.map(function (m) { return Card.materialCard(m); }).join('')
            : '<div class="empty-state"><div class="empty-icon">\u{1F4C4}</div><p>还没有材料，点击右上角「+ 新建材料」开始吧</p></div>') +
        '</div>' +
        '<div style="margin-top:12px;">' +
          '<button class="btn btn-primary" onclick="MaterialsPage.showForm()">+ 新建材料</button>' +
        '</div>' +
      '</div>';
    Header.setActions('');
  },

  showForm: function () {
    var types = [{ v: 'ps', l: '个人陈述 (PS)' }, { v: 'cv', l: '简历 (CV)' }, { v: 'recommendation', l: '推荐信' }, { v: 'transcript', l: '成绩单' }, { v: 'certificate', l: '荣誉证书' }, { v: 'other', l: '其他' }];
    Modal.showForm('新建材料', '' +
      '<div class="form-group"><label>材料名称 *</label><input class="form-input" id="m-title"></div>' +
      '<div class="form-group"><label>类型</label><select class="form-select" id="m-type">' + types.map(function (t) { return '<option value="' + t.v + '">' + t.l + '</option>'; }).join('') + '</select></div>' +
      '<div class="form-group"><label>初始内容</label><textarea class="form-textarea" id="m-content" placeholder="可以留空，稍后编辑..."></textarea></div>'
    , function () {
      var title = document.getElementById('m-title').value.trim();
      if (!title) { alert('请输入材料名称'); return false; }
      Store.addMaterial({ title: title, type: document.getElementById('m-type').value, content: document.getElementById('m-content').value });
      MaterialsPage.render();
      return true;
    });
  },

  openEditor: function (id) {
    var m = Store.getMaterial(id);
    if (!m) return;
    var cur = m.versions[m.versions.length - 1];
    var statuses = [{ v: 'draft', l: '草稿' }, { v: 'reviewing', l: '审核中' }, { v: 'final', l: '定稿' }];
    var statusBadge = m.status === 'draft' ? 'badge-orange' : m.status === 'reviewing' ? 'badge-blue' : 'badge-green';
    var statusLabel = m.status === 'draft' ? '草稿' : m.status === 'reviewing' ? '审核中' : '定稿';
    var overlay = document.getElementById('modal-overlay');
    overlay.innerHTML = '' +
      '<div class="modal-box" style="max-width:700px;">' +
        '<h3>' + Utils.escapeHtml(m.title) + ' <span class="badge ' + statusBadge + '">' + statusLabel + '</span></h3>' +
        '<div style="font-size:12px;color:var(--text-secondary);margin-bottom:12px;">版本 ' + m.currentVersion + ' · 最后编辑 ' + Utils.formatDate(m.updatedAt) + '</div>' +
        '<textarea class="form-textarea" id="editor-content" style="min-height:280px;font-size:14px;line-height:1.7;">' + Utils.escapeHtml(cur ? cur.content : '') + '</textarea>' +
        '<div class="form-group" style="margin-top:12px;">' +
          '<label>版本备注（可选）</label>' +
          '<input class="form-input" id="editor-note" placeholder="例如：修改研究方向段落">' +
        '</div>' +
        '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">' +
          '<button class="btn btn-primary" onclick="MaterialsPage._saveVersion(\'' + id + '\')">\u{1F4BE} 保存新版本</button>' +
          '<select class="form-select" id="editor-status" style="width:auto;" onchange="MaterialsPage._changeStatus(\'' + id + '\')">' +
            statuses.map(function (s) { return '<option value="' + s.v + '"' + (m.status === s.v ? ' selected' : '') + '>' + s.l + '</option>'; }).join('') +
          '</select>' +
          '<button class="btn btn-outline" onclick="MaterialsPage._showHistory(\'' + id + '\')">\u{1F4CB} 版本历史</button>' +
        '</div>' +
        (m.versions.length > 1 ? '<div style="margin-top:12px;padding:8px;background:#f5f5f5;border-radius:6px;font-size:12px;color:var(--text-secondary);">\u{1F4A1} 每次保存都会创建新版本，可随时查看历史版本</div>' : '') +
        '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px;">' +
          '<button class="btn btn-outline" onclick="Modal.hide(); MaterialsPage.render();">关闭</button>' +
        '</div>' +
      '</div>';
    overlay.classList.remove('hidden');
  },

  _saveVersion: function (id) {
    var content = document.getElementById('editor-content').value;
    var note = document.getElementById('editor-note').value.trim();
    if (!note) note = '版本 ' + (Store.getMaterial(id).currentVersion + 1);
    Store.updateMaterial(id, content, note);
    this.openEditor(id);
  },

  _changeStatus: function (id) {
    var status = document.getElementById('editor-status').value;
    Store.setMaterialStatus(id, status);
  },

  _showHistory: function (id) {
    var m = Store.getMaterial(id);
    if (!m) return;
    var versions = [].concat(m.versions).reverse();
    Modal.show('版本历史 - ' + m.title, versions.map(function (v) {
      return '' +
        '<div class="version-item">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<span style="font-weight:600;">版本 ' + v.version + '</span>' +
            '<span style="color:var(--text-light);font-size:12px;">' + Utils.formatDate(v.updatedAt) + '</span>' +
          '</div>' +
          '<div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">' + (v.note || '') + '</div>' +
        '</div>';
    }).join(''), null);
  }
};