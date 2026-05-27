const Store = {
  _data: null,
  _listeners: [],

  _defaults() {
    return { schools: [], tasks: [], materials: [] };
  },

  init() {
    const raw = localStorage.getItem('baoyan_data');
    if (raw) {
      try { this._data = JSON.parse(raw); } catch (e) { this._data = this._defaults(); }
    } else {
      this._data = this._defaults();
    }
    this._seedSampleData();
    this._persist();
  },

  _seedSampleData() {
    if (this._data.schools.length > 0) return;
    this._data.schools = [
      { id: Utils.uid(), name: '北京外国语大学', type: '211', location: '北京', major: '西班牙语语言文学', degree: '硕士', summerCamp: '6月-7月', preAdmit: '9月', deadlineNote: '需提前邮寄纸质材料', requirements: '专业排名前10%，DELE B2以上', status: 'researching', priority: 'high', notes: '外语类顶尖院校，竞争激烈', links: ['https://gs.bfsu.edu.cn/'], createdAt: Utils.today(), updatedAt: Utils.today() },
      { id: Utils.uid(), name: '上海外国语大学', type: '211', location: '上海', major: '西班牙语', degree: '硕士', summerCamp: '7月', preAdmit: '9月', deadlineNote: '', requirements: '专业排名前15%', status: 'known', priority: 'high', notes: '', links: [], createdAt: Utils.today(), updatedAt: Utils.today() },
      { id: Utils.uid(), name: '南京大学', type: '985', location: '南京', major: '西班牙语', degree: '硕士', summerCamp: '6月', preAdmit: '-', deadlineNote: '985院校对双非有限制', requirements: '专业排名第一，有科研成果优先', status: 'deadline-approaching', priority: 'high', notes: '需要提前确认是否接收双非', links: [], createdAt: Utils.today(), updatedAt: Utils.today() },
      { id: Utils.uid(), name: '北京大学', type: '985', location: '北京', major: '西班牙语语言文学', degree: '硕士', summerCamp: '6月下旬', preAdmit: '9月', deadlineNote: '', requirements: '专业排名前5%', status: 'researching', priority: 'medium', notes: '可以冲刺', links: [], createdAt: Utils.today(), updatedAt: Utils.today() },
      { id: Utils.uid(), name: '广东外语外贸大学', type: '外语类', location: '广州', major: '西班牙语', degree: '硕士', summerCamp: '7月', preAdmit: '9月', deadlineNote: '', requirements: '专业排名前20%', status: 'researching', priority: 'medium', notes: '保底选择', links: [], createdAt: Utils.today(), updatedAt: Utils.today() },
    ];
    this._data.tasks = [
      { id: Utils.uid(), title: '保持专业第一 GPA', description: '', dueDate: '2027-06-30', priority: 'high', status: 'ongoing', category: 'study', createdAt: Utils.today(), updatedAt: Utils.today() },
      { id: Utils.uid(), title: '通过 DELE B2 考试', description: '西班牙语等级考试', dueDate: '2026-08-31', priority: 'high', status: 'completed', category: 'exam', createdAt: Utils.today(), updatedAt: Utils.today() },
      { id: Utils.uid(), title: '完成夏令营材料准备', description: 'PS、CV、推荐信等', dueDate: '2027-04-30', priority: 'high', status: 'urgent', category: 'material', createdAt: Utils.today(), updatedAt: Utils.today() },
      { id: Utils.uid(), title: '参加各校夏令营', description: '', dueDate: '2027-07-31', priority: 'high', status: 'pending', category: 'application', createdAt: Utils.today(), updatedAt: Utils.today() },
      { id: Utils.uid(), title: '了解目标院校导师信息', description: '浏览各校外院导师研究方向', dueDate: '2026-12-31', priority: 'medium', status: 'pending', category: 'study', createdAt: Utils.today(), updatedAt: Utils.today() },
    ];
    this._data.materials = [
      { id: Utils.uid(), title: '个人陈述 (PS)', type: 'ps', currentVersion: 1, status: 'draft', versions: [{ version: 1, content: '', updatedAt: Utils.today(), note: '初稿' }], createdAt: Utils.today(), updatedAt: Utils.today() },
      { id: Utils.uid(), title: '简历 (CV)', type: 'cv', currentVersion: 1, status: 'draft', versions: [{ version: 1, content: '', updatedAt: Utils.today(), note: '初稿' }], createdAt: Utils.today(), updatedAt: Utils.today() },
    ];
  },

  get data() { return this._data; },

  getSchools() { return this._data.schools; },
  getSchool(id) { return this._data.schools.find(s => s.id === id); },
  addSchool(school) { school.id = Utils.uid(); school.createdAt = Utils.today(); school.updatedAt = Utils.today(); this._data.schools.push(school); this._persist(); return school; },
  updateSchool(id, updates) { const s = this.getSchool(id); if (s) { Object.assign(s, updates); s.updatedAt = Utils.today(); this._persist(); } return s; },
  deleteSchool(id) { this._data.schools = this._data.schools.filter(s => s.id !== id); this._persist(); },

  getTasks() { return this._data.tasks; },
  getTask(id) { return this._data.tasks.find(t => t.id === id); },
  addTask(task) { task.id = Utils.uid(); task.createdAt = Utils.today(); task.updatedAt = Utils.today(); this._data.tasks.push(task); this._persist(); return task; },
  updateTask(id, updates) { const t = this.getTask(id); if (t) { Object.assign(t, updates); t.updatedAt = Utils.today(); this._persist(); } return t; },
  deleteTask(id) { this._data.tasks = this._data.tasks.filter(t => t.id !== id); this._persist(); },
  toggleTask(id) { const t = this.getTask(id); if (t) { t.status = t.status === 'completed' ? 'pending' : 'completed'; t.updatedAt = Utils.today(); this._persist(); } return t; },

  getMaterials() { return this._data.materials; },
  getMaterial(id) { return this._data.materials.find(m => m.id === id); },
  addMaterial(material) { material.id = Utils.uid(); material.currentVersion = 1; material.status = 'draft'; material.versions = [{ version: 1, content: material.content || '', updatedAt: Utils.today(), note: '初稿' }]; material.createdAt = Utils.today(); material.updatedAt = Utils.today(); delete material.content; this._data.materials.push(material); this._persist(); return material; },
  updateMaterial(id, content, note) { const m = this.getMaterial(id); if (m) { m.currentVersion += 1; m.versions.push({ version: m.currentVersion, content, updatedAt: Utils.today(), note: note || '版本 ' + m.currentVersion }); m.updatedAt = Utils.today(); this._persist(); } return m; },
  setMaterialStatus(id, status) { const m = this.getMaterial(id); if (m) { m.status = status; m.updatedAt = Utils.today(); this._persist(); } return m; },
  deleteMaterial(id) { this._data.materials = this._data.materials.filter(m => m.id !== id); this._persist(); },

  exportJSON() {
    const blob = new Blob([JSON.stringify(this._data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'baoyan-data-' + Utils.today() + '.json'; a.click();
    URL.revokeObjectURL(url);
  },

  importJSON(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (!data.schools || !data.tasks || !data.materials) throw new Error('数据格式不正确');
          this._data = data;
          this._persist();
          resolve(true);
        } catch (err) { reject(err); }
      };
      reader.onerror = () => reject(new Error('读取文件失败'));
      reader.readAsText(file);
    });
  },

  importSchools(schools) {
    schools.forEach(function (s) { s.id = Utils.uid(); s.createdAt = Utils.today(); s.updatedAt = Utils.today(); if (!s.affil) s.affil = ''; });
    this._data.schools = this._data.schools.concat(schools);
    this._persist();
    return schools.length;
  },

  clearAll() {
    this._data = this._defaults();
    this._persist();
  },

  downloadTemplate() {
    var example = { name: '示例大学', type: '211', affil: '教育部直属', location: '北京', major: '西班牙语', degree: '硕士', summerCamp: '6月-7月', preAdmit: '9月', deadlineNote: '', requirements: '专业排名前10%', status: 'researching', priority: 'high', notes: '' };
    var blob = new Blob([JSON.stringify([example], null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a'); a.href = url; a.download = 'baoyan-schools-template.json'; a.click();
    URL.revokeObjectURL(url);
  },

  /* --- 密码锁 --- */
  getPassword() { return localStorage.getItem('baoyan_password') || '123456'; },
  setPassword(pwd) { localStorage.setItem('baoyan_password', pwd); },
  checkPassword(pwd) { return pwd === this.getPassword(); },
  isAuthenticated() { return sessionStorage.getItem('baoyan_auth') === '1'; },
  login(pwd) { if (this.checkPassword(pwd)) { sessionStorage.setItem('baoyan_auth', '1'); return true; } return false; },
  logout() { sessionStorage.removeItem('baoyan_auth'); },

  onChange(fn) { this._listeners.push(fn); },

  _persist() {
    localStorage.setItem('baoyan_data', JSON.stringify(this._data));
    this._listeners.forEach(fn => fn(this._data));
  }
};