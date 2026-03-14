Page({
  data: {
    userInfo: null,
    hasUserInfo: false,
    userStats: {
      learningHours: 45,
      completedCourses: 12,
      earnedCertificates: 3,
      points: 1280
    }
  },
  onLoad: function () {
    const app = getApp()
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
        hasUserInfo: true
      })
    }
  },
  getUserProfile: function (e) {
    const that = this
    wx.getUserProfile({
      desc: '用于完善个人资料',
      success: function (res) {
        const app = getApp()
        app.login(res.userInfo)
        that.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        })
        wx.showToast({
          title: '登录成功',
          icon: 'success'
        })
      },
      fail: function (err) {
        console.log('获取用户信息失败', err)
      }
    })
  },
  logout: function () {
    const app = getApp()
    app.logout()
    this.setData({
      userInfo: null,
      hasUserInfo: false
    })
    wx.showToast({
      title: '已登出',
      icon: 'success'
    })
  },
  navigateToReward: function () {
    wx.navigateTo({
      url: '/pages/reward/reward'
    })
  }
})