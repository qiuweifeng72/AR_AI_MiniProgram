/**
 * 图片资源配置
 * 使用稳定的图片源，避免使用临时生成的图片链接
 */

module.exports = {
  // 默认图片
  default: {
    avatar: '/assets/images/default-avatar.png',
    course: '/assets/images/default-course.png',
    banner: '/assets/images/default-banner.png'
  },

  // 首页轮播图
  banners: [
    '/assets/images/banner1.jpg',
    '/assets/images/banner2.jpg',
    '/assets/images/banner3.jpg'
  ],

  // 功能图标
  icons: {
    learn: '/assets/icons/learn.png',
    practice: '/assets/icons/practice.png',
    competition: '/assets/icons/competition.png',
    enterprise: '/assets/icons/enterprise.png',
    social: '/assets/icons/social.png',
    reward: '/assets/icons/reward.png'
  },

  // 课程封面（使用 placeholder 或实际图片）
  courses: {
    ar_basic: '/assets/images/courses/ar-basic.jpg',
    ai_model: '/assets/images/courses/ai-model.jpg',
    web3_basic: '/assets/images/courses/web3-basic.jpg',
    digital_marketing: '/assets/images/courses/digital-marketing.jpg',
    ar_enterprise: '/assets/images/courses/ar-enterprise.jpg',
    ai_art: '/assets/images/courses/ai-art.jpg',
    blockchain_dev: '/assets/images/courses/blockchain-dev.jpg',
    short_video: '/assets/images/courses/short-video.jpg',
    '3d_modeling': '/assets/images/courses/3d-modeling.jpg',
    digital_human: '/assets/images/courses/digital-human.jpg',
    ar_game: '/assets/images/courses/ar-game.jpg',
    brand_marketing: '/assets/images/courses/brand-marketing.jpg'
  },

  // 活动图片
  activities: {
    ar_competition: '/assets/images/activities/ar-competition.jpg',
    blockchain_hackathon: '/assets/images/activities/blockchain-hackathon.jpg'
  },

  // 占位图服务（备用方案）
  placeholder: {
    // 使用 unsplash source
    unsplash: (keyword, size = '800x600') => {
      return `https://source.unsplash.com/${size}/?${encodeURIComponent(keyword)}`
    },
    // 使用 placeholder.com
    placeholder: (width = 800, height = 600, text = 'Image') => {
      return `https://via.placeholder.com/${width}x${height}?text=${encodeURIComponent(text)}`
    },
    // 使用 picsum.photos
    picsum: (width = 800, height = 600) => {
      return `https://picsum.photos/${width}/${height}`
    }
  }
}
