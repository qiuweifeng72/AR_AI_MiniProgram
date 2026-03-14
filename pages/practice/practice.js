Page({
  data: {
    arFeatures: [
      {
        id: 1,
        title: 'AR数字人克隆',
        desc: '使用AR技术创建个人数字分身',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20digital%20human%20cloning%20technology&image_size=square',
        difficulty: '中级'
      },
      {
        id: 2,
        title: 'AR场景设计',
        desc: '创建AR互动场景和虚拟物体',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20scene%20design%20with%20virtual%20objects&image_size=square',
        difficulty: '高级'
      },
      {
        id: 3,
        title: 'AI绘画工具',
        desc: '使用AI生成创意绘画作品',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AI%20art%20creation%20tool%20interface&image_size=square',
        difficulty: '初级'
      }
    ],
    enterpriseTasks: [
      {
        id: 1,
        title: '企业产品推广',
        desc: '为本地企业制作宣传视频和文案',
        reward: '500积分',
        status: 'available'
      },
      {
        id: 2,
        title: 'AR产品展示',
        desc: '为企业产品创建AR展示效果',
        reward: '800积分',
        status: 'available'
      },
      {
        id: 3,
        title: '社区推广',
        desc: '在社区中推广企业产品和服务',
        reward: '300积分',
        status: 'available'
      }
    ],
    studentProjects: [
      {
        id: 1,
        title: '校园AR导览',
        desc: '创建校园AR导览系统',
        members: 3,
        progress: '30%'
      },
      {
        id: 2,
        title: '数字营销方案',
        desc: '为本地商家制定数字营销计划',
        members: 2,
        progress: '60%'
      }
    ]
  },
  onLoad: function () {
  },
  startARFeature: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: 'AR功能启动中',
      icon: 'loading'
    });
    setTimeout(() => {
      wx.showToast({
        title: 'AR功能已启动',
        icon: 'success'
      });
    }, 1000);
  },
  takeTask: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '任务已接受',
      icon: 'success'
    });
  },
  joinProject: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '已加入项目',
      icon: 'success'
    });
  }
})