var SchoolDatabase = {
  list: [
    /* ===== 985院校（双非冲刺） ===== */
    { name: '北京大学', type: '985', affil: '教育部直属', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士学硕', appMethod: '9月推免', summerCamp: '-', preAdmit: '9月下旬', dualNonFriendly: 'red', requirement: '外校推免排名前30%', notes: '外院推免，无夏令营，需邮寄纸质材料' },
    { name: '南京大学', type: '985', affil: '教育部直属', location: '南京', majors: ['西班牙语语言文学'], degree: '硕士学硕', appMethod: '预推免', summerCamp: '-', preAdmit: '8月预报名', dualNonFriendly: 'red', requirement: '专业排名前列', notes: '江苏省唯一西班牙语硕士点，外院无夏令营，有预推免' },
    { name: '南开大学', type: '985', affil: '教育部直属', location: '天津', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '专业排名前10%', notes: '外院有夏令营，双非有先例但需排名第一' },
    { name: '吉林大学', type: '985', affil: '教育部直属', location: '长春', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '专业排名前列', notes: '外院推免预报名' },
    { name: '复旦大学', type: '985', affil: '教育部直属', location: '上海', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'red', requirement: '专业排名前列', notes: '外文学院' },
    { name: '浙江大学', type: '985', affil: '教育部直属', location: '杭州', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'red', requirement: '专业排名前10%', notes: '外语学院' },
    { name: '山东大学', type: '985', affil: '教育部直属', location: '济南', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'red', requirement: '专业排名前列', notes: '外国语学院' },
    { name: '四川大学', type: '985', affil: '教育部直属', location: '成都', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'red', requirement: '达到推免资格', notes: '外国语学院，留学生招生目录有西语硕士，需进一步确认国内统考是否开放' },
    { name: '中国人民大学', type: '985', affil: '教育部直属', location: '北京', majors: ['区域国别学'], degree: '硕士', appMethod: '统考', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'red', requirement: '-', notes: '国际关系学院，区域国别学（统考，无推免）' },
    { name: '同济大学', type: '985', affil: '教育部直属', location: '上海', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'red', requirement: '-', notes: '区域国别学硕士点' },
    { name: '厦门大学', type: '985', affil: '教育部直属', location: '厦门', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'red', requirement: '-', notes: '区域国别学硕士点' },
    { name: '中国农业大学', type: '985', affil: '教育部直属', location: '北京', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'red', requirement: '-', notes: '区域国别学硕士点' },
    { name: '兰州大学', type: '985', affil: '教育部直属', location: '兰州', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'red', requirement: '-', notes: '区域国别学硕士点' },
    { name: '中央民族大学', type: '985', affil: '国家民委直属', location: '北京', majors: ['区域国别学'], degree: '硕士', appMethod: '统考', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'yellow', requirement: '-', notes: '区域国别学，2026统考15人，外语可考西语' },

    /* ===== 211院校 ===== */
    { name: '北京外国语大学', type: '211', affil: '教育部直属', location: '北京', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '学硕3年/专硕2年', appMethod: '预推免', summerCamp: '-', preAdmit: '9月10日截止', dualNonFriendly: 'yellow', requirement: '专业排名前30%', notes: '西葡语学院，仅限西语本科申请，双非有机会' },
    { name: '上海外国语大学', type: '211', affil: '教育部直属', location: '上海', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '硕士学硕', appMethod: '夏令营', summerCamp: '6月底(6-8人)', preAdmit: '9月预报名', dualNonFriendly: 'yellow', requirement: 'GPA前15%', notes: '西方语系，夏令营为主要选拔方式，竞争激烈' },
    { name: '对外经济贸易大学', type: '211', affil: '教育部直属', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '专业排名前列', notes: '外语学院，西语专业' },
    { name: '南京师范大学', type: '211', affil: '江苏省属', location: '南京', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '夏令营/预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'yellow', requirement: '达到推免资格即可', notes: '外国语学院，211师范' },
    { name: '辽宁大学', type: '211', affil: '辽宁省属', location: '沈阳', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '黑龙江大学', type: '211', affil: '黑龙江省属', location: '哈尔滨', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '西南交通大学', type: '211', affil: '教育部直属', location: '成都', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '西南财经大学', type: '211', affil: '教育部直属', location: '成都', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'yellow', requirement: '-', notes: '区域国别学硕士点' },
    { name: '西安电子科技大学', type: '211', affil: '教育部直属', location: '西安', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '河南大学', type: '211', affil: '河南省属', location: '开封', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '暨南大学', type: '211', affil: '中央统战部直属', location: '广州', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'yellow', requirement: '-', notes: '区域国别学硕士点' },

    /* ===== 外语类院校（双非友好） ===== */
    { name: '广东外语外贸大学', type: '外语类', affil: '广东省属', location: '广州', majors: ['西班牙语语言文学', '西班牙语口译'], degree: '学硕3年/专硕2年', appMethod: '夏令营/预推免', summerCamp: '6月中', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '西语学院：文学/语言学/国情/翻译4个方向；高翻学院：西语口译' },
    { name: '西安外国语大学', type: '外语类', affil: '陕西省属', location: '西安', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '学硕3年/专硕3年', appMethod: '预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '所有外语专业接收推免，双非友好' },
    { name: '大连外国语大学', type: '外语类', affil: '辽宁省属', location: '大连', majors: ['西班牙语语言文学', '西班牙语口译', '西班牙语笔译'], degree: '硕士', appMethod: '预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'green', requirement: '专业必修课平均75分以上', notes: '所有学科接收推免，双非友好' },
    { name: '四川外国语大学', type: '外语类', affil: '重庆市属', location: '重庆', majors: ['西班牙语语言文学', '西班牙语笔译'], degree: '学硕/专硕', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '西方语言文化学院接收推免，双非友好' },
    { name: '天津外国语大学', type: '外语类', affil: '天津市属', location: '天津', majors: ['西班牙语语言文学', '西班牙语口译'], degree: '硕士', appMethod: '预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '双非友好，建议保底' },
    { name: '北京第二外国语学院', type: '外语类', affil: '北京市属', location: '北京', majors: ['西班牙语语言文学', '西班牙语口译'], degree: '硕士', appMethod: '预推免', summerCamp: '6-7月', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '双非友好，北京位置的保底选择' },

    /* ===== 其他 ===== */
    { name: '北京语言大学', type: '其他', affil: '教育部直属', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士学硕', appMethod: '夏令营/预推免', summerCamp: '7-8月', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '西班牙语文学/西班牙语国家文化研究2方向，双非友好' },
    { name: '首都师范大学', type: '双一流', affil: '北京市属', location: '北京', majors: ['西班牙语语言文学'], degree: '硕士', appMethod: '预推免', summerCamp: '-', preAdmit: '9月', dualNonFriendly: 'green', requirement: '达到推免资格即可', notes: '双非友好' },

    /* ===== 区域国别学方向院校 ===== */
    { name: '西北大学', type: '211', affil: '陕西省属', location: '西安', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点，中东中亚研究重镇' },
    { name: '陕西师范大学', type: '211', affil: '教育部直属', location: '西安', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别研究院（三海两亚方向）' },
    { name: '云南大学', type: '211', affil: '云南省属', location: '昆明', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别研究（南亚东南亚方向）' },
    { name: '上海对外经贸大学', type: '其他', affil: '上海市属', location: '上海', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点，上海市唯一以外院牵头获批' },
    { name: '西安石油大学', type: '其他', affil: '陕西省属', location: '西安', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别研究院' },
    { name: '浙江师范大学', type: '其他', affil: '浙江省属', location: '金华', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学（非洲研究），首批硕士点' },
    { name: '华侨大学', type: '其他', affil: '中央统战部直属', location: '泉州', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '湖北大学', type: '其他', affil: '湖北省属', location: '武汉', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '广西科技大学', type: '其他', affil: '广西壮族自治区属', location: '柳州', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '河北师范大学', type: '其他', affil: '河北省属', location: '石家庄', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '聊城大学', type: '其他', affil: '山东省属', location: '聊城', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '鲁东大学', type: '其他', affil: '山东省属', location: '烟台', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '淮北师范大学', type: '其他', affil: '安徽省属', location: '淮北', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '长春师范大学', type: '其他', affil: '吉林省属', location: '长春', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '牡丹江师范学院', type: '其他', affil: '黑龙江省属', location: '牡丹江', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '伊犁师范大学', type: '其他', affil: '新疆维吾尔自治区属', location: '伊犁', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '石河子大学', type: '211', affil: '新疆生产建设兵团直属', location: '石河子', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '新疆财经大学', type: '其他', affil: '新疆维吾尔自治区属', location: '乌鲁木齐', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '青海民族大学', type: '其他', affil: '青海省属', location: '西宁', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '西北民族大学', type: '其他', affil: '国家民委直属', location: '兰州', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '外国语学院，区域国别学（中东/环喜马拉雅方向）' },
    { name: '华北水利水电大学', type: '其他', affil: '河南省属', location: '郑州', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '江西财经大学', type: '其他', affil: '江西省属', location: '南昌', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '华东政法大学', type: '其他', affil: '上海市属', location: '上海', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
    { name: '中国社会科学院大学', type: '其他', affil: '中国社会科学院直属', location: '北京', majors: ['区域国别学'], degree: '硕士', appMethod: '统考', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'red', requirement: '-', notes: '区域国别学，2026统考25人' },
    { name: '广西财经学院', type: '其他', affil: '广西壮族自治区属', location: '南宁', majors: ['区域国别学'], degree: '硕士', appMethod: '-', summerCamp: '-', preAdmit: '-', dualNonFriendly: 'green', requirement: '-', notes: '区域国别学硕士点' },
  ],

  getFriendliness: function (school) {
    var map = { red: '冲刺(双非极难)', yellow: '有机会(需排名靠前)', green: '友好(双非可冲)' };
    return map[school.dualNonFriendly] || '未知';
  },

  getAffil: function (school) {
    return school.affil || '未知';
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

  getByAffil: function (affil) {
    if (!affil || affil === 'all') return this.list;
    return this.list.filter(function (s) { return s.affil === affil; });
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
        || (s.affil && s.affil.toLowerCase().indexOf(q) !== -1)
        || s.majors.join(',').indexOf(q) !== -1;
    });
  }
};
