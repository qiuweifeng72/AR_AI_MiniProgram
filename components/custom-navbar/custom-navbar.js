Component({
  properties: {
    title: {
      type: String,
      value: ''
    },
    background: {
      type: String,
      value: '#1890ff'
    },
    color: {
      type: String,
      value: '#ffffff'
    },
    back: {
      type: Boolean,
      value: true
    },
    home: {
      type: Boolean,
      value: false
    }
  },
  data: {
    statusBarHeight: 0,
    navBarHeight: 0,
    menuButtonHeight: 0
  },
  lifetimes: {
    attached: function () {
      const app = getApp()
      const systemInfo = app.globalData.systemInfo || wx.getSystemInfoSync()
      const menuButton = wx.getMenuButtonBoundingClientRect()

      this.setData({
        statusBarHeight: systemInfo.statusBarHeight,
        menuButtonHeight: menuButton.height,
        navBarHeight: systemInfo.statusBarHeight + menuButton.height + (menuButton.top - systemInfo.statusBarHeight) * 2
      })
    }
  },
  methods: {
    goBack: function () {
      const pages = getCurrentPages()
      if (pages.length > 1) {
        wx.navigateBack()
      } else {
        wx.switchTab({
          url: '/pages/index/index'
        })
      }
    },
    goHome: function () {
      wx.switchTab({
        url: '/pages/index/index'
      })
    }
  }
})
