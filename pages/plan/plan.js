Page({
  data: {
    learningPlans: [
      {
        id: 1,
        title: '数字营销专家路径',
        desc: '从基础到高级的数字营销技能培养计划',
        totalWeeks: 12,
        currentWeek: 3,
        progress: 25,
        courses: [
          { id: 1, name: '数字营销实战', status: 'completed', week: '第1-2周' },
          { id: 2, name: 'AI内容创作', status: 'in_progress', week: '第3-4周' },
          { id: 3, name: '直播带货技巧', status: 'pending', week: '第5-6周' },
          { id: 4, name: '品牌营销策划', status: 'pending', week: '第7-8周' }
        ]
      },
      {
        id: 2,
        title: 'AR技术应用路径',
        desc: 'AR开发与企业应用综合培养计划',
        totalWeeks: 16,
        currentWeek: 1,
        progress: 6,
        courses: [
          { id: 1, name: 'AR基础入门', status: 'in_progress', week: '第1-2周' },
          { id: 2, name: 'AR企业应用', status: 'pending', week: '第3-6周' },
          { id: 3, name: 'AR游戏开发', status: 'pending', week: '第7-12周' },
          { id: 4, name: 'AR项目实战', status: 'pending', week: '第13-16周' }
        ]
      },
      {
        id: 3,
        title: 'AI创意设计路径',
        desc: 'AI工具在创意领域的综合应用计划',
        totalWeeks: 10,
        currentWeek: 0,
        progress: 0,
        courses: [
          { id: 1, name: 'AI绘画与设计', status: 'pending', week: '第1-2周' },
          { id: 2, name: '数字人克隆技术', status: 'pending', week: '第3-5周' },
          { id: 3, name: '3D建模与渲染', status: 'pending', week: '第6-10周' }
        ]
      }
    ],
    milestones: [
      { id: 1, title: '完成首门课程', points: 100, achieved: true },
      { id: 2, title: '连续学习7天', points: 200, achieved: true },
      { id: 3, title: '获得第一个证书', points: 500, achieved: false },
      { id: 4, title: '完成一条学习路径', points: 1000, achieved: false }
    ]
  },
  onLoad: function (options) {
    wx.setNavigationBarTitle({ title: '学习计划' });
  },
  enrollPlan: function (e) {
    const id = parseInt(e.currentTarget.dataset.id);
    const plan = this.data.learningPlans.find(p => p.id === id);
    if (!plan) return;
    wx.showModal({
      title: '加入学习计划',
      content: '确定加入「' + plan.title + '」吗？共 ' + plan.totalWeeks + ' 周',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '已加入计划', icon: 'success' });
        }
      }
    });
  },
  viewPlanDetail: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({ title: '查看计划详情', icon: 'none' });
  }
})
