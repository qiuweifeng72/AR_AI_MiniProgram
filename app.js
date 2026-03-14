const config = require('./utils/config.js')

App({
  onLaunch: function () {
    console.log('App Launch')
    this.checkLoginStatus()
    this.checkUpdate()
    this.initSystemInfo()
  },
  onShow: function () {
    console.log('App Show')
  },
  onHide: function () {
    console.log('App Hide')
  },
  onError: function (msg) {
    console.error('App Error:', msg)
    this.reportError(msg)
  },
  /**
   * 检查登录状态
   */
  checkLoginStatus: function () {
    const userInfo = wx.getStorageSync('userInfo')
    const token = wx.getStorageSync('token')
    if (userInfo) {
      this.globalData.userInfo = userInfo
    }
    if (token) {
      this.globalData.token = token
    }
    this.checkDailyLogin()
  },
  /**
   * 检查每日登录
   */
  checkDailyLogin: function () {
    const lastLoginDate = wx.getStorageSync('lastLoginDate')
    const today = new Date().toDateString()

    if (lastLoginDate !== today) {
      this.addPoints('login')
      wx.setStorageSync('lastLoginDate', today)
      wx.showToast({
        title: '欢迎回来！积分+5',
        icon: 'none'
      })
    }
  },
  /**
   * 增加积分
   */
  addPoints: function (type, amount = 0) {
    const configPoints = config.points[type] || 0
    const points = amount || configPoints

    if (points > 0) {
      let currentPoints = this.globalData.userInfo?.points || 0
      currentPoints += points

      if (this.globalData.userInfo) {
        this.globalData.userInfo.points = currentPoints
        wx.setStorageSync('userInfo', this.globalData.userInfo)
      }

      this.checkLevelUp(currentPoints)
    }
  },
  /**
   * 检查升级
   */
  checkLevelUp: function (points) {
    const currentLevel = this.globalData.userInfo?.level || 1
    const newLevel = config.levels.findLast(l => points >= l.points)?.level || 1

    if (newLevel > currentLevel) {
      const levelInfo = config.levels.find(l => l.level === newLevel)
      wx.showModal({
        title: '恭喜升级！',
        content: `你已升级到${levelInfo.name}！`,
        showCancel: false
      })

      if (this.globalData.userInfo) {
        this.globalData.userInfo.level = newLevel
        wx.setStorageSync('userInfo', this.globalData.userInfo)
      }
    }
  },
  /**
   * 用户登录
   */
  login: function (userInfo, token) {
    this.globalData.userInfo = userInfo
    this.globalData.token = token
    wx.setStorageSync('userInfo', userInfo)
    if (token) {
      wx.setStorageSync('token', token)
    }
  },
  /**
   * 用户退出
   */
  logout: function () {
    this.globalData.userInfo = null
    this.globalData.token = null
    wx.removeStorageSync('userInfo')
    wx.removeStorageSync('token')
    wx.reLaunch({
      url: '/pages/index/index'
    })
  },
  /**
   * 检查小程序更新
   */
  checkUpdate: function () {
    if (wx.canIUse('getUpdateManager')) {
      const updateManager = wx.getUpdateManager()

      updateManager.onCheckForUpdate((res) => {
        if (res.hasUpdate) {
          updateManager.onUpdateReady(() => {
            wx.showModal({
              title: '更新提示',
              content: '新版本已准备好，是否重启应用？',
              success: (res) => {
                if (res.confirm) {
                  updateManager.applyUpdate()
                }
              }
            })
          })

          updateManager.onUpdateFailed(() => {
            wx.showModal({
              title: '更新失败',
              content: '新版本下载失败，请检查网络',
              showCancel: false
            })
          })
        }
      })
    }
  },
  /**
   * 初始化系统信息
   */
  initSystemInfo: function () {
    const systemInfo = wx.getSystemInfoSync()
    this.globalData.systemInfo = systemInfo

    const { statusBarHeight, platform } = systemInfo
    const menuButton = wx.getMenuButtonBoundingClientRect()

    this.globalData.navBarHeight = statusBarHeight + menuButton.height + (menuButton.top - statusBarHeight) * 2
    this.globalData.menuButtonHeight = menuButton.height
    this.globalData.platform = platform
  },
  /**
   * 错误上报
   */
  reportError: function (error) {
    console.error('Error reported:', error)
  },
  globalData: {
    userInfo: null,
    token: null,
    baseUrl: config.baseUrl,
    cdnUrl: config.cdnUrl,
    systemInfo: null,
    navBarHeight: 0,
    menuButtonHeight: 0,
    platform: ''
  }
})
