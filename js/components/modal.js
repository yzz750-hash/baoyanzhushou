const Modal = {
  show(title, bodyHtml, onConfirm) {
    const overlay = document.getElementById('modal-overlay');
    overlay.innerHTML = '' +
      '<div class="modal-box">' +
        '<h3>' + title + '</h3>' +
        '<div class="modal-body">' + bodyHtml + '</div>' +
        '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:20px;">' +
          '<button class="btn btn-outline btn-cancel">取消</button>' +
          (onConfirm ? '<button class="btn btn-primary btn-confirm">确认</button>' : '') +
        '</div>' +
      '</div>';
    overlay.classList.remove('hidden');
    overlay.querySelector('.btn-cancel').onclick = function () { Modal.hide(); };
    if (onConfirm) overlay.querySelector('.btn-confirm').onclick = function () { onConfirm(); Modal.hide(); };
    overlay.addEventListener('click', function (e) { if (e.target === overlay) Modal.hide(); });
  },

  showForm(title, formHtml, onSubmit) {
    const overlay = document.getElementById('modal-overlay');
    overlay.innerHTML = '' +
      '<div class="modal-box">' +
        '<h3>' + title + '</h3>' +
        '<form id="modal-form" onsubmit="return false">' +
          formHtml +
          '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:20px;">' +
            '<button type="button" class="btn btn-outline btn-cancel">取消</button>' +
            '<button type="submit" class="btn btn-primary">保存</button>' +
          '</div>' +
        '</form>' +
      '</div>';
    overlay.classList.remove('hidden');
    overlay.querySelector('.btn-cancel').onclick = function () { Modal.hide(); };
    overlay.querySelector('#modal-form').onsubmit = function (e) { e.preventDefault(); var data = onSubmit(); if (data) Modal.hide(); };
    overlay.addEventListener('click', function (e) { if (e.target === overlay) Modal.hide(); });
  },

  confirm(title, message, onConfirm) {
    this.show(title, '<p style="font-size:14px;color:var(--text-secondary);">' + message + '</p>', onConfirm);
  },

  hide() {
    document.getElementById('modal-overlay').classList.add('hidden');
  }
};