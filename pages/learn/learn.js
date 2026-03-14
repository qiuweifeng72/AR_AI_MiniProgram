Page({
  data: {
    categories: [
      { id: 'all', name: '全部' },
      { id: 'ar', name: 'AR技术' },
      { id: 'ai', name: 'AI应用' },
      { id: 'web3', name: 'Web3' },
      { id: 'marketing', name: '数字营销' },
      { id: 'design', name: '设计创意' }
    ],
    activeCategory: 'all',
    courses: [
      {
        id: 1,
        title: 'AR基础入门',
        desc: 'AR技术原理与应用场景，从基础概念到实际应用',
        category: 'ar',
        image: 'https://picsum.photos/400/300?random=1&image_size=square',
        duration: '8小时',
        level: '初级',
        students: 1250,
        rating: 4.8
      },
      {
        id: 2,
        title: 'AI大模型应用',
        desc: 'GPT等大模型的商业应用，包括内容生成、智能客服等',
        category: 'ai',
        image: 'https://picsum.photos/400/300?random=2&image_size=square',
        duration: '12小时',
        level: '中级',
        students: 1890,
        rating: 4.9
      },
      {
        id: 3,
        title: 'Web3基础',
        desc: '区块链、数字钱包与NFT，Web3世界的入门指南',
        category: 'web3',
        image: 'https://picsum.photos/400/300?random=3&image_size=square',
        duration: '10小时',
        level: '初级',
        students: 980,
        rating: 4.7
      },
      {
        id: 4,
        title: '数字营销实战',
        desc: '直播带货与短视频制作，从内容策划到变现',
        category: 'marketing',
        image: 'https://picsum.photos/400/300?random=4&image_size=square',
        duration: '15小时',
        level: '中级',
        students: 2100,
        rating: 4.8
      },
      {
        id: 5,
        title: 'AR企业应用',
        desc: 'AR在企业中的实际应用案例，包括产品展示、员工培训等',
        category: 'ar',
        image: 'https://picsum.photos/400/300?random=5&image_size=square',
        duration: '10小时',
        level: '高级',
        students: 750,
        rating: 4.9
      },
      {
        id: 6,
        title: 'AI绘画与设计',
        desc: '使用AI工具进行创意设计，包括Midjourney、DALL-E等',
        category: 'ai',
        image: 'https://picsum.photos/400/300?random=6&image_size=square',
        duration: '8小时',
        level: '初级',
        students: 1560,
        rating: 4.8
      },
      {
        id: 7,
        title: '区块链开发',
        desc: '智能合约开发与部署，以太坊Solidity编程',
        category: 'web3',
        image: 'https://picsum.photos/400/300?random=7&image_size=square',
        duration: '20小时',
        level: '高级',
        students: 680,
        rating: 4.9
      },
      {
        id: 8,
        title: '短视频策划与制作',
        desc: '抖音、快手等平台的短视频创作技巧',
        category: 'marketing',
        image: 'https://picsum.photos/400/300?random=8&image_size=square',
        duration: '12小时',
        level: '中级',
        students: 1920,
        rating: 4.7
      },
      {
        id: 9,
        title: '3D建模与渲染',
        desc: '使用Blender等工具进行3D建模和渲染',
        category: 'design',
        image: 'https://picsum.photos/400/300?random=9&image_size=square',
        duration: '15小时',
        level: '中级',
        students: 890,
        rating: 4.8
      },
      {
        id: 10,
        title: '数字人克隆技术',
        desc: '使用AI技术创建和驱动数字人',
        category: 'ai',
        image: 'https://picsum.photos/400/300?random=10&image_size=square',
        duration: '10小时',
        level: '高级',
        students: 720,
        rating: 4.9
      },
      {
        id: 11,
        title: 'AR游戏开发',
        desc: '使用Unity开发AR游戏和互动应用',
        category: 'ar',
        image: 'https://picsum.photos/400/300?random=11&image_size=square',
        duration: '18小时',
        level: '高级',
        students: 650,
        rating: 4.8
      },
      {
        id: 12,
        title: '品牌营销策划',
        desc: '企业品牌定位与营销策略制定',
        category: 'marketing',
        image: 'https://picsum.photos/400/300?random=12&image_size=square',
        duration: '12小时',
        level: '中级',
        students: 1050,
        rating: 4.7
      }
    ]
  },
  onLoad: function () {
  },
  goToCourse: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/pages/course/course?id=' + id
    });
  },
  switchCategory: function (e) {
    const category = e.currentTarget.dataset.category;
    this.setData({
      activeCategory: category
    });
  },
  // 注：课程过滤直接在 WXML 中通过 wx:if 实现，无需额外方法
})