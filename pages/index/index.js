Page({
  data: {
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    canIUseGetUserProfile: false,
    canIUseOpenData: wx.canIUse('open-data.type.userAvatarUrl') && wx.canIUse('open-data.type.userNickName'),
    points: 0,
    courses: 0,
    certificates: 0,
    recommendedCourses: [
      {
        id: 1,
        title: 'AR基础入门',
        desc: 'AR技术原理与应用场景',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20technology%20basics%20course%20cover&image_size=square',
        duration: '8小时',
        level: '初级'
      },
      {
        id: 2,
        title: 'AI大模型应用',
        desc: 'GPT等大模型的商业应用',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AI%20large%20model%20application%20course&image_size=square',
        duration: '12小时',
        level: '中级'
      },
      {
        id: 3,
        title: 'Web3基础',
        desc: '区块链、数字钱包与NFT',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=Web3%20basics%20blockchain%20course&image_size=square',
        duration: '10小时',
        level: '初级'
      }
    ],
    activities: [
      {
        id: 1,
        title: '全国AR技能大赛',
        desc: '展示AR技术应用能力，包括场景设计、数字人克隆等',
        image: 'https://picsum.photos/400/300?random=31&image_size=square',
        time: '2026-06-30截止'
      },
      {
        id: 2,
        title: 'Web3区块链黑客松',
        desc: '区块链应用开发挑战赛，赢取丰厚奖金',
        image: 'https://picsum.photos/400/300?random=32&image_size=square',
        time: '2026-05-15截止'
      }
    ]
  },
  onLoad() {
    if (wx.getUserProfile) {
      this.setData({
        canIUseGetUserProfile: true
      })
    }
    this.checkLoginStatus();
  },
  checkLoginStatus() {
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({
        userInfo: userInfo,
        hasUserInfo: true
      });
      // 模拟用户数据
      this.setData({
        points: 1250,
        courses: 5,
        certificates: 2
      });
    }
  },
  getUserProfile(e) {
    wx.getUserProfile({
      desc: '展示用户信息',
      success: (res) => {
        console.log(res)
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        });
        wx.setStorageSync('userInfo', res.userInfo);
        // 模拟用户数据
        this.setData({
          points: 1000,
          courses: 0,
          certificates: 0
        });
      }
    })
  },
  getUserInfo(e) {
    console.log(e)
    this.setData({
      userInfo: e.detail.userInfo,
      hasUserInfo: true
    });
    wx.setStorageSync('userInfo', e.detail.userInfo);
    // 模拟用户数据
    this.setData({
      points: 1000,
      courses: 0,
      certificates: 0
    });
  },
  navigateToLearn() {
    wx.switchTab({
      url: '/pages/learn/learn'
    });
  },
  navigateToPractice() {
    wx.switchTab({
      url: '/pages/practice/practice'
    });
  },
  navigateToCompetition() {
    wx.navigateTo({
      url: '/pages/competition/competition'
    });
  },
  navigateToEnterprise() {
    wx.switchTab({
      url: '/pages/enterprise/enterprise'
    });
  },
  navigateToSocial() {
    wx.switchTab({
      url: '/pages/social/social'
    });
  },
  navigateToReward() {
    wx.navigateTo({
      url: '/pages/reward/reward'
    });
  },
  navigateToCourse(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '../course/course?id=' + id
    });
  }
})