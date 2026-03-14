Page({
  data: {
    skills: [
      {
        id: 1,
        name: 'AR场景设计',
        desc: '为企业创建AR互动场景',
        price: '500-1000元/次',
        demand: '高',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20scene%20design%20service&image_size=square'
      },
      {
        id: 2,
        name: 'AI绘画创作',
        desc: '使用AI工具创作数字艺术作品',
        price: '100-300元/幅',
        demand: '中',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AI%20art%20creation%20service&image_size=square'
      },
      {
        id: 3,
        name: '数字营销策划',
        desc: '为企业制定数字营销方案',
        price: '800-2000元/份',
        demand: '高',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=digital%20marketing%20planning%20service&image_size=square'
      },
      {
        id: 4,
        name: '短视频制作',
        desc: '为企业制作宣传短视频',
        price: '300-800元/条',
        demand: '中',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=short%20video%20production%20service&image_size=square'
      }
    ],
    orders: [
      {
        id: 1,
        client: '科技公司A',
        skill: 'AR场景设计',
        price: '800元',
        status: '待接单',
        deadline: '3天内'
      },
      {
        id: 2,
        client: '电商公司B',
        skill: '数字营销策划',
        price: '1500元',
        status: '进行中',
        deadline: '5天内'
      }
    ]
  },
  onLoad: function () {
  },
  offerService: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '服务已发布',
      icon: 'success'
    });
  },
  acceptOrder: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '订单已接受',
      icon: 'success'
    });
  }
})