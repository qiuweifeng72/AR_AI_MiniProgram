Page({
  data: {
    enterpriseModules: [
      {
        id: 1,
        title: '产品营销',
        desc: '直播带货、短视频制作、社区推广',
        icon: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=modern%20marketing%20icon%20with%20live%20streaming%20and%20video%20elements&image_size=square',
        url: '/pages/live/live'
      },
      {
        id: 2,
        title: '技能变现',
        desc: '创意设计、AR项目、数字内容制作',
        icon: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=skill%20monetization%20icon%20with%20creative%20design%20elements&image_size=square',
        url: '/pages/skills/skills'
      },
      {
        id: 3,
        title: '创业孵化',
        desc: '项目展示、投资对接、导师指导',
        icon: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=startup%20incubator%20icon%20with%20growth%20and%20investment%20elements&image_size=square',
        url: '/pages/incubator/incubator'
      },
      {
        id: 4,
        title: '技能大赛',
        desc: '国内外技能比赛、国际合作机会',
        icon: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=skill%20competition%20icon%20with%20trophy%20and%20international%20elements&image_size=square',
        url: '/pages/competition/competition'
      },
      {
        id: 5,
        title: '奖励系统',
        desc: '学习兑换、证书颁发、推荐官激励',
        icon: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=reward%20system%20icon%20with%20badges%20and%20points%20elements&image_size=square',
        url: '/pages/reward/reward'
      }
    ]
  },
  onLoad: function () {
  },
  navigateToModule: function (e) {
    const url = e.currentTarget.dataset.url;
    wx.navigateTo({
      url: url
    });
  }
})