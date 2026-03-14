/**
 * 全局配置
 */

module.exports = {
  // API基础URL
  baseUrl: 'https://api.ar-ai-training.com',

  // 图片CDN
  cdnUrl: 'https://cdn.ar-ai-training.com',

  // 默认图片
  defaultAvatar: '/assets/icons/default-avatar.png',

  // 每页数量
  pageSize: 20,

  // 上传限制
  uploadMaxSize: 10 * 1024 * 1024, // 10MB
  uploadImageTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  uploadVideoTypes: ['video/mp4', 'video/mpeg'],

  // 缓存时间（秒）
  cacheDuration: {
    short: 300,    // 5分钟
    medium: 1800,  // 30分钟
    long: 86400    // 1天
  },

  // 积分规则
  points: {
    login: 5,           // 每日登录
    post: 10,           // 发布动态
    comment: 2,         // 评论
    like: 1,            // 点赞
    completeCourse: 50, // 完成课程
    completeTask: 20,   // 完成任务
    share: 5            // 分享
  },

  // 等级规则
  levels: [
    { level: 1, name: '新手', points: 0 },
    { level: 2, name: '学徒', points: 100 },
    { level: 3, name: '熟练', points: 500 },
    { level: 4, name: '精通', points: 2000 },
    { level: 5, name: '专家', points: 5000 },
    { level: 6, name: '大师', points: 10000 }
  ],

  // 技能标签
  skillTags: [
    'AR开发', 'AI应用', 'Web3', '数字营销',
    '短视频', '直播带货', '设计创意', '编程开发'
  ],

  // 课程难度
  difficultyLevels: [
    { value: 'beginner', label: '初级', color: '#52c41a' },
    { value: 'intermediate', label: '中级', color: '#1890ff' },
    { value: 'advanced', label: '高级', color: '#f5222d' }
  ]
}
