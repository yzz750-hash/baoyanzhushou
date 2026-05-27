var SettingsPage = {
  render: function () {
    var content = document.getElementById('content');
    content.innerHTML = '' +
      '<div class="page-enter">' +
        '<div class="card" style="margin-bottom:16px;">' +
          '<h3 style="font-size:15px;margin-bottom:8px;">\u{1F4E4} 数据导出</h3>' +
          '<p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">将所有院校、任务和材料数据导出为 JSON 文件，可迁移到其他设备。</p>' +
          '<button class="btn btn-primary" onclick="Store.exportJSON()">\u{1F4E5} 导出数据</button>' +
        '</div>' +
        '<div class="card" style="margin-bottom:16px;">' +
          '<h3 style="font-size:15px;margin-bottom:8px;">\u{1F4E5} 数据导入</h3>' +
          '<p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">从 JSON 文件导入数据。<strong style="color:var(--danger);">注意：导入将覆盖当前所有数据。</strong></p>' +
          '<input type="file" accept=".json" id="import-file" style="display:none;" onchange="SettingsPage._import(event)">' +
          '<button class="btn btn-outline" onclick="document.getElementById(\'import-file\').click()">\u{1F4C2} 选择文件导入</button>' +
          '<div id="import-status" style="margin-top:8px;font-size:13px;"></div>' +
        '</div>' +
        '<div class="card" style="margin-bottom:16px;">' +
          '<h3 style="font-size:15px;margin-bottom:8px;">🔑 修改密码</h3>' +
          '<p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">修改登录密码，默认密码为 <code>123456</code>。</p>' +
          '<div class="form-row" style="margin-bottom:12px;">' +
            '<div class="form-group" style="margin:0;flex:1;">' +
              '<label>新密码</label>' +
              '<input type="password" id="new-password" class="form-input" placeholder="输入新密码">' +
            '</div>' +
            '<div class="form-group" style="margin:0;flex:1;">' +
              '<label>确认密码</label>' +
              '<input type="password" id="confirm-password" class="form-input" placeholder="再次输入新密码">' +
            '</div>' +
          '</div>' +
          '<button class="btn btn-primary" onclick="SettingsPage._changePwd()">💾 保存密码</button>' +
          '<span id="pwd-status" style="margin-left:12px;font-size:13px;"></span>' +
        '</div>' +
        '<div class="card" style="border-color:var(--danger-bg);">' +
          '<h3 style="font-size:15px;margin-bottom:8px;color:var(--danger);">\u26A0\uFE0F 危险操作</h3>' +
          '<p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">清除所有数据，此操作不可撤销。</p>' +
          '<button class="btn btn-danger" onclick="SettingsPage._clearAll()">\u{1F5D1}\u{FE0F} 清空所有数据</button>' +
        '</div>' +
        '<div style="margin-top:24px;text-align:center;font-size:12px;color:var(--text-light);">' +
          '<p>保研助手 v1.0 · 数据存储在浏览器本地</p>' +
        '</div>' +
      '</div>';
    Header.setActions('');
  },

  _import: function (event) {
    var file = event.target.files[0];
    if (!file) return;
    var status = document.getElementById('import-status');
    status.textContent = '⏳ 正在导入...';
    Store.importJSON(file).then(function () {
      status.innerHTML = '<span style="color:var(--success);">✅ 导入成功！切换到其他页面即可查看新数据。</span>';
    }).catch(function (err) {
      status.innerHTML = '<span style="color:var(--danger);">❌ 导入失败：' + err.message + '</span>';
    });
  },

  _changePwd: function () {
    var pwd = document.getElementById('new-password').value;
    var confirm = document.getElementById('confirm-password').value;
    var status = document.getElementById('pwd-status');
    if (!pwd) { status.innerHTML = '<span style="color:var(--danger);">⚠️ 请输入新密码</span>'; return; }
    if (pwd.length < 4) { status.innerHTML = '<span style="color:var(--danger);">⚠️ 密码至少4位</span>'; return; }
    if (pwd !== confirm) { status.innerHTML = '<span style="color:var(--danger);">⚠️ 两次密码不一致</span>'; return; }
    Store.setPassword(pwd);
    status.innerHTML = '<span style="color:var(--success);">✅ 密码已更新</span>';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-password').value = '';
    setTimeout(function () { status.textContent = ''; }, 3000);
  },

  _clearAll: function () {
    Modal.confirm('确认清空', '确定要清除所有数据吗？此操作不可撤销！建议先导出备份。', function () {
      Store.clearAll();
      Modal.hide();
      SettingsPage.render();
      document.getElementById('import-status').innerHTML = '<span style="color:var(--success);">✅ 已清空所有数据</span>';
    });
  }
};