var SchoolDatabase = {
  list: [
    { name: '北京大学', type: '985', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6月', preAdmit: '9月' },
    { name: '南京大学', type: '985', location: '南京', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6月', preAdmit: '9月' },
    { name: '复旦大学', type: '985', location: '上海', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '浙江大学', type: '985', location: '杭州', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '南开大学', type: '985', location: '天津', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '武汉大学', type: '985', location: '武汉', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6月', preAdmit: '9月' },
    { name: '中山大学', type: '985', location: '广州', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '7月', preAdmit: '9月' },
    { name: '四川大学', type: '985', location: '成都', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '厦门大学', type: '985', location: '厦门', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '7月', preAdmit: '9月' },
    { name: '吉林大学', type: '985', location: '长春', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '山东大学', type: '985', location: '济南', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '华中科技大学', type: '985', location: '武汉', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '北京外国语大学', type: '211', location: '北京', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '上海外国语大学', type: '211', location: '上海', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '硕士', summerCamp: '7月', preAdmit: '9月' },
    { name: '对外经济贸易大学', type: '211', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '上海大学', type: '211', location: '上海', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '7月', preAdmit: '9月' },
    { name: '苏州大学', type: '211', location: '苏州', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '南京师范大学', type: '211', location: '南京', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '陕西师范大学', type: '211', location: '西安', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '华中师范大学', type: '211', location: '武汉', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '湖南师范大学', type: '211', location: '长沙', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '首都师范大学', type: '双一流', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '广东外语外贸大学', type: '外语类', location: '广州', majors: ['西班牙语语言文学', '西班牙语口译'], degree: '硕士', summerCamp: '7月', preAdmit: '9月' },
    { name: '西安外国语大学', type: '外语类', location: '西安', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '大连外国语大学', type: '外语类', location: '大连', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '天津外国语大学', type: '外语类', location: '天津', majors: ['西班牙语语言文学', '西班牙语口译'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '四川外国语大学', type: '外语类', location: '重庆', majors: ['西班牙语语言文学', '西班牙语口译'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '北京第二外国语学院', type: '外语类', location: '北京', majors: ['西班牙语语言文学', '西班牙语口译'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '北京语言大学', type: '其他', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
    { name: '哈尔滨师范大学', type: '其他', location: '哈尔滨', majors: ['西班牙语语言文学'], degree: '硕士', summerCamp: '6-7月', preAdmit: '9月' },
  ],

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

  search: function (q) {
    if (!q) return this.list;
    q = q.toLowerCase();
    return this.list.filter(function (s) { return s.name.toLowerCase().indexOf(q) !== -1 || s.location.indexOf(q) !== -1; });
  }
};