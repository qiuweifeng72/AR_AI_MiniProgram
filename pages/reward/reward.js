Page({
  data: {
    userPoints: 1280,
    learningHours: 45,
    rewards: [
      {
        id: 1,
        name: 'AR眼镜体验券',
        points: 500,
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20glasses%20voucher%20reward&image_size=square'
      },
      {
        id: 2,
        name: '数字营销课程',
        points: 800,
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=digital%20marketing%20course%20reward&image_size=square'
      },
      {
        id: 3,
        name: '企业实习机会',
        points: 1500,
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=internship%20opportunity%20reward&image_size=square'
      }
    ],
    certificates: [
      {
        id: 1,
        name: 'AR技术认证',
        hours: 20,
        status: 'completed',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20technology%20certificate&image_size=square'
      },
      {
        id: 2,
        name: '数字营销认证',
        hours: 30,
        status: 'in_progress',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=digital%20marketing%20certificate&image_size=square'
      },
      {
        id: 3,
        name: 'Web3基础认证',
        hours: 25,
        status: 'locked',
        image: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=Web3%20certificate&image_size=square'
      }
    ]
  },
  onLoad: function () {
  },
  exchangeReward: function (e) {
    const id = parseInt(e.currentTarget.dataset.id);
    const reward = this.data.rewards.find(r => r.id === id);
    if (!reward) return;
    if (this.data.userPoints >= reward.points) {
      wx.showModal({
        title: '确认兑换',
        content: '确定要用 ' + reward.points + ' 积分兑换「' + reward.name + '」吗？',
        success: (res) => {
          if (res.confirm) {
            this.setData({
              userPoints: this.data.userPoints - reward.points
            });
            wx.showToast({
              title: '兑换成功',
              icon: 'success'
            });
          }
        }
      });
    } else {
      wx.showToast({
        title: '积分不足，还差 ' + (reward.points - this.data.userPoints) + ' 积分',
        icon: 'none',
        duration: 2000
      });
    }
  },
  claimCertificate: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '证书已领取',
      icon: 'success'
    });
  }
})