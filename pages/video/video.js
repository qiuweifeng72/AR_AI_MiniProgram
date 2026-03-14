Page({
  data: {
    videos: [
      {
        id: 1,
        title: 'AR技术基础教程',
        desc: '了解AR技术的基本原理和应用场景',
        duration: '15:30',
        cover: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20technology%20tutorial%20cover%20image&image_size=square',
        url: 'https://www.w3schools.com/html/mov_bbb.mp4'
      },
      {
        id: 2,
        title: 'Web3区块链入门',
        desc: '区块链技术的核心概念和应用案例',
        duration: '20:15',
        cover: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=blockchain%20technology%20tutorial%20cover&image_size=square',
        url: 'https://www.w3schools.com/html/mov_bbb.mp4'
      },
      {
        id: 3,
        title: '企业产品营销实战',
        desc: '如何通过短视频和直播推广企业产品',
        duration: '18:45',
        cover: 'https://via.placeholder.com/400/300/1890ff/ffffff?text=marketing%20strategy%20tutorial%20cover&image_size=square',
        url: 'https://www.w3schools.com/html/mov_bbb.mp4'
      }
    ],
    currentVideo: null,
    isPlaying: false
  },
  onLoad() {
    wx.setNavigationBarTitle({ title: '视频学习' })
  },
  playVideo(e) {
    const id = parseInt(e.currentTarget.dataset.id);
    const video = this.data.videos.find(v => v.id === id);
    if (video) {
      this.setData({ currentVideo: video, isPlaying: true });
    }
  },
  closeVideo() {
    this.setData({ currentVideo: null, isPlaying: false });
  }
})