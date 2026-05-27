var SchoolDatabase = {
  list: [
    /* ===== 985院校（双非冲刺） ===== */
    { name: '北京大学', type: '985', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士学硕', appMethod: '9月推免', summerCamp: '-', preAdmit: '9月下旬', dualNonFriendly: 'red', requirement: '外校推免排名前30%', notes: '外院推免，无夏令营，需邮寄纸质材料' },
    { name: '南京大学', type: '985', location: '南京', majors: ['西班牙语语言文学'], degree: '硕士学硕', appMethod: '预推免', summerCamp: '-', preAdmit: '8月预报名', dualNonFriendly: 'red', requirement: '专业排名前列', notes: '江苏省唯一西班牙语硕士点，外院无夏令营，有预推免' },
    { name: '南开大学', type: '985', location: '天津', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '专业排名前10%', notes: '外院有夏令营，双非有先例但需排名第一' },
    { name: '中山大学', type: '985', location: '广州', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '7月', preAdmit: '9月', dualNonFriendly: 'red', requirement: '专业排名前10%', notes: '外院有西语方向' },
    { name: '四川大学', type: '985', location: '成都', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'red', requirement: '专业排名前15%', notes: '985院校，竞争激烈' },
    { name: '吉林大学', type: '985', location: '长春', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '专业排名前列', notes: '外院推免预报名' },
    { name: '复旦大学', type: '985', location: '上海', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'red', requirement: '专业排名前列', notes: '外文学院' },
    { name: '浙江大学', type: '985', location: '杭州', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'red', requirement: '专业排名前10%', notes: '外语学院' },
    { name: '厦门大学', type: '985', location: '厦门', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '7月', preAdmit: '9月', dualNonFriendly: 'red', requirement: '专业排名前15%', notes: '外文学院' },
    { name: '山东大学', type: '985', location: '济南', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'red', requirement: '专业排名前列', notes: '外国语学院' },
    { name: '武汉大学', type: '985', location: '武汉', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6月', preAdmit: '9月', dualNonFriendly: 'red', requirement: '专业排名前10%', notes: '外院' },

    /* ===== 211院校 ===== */
    { name: '北京外国语大学', type: '211', location: '北京', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '学硕3年/专硕2年', appMethod: '预推免', summerCamp: '-', preAdmit: '9月10日截止', dualNonFriendly: 'yellow', requirement: '专业排名前30%', notes: '西葡语学院，仅限西语本科申请，双非有机会' },
    { name: '上海外国语大学', type: '211', location: '上海', majors: ['西班牙语语言文学'], degree: '硕士学硕', appMethod: '夏令营', summerCamp: '6月底(6-8人)', preAdmit: '9月预报名', dualNonFriendly: 'yellow', requirement: 'GPA前15%', notes: '西方语系，夏令营为主要选拔方式，竞争激烈' },
    { name: '对外经济贸易大学', type: '211', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '专业排名前列', notes: '外语学院，西语专业' },
    { name: '上海大学', type: '211', location: '上海', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '达到推免资格即可', notes: '外国语学院' },
    { name: '苏州大学', type: '211', location: '苏州', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '达到推免资格即可', notes: '外国语学院' },
    { name: '南京师范大学', type: '211', location: '南京', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '达到推免资格即可', notes: '外国语学院，211师范' },
    { name: '华中师范大学', type: '211', location: '武汉', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '达到推免资格即可', notes: '211师范' },
    { name: '湖南师范大学', type: '211', location: '长沙', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '达到推免资格即可', notes: '211师范' },
    { name: '陕西师范大学', type: '211', location: '西安', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '达到推免资格即可', notes: '211师范' },

    /* ===== 外语类院校（双非友好） ===== */
    { name: '广东外语外贸大学', type: '外语类', location: '广州', majors: ['西班牙语语言文学', '西班牙语口译'], degree: '学硕3年/专硕2年', appMethod: '夏令营/预推免', summerCamp: '6月中', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '西语学院：文学/语言学/国情/翻译4个方向；高翻学院：西语口译' },
    { name: '西安外国语大学', type: '外语类', location: '西安', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '学硕3年/专硕3年', appMethod: '预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '所有外语专业接收推免，双非友好' },
    { name: '大连外国语大学', type: '外语类', location: '大连', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '硕士', appMethod: '预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'green', requirement: '专业必修课平均75分以上', notes: '所有学科接收推免，双非友好' },
    { name: '四川外国语大学', type: '外语类', location: '重庆', majors: ['西班牙语语言文学', '西班牙语笔译'], degree: '学硕/专硕', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '西方语言文化学院接收推免，双非友好' },
    { name: '天津外国语大学', type: '外语类', location: '天津', majors: ['西班牙语语言文学', '西班牙语口译'], degree: '硕士', appMethod: '预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '双非友好，建议保底' },
    { name: '北京第二外国语学院', type: '外语类', location: '北京', majors: ['西班牙语语言文学', '西班牙语口译'], degree: '硕士', appMethod: '预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '双非友好，北京位置的保底选择' },

    /* ===== 其他 ===== */
    { name: '北京语言大学', type: '其他', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士学硕', appMethod: '夏令营/预推免', summerCamp: '7-8月', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '西班牙语文学/西班牙语国家文化研究2方向，双非友好' },
    { name: '首都师范大学', type: '双一流', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '双非友好' },
    { name: '哈尔滨师范大学', type: '其他', location: '哈尔滨', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '师范类，双非友好' },
  ],

  getFriendliness: function (school) {
    var map = { red: '冲刺(双非极难)', yellow: '有机会(需排名靠前)', green: '友好(双非可冲)' };
    return map[school.dualNonFriendly] || '未知';
  },

  getMajors: function () {
    var set = {};
    this.list.forEach(function (s) { s.majors.forEach(function (m) { set[m] = true; }); });
    return Object.keys(set);
  },

  getByMajor: function (major) {
    if (!major || major === 'all') return this.list;
    return this.list.filter(function (s) { return s.majors.indexOf(major) !== -1; });
  },

  getByType: function (type) {
    if (!type || type === 'all') return this.list;
    return this.list.filter(function (s) { return s.type === type; });
  },

  getByFriendliness: function (level) {
    if (!level || level === 'all') return this.list;
    return this.list.filter(function (s) { return s.dualNonFriendly === level; });
  },

  search: function (q) {
    if (!q) return this.list;
    q = q.toLowerCase();
    return this.list.filter(function (s) {
      return s.name.toLowerCase().indexOf(q) !== -1
        || s.location.indexOf(q) !== -1
        || s.majors.join(',').indexOf(q) !== -1;
    });
  }
};
