Page({
  data: {
    projects: [
      {
        id: 1,
        name: 'AR教育应用',
        desc: '利用AR技术打造沉浸式教育体验',
        team: '3人团队',
        stage: '种子轮',
        funding: '寻求50万投资',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20education%20app%20startup%20project&image_size=square'
      },
      {
        id: 2,
        name: '数字内容创作平台',
        desc: 'AI辅助的数字内容创作工具',
        team: '5人团队',
        stage: '天使轮',
        funding: '寻求100万投资',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=digital%20content%20creation%20platform&image_size=square'
      },
      {
        id: 3,
        name: 'Web3数字身份',
        desc: '基于区块链的数字身份解决方案',
        team: '4人团队',
        stage: '概念验证',
        funding: '寻求30万投资',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=Web3%20digital%20identity%20startup&image_size=square'
      }
    ],
    mentors: [
      {
        id: 1,
        name: '张导师',
        title: '科技创业导师',
        expertise: 'AR/VR技术',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=tech%20startup%20mentor%20portrait&image_size=square'
      },
      {
        id: 2,
        name: '李导师',
        title: '投资顾问',
        expertise: '早期投资',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=investment%20advisor%20portrait&image_size=square'
      }
    ],
    resources: [
      {
        id: 1,
        name: '办公空间',
        desc: '免费提供创业办公空间',
        available: '5个名额'
      },
      {
        id: 2,
        name: '融资对接',
        desc: '与投资机构对接机会',
        available: '每月1次'
      },
      {
        id: 3,
        name: '技术支持',
        desc: '专业技术顾问支持',
        available: '长期'
      }
    ]
  },
  onLoad: function () {
  },
  viewProject: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '项目详情',
      icon: 'success'
    });
  },
  contactMentor: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '已联系导师',
      icon: 'success'
    });
  },
  applyResource: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '申请成功',
      icon: 'success'
    });
  }
})