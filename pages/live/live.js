Page({
  data: {
    liveRooms: [
      {
        id: 1,
        title: '企业产品直播',
        desc: '本地特色产品推荐',
        cover: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=live%20streaming%20cover%20with%20products%20and%20host&image_size=landscape_16_9',
        viewerCount: 128,
        status: 'live'
      },
      {
        id: 2,
        title: 'AR技术应用展示',
        desc: 'AR在企业中的应用案例',
        cover: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20technology%20demonstration%20live%20stream&image_size=landscape_16_9',
        viewerCount: 89,
        status: 'live'
      },
      {
        id: 3,
        title: '数字营销技巧',
        desc: '如何利用社交媒体推广产品',
        cover: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=digital%20marketing%20live%20stream%20tutorial&image_size=landscape_16_9',
        viewerCount: 0,
        status: 'upcoming'
      }
    ],
    products: [
      {
        id: 1,
        name: '智能AR眼镜',
        price: 1999,
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=smart%20AR%20glasses%20product&image_size=square',
        sales: 128
      },
      {
        id: 2,
        name: '数字艺术作品',
        price: 899,
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=digital%20art%20work%20NFT&image_size=square',
        sales: 76
      },
      {
        id: 3,
        name: '企业数字化解决方案',
        price: 5999,
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=enterprise%20digital%20solution%20package&image_size=square',
        sales: 34
      }
    ]
  },
  onLoad: function () {
  },
  enterLiveRoom: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '进入直播间',
      icon: 'success'
    });
  },
  buyProduct: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '购买成功',
      icon: 'success'
    });
  },
  startLive: function () {
    wx.showToast({
      title: '申请直播权限',
      icon: 'success'
    });
  }
})