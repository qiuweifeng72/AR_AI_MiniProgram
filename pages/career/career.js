Page({
  data: {
    jobOpportunities: [
      {
        id: 1,
        title: 'AR开发工程师',
        company: '科技有限公司',
        salary: '15K-25K',
        location: '北京',
        skills: ['AR开发', 'Unity', '3D建模']
      },
      {
        id: 2,
        title: '数字营销专员',
        company: '传媒公司',
        salary: '10K-18K',
        location: '上海',
        skills: ['直播带货', '短视频制作', '社交媒体运营']
      },
      {
        id: 3,
        title: 'AI产品经理',
        company: '互联网公司',
        salary: '20K-30K',
        location: '深圳',
        skills: ['AI应用', '产品设计', '用户研究']
      }
    ],
    startupPrograms: [
      {
        id: 1,
        title: '数字内容创业',
        desc: '利用AI和AR技术创建数字内容',
        funding: '最高50万',
        support: ['导师指导', '办公空间', '投融资对接']
      },
      {
        id: 2,
        title: 'AR应用开发',
        desc: '开发AR应用解决企业实际问题',
        funding: '最高100万',
        support: ['技术支持', '市场推广', '企业对接']
      }
    ],
    careerServices: [
      {
        id: 1,
        title: '职业评估',
        desc: '基于技能和兴趣的职业匹配',
        icon: '📊'
      },
      {
        id: 2,
        title: '简历优化',
        desc: '专业简历制作和面试指导',
        icon: '📄'
      },
      {
        id: 3,
        title: '职业规划',
        desc: '个性化职业发展路径规划',
        icon: '🎯'
      },
      {
        id: 4,
        title: '创业指导',
        desc: '创业项目评估和指导',
        icon: '🚀'
      }
    ]
  },
  onLoad: function () {
  },
  applyJob: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '申请成功',
      icon: 'success'
    });
  },
  joinStartup: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '已申请加入',
      icon: 'success'
    });
  },
  useService: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '服务已启动',
      icon: 'success'
    });
  }
})