Page({
  data: {
    course: {
      id: 1,
      title: 'AR基础入门',
      desc: 'AR技术原理与应用场景，从基础概念到实际应用',
      image: 'https://picsum.photos/400/300?random=1&image_size=square',
      duration: '8小时',
      level: '初级',
      students: 1250,
      rating: 4.8,
      instructor: '王老师',
      instructorTitle: 'AR技术专家',
      instructorAvatar: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=professional%20teacher%20avatar&image_size=square',
      chapters: [
        {
          id: 1,
          title: 'AR技术概述',
          duration: '45分钟',
          completed: true
        },
        {
          id: 2,
          title: 'AR开发环境搭建',
          duration: '60分钟',
          completed: true
        },
        {
          id: 3,
          title: 'AR标记识别',
          duration: '90分钟',
          completed: false
        },
        {
          id: 4,
          title: 'AR虚拟物体放置',
          duration: '75分钟',
          completed: false
        },
        {
          id: 5,
          title: 'AR应用开发实战',
          duration: '120分钟',
          completed: false
        }
      ],
      description: '本课程将带你了解AR技术的基本原理和应用场景，从基础概念开始，逐步深入到实际应用开发。通过本课程的学习，你将掌握AR技术的核心概念和开发技能，能够独立开发简单的AR应用。',
      requirements: '1. 基本的编程知识\n2. 对新技术有好奇心\n3. 电脑一台',
      benefits: '1. 掌握AR技术基础\n2. 能够开发简单的AR应用\n3. 获得课程结业证书'
    },
    isEnrolled: true,
    progress: 40
  },
  onLoad: function (options) {
    const id = options.id;
    // 这里可以根据ID从服务器获取课程信息
    // 目前使用模拟数据
  },
  enrollCourse: function () {
    this.setData({
      isEnrolled: true
    });
    wx.showToast({
      title: '课程已报名',
      icon: 'success'
    });
  },
  startLearning: function (e) {
    const chapterId = e.currentTarget.dataset.id;
    wx.showToast({
      title: '开始学习第' + chapterId + '章',
      icon: 'success'
    });
  },
  shareCourse: function () {
    wx.showToast({
      title: '分享成功',
      icon: 'success'
    });
  },
  rateCourse: function () {
    wx.showToast({
      title: '评分成功',
      icon: 'success'
    });
  }
})