Page({
  data: {
    competitions: [
      {
        id: 1,
        name: '全国AR技能大赛',
        desc: '展示AR技术应用能力，包括场景设计、数字人克隆等',
        level: '国家级',
        deadline: '2026-06-30',
        reward: '一等奖50000元',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20skill%20competition%20national%20level&image_size=square',
        status: '报名中'
      },
      {
        id: 2,
        name: 'AI数字内容创作大赛',
        desc: '使用AI工具创作数字艺术作品，展示创意能力',
        level: '省级',
        deadline: '2026-05-15',
        reward: '一等奖20000元',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AI%20digital%20content%20creation%20competition&image_size=square',
        status: '报名中'
      },
      {
        id: 3,
        name: 'Web3创新应用大赛',
        desc: '基于区块链技术的创新应用开发',
        level: '国际级',
        deadline: '2026-08-31',
        reward: '一等奖100000元',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=Web3%20innovation%20competition%20international&image_size=square',
        status: '即将开始'
      },
      {
        id: 4,
        name: '数字营销实战大赛',
        desc: '为企业制定数字营销方案，提升营销效果',
        level: '市级',
        deadline: '2026-04-30',
        reward: '一等奖10000元',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=digital%20marketing%20competition&image_size=square',
        status: '报名中'
      }
    ],
    internationalOpportunities: [
      {
        id: 1,
        name: '国际AR技术合作项目',
        desc: '与国外企业合作开发AR应用',
        country: '美国',
        budget: '50000美元',
        requirements: '熟悉AR开发，有项目经验'
      },
      {
        id: 2,
        name: 'AI内容创作外包',
        desc: '为国外客户创作AI数字内容',
        country: '英国',
        budget: '10000英镑',
        requirements: '擅长AI绘画，有创意能力'
      },
      {
        id: 3,
        name: 'Web3应用开发',
        desc: '为国际客户开发Web3应用',
        country: '新加坡',
        budget: '30000新元',
        requirements: '熟悉区块链技术，有Web3开发经验'
      }
    ]
  },
  onLoad: function () {
  },
  registerCompetition: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '报名成功',
      icon: 'success'
    });
  },
  viewCompetition: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '查看详情',
      icon: 'success'
    });
  },
  applyOpportunity: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '申请成功',
      icon: 'success'
    });
  }
})