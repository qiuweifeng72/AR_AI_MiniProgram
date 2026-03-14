Page({
  data: {
    posts: [
      {
        id: 1,
        user: '学生A',
        avatar: 'https://via.placeholder.com/100/1890ff/ffffff?text=学生&image_size=square',
        content: '今天学习了AR数字人克隆技术，感觉非常神奇！分享一下我的学习心得...',
        images: ['https://via.placeholder.com/400/300/1890ff/ffffff?text=AR%20digital%20human%20cloning%20technology&image_size=square'],
        likes: 45,
        comments: 12,
        time: '2小时前',
        tags: ['AR技术', '学习心得']
      },
      {
        id: 2,
        user: '导师B',
        avatar: 'https://via.placeholder.com/100/52c41a/ffffff?text=导师&image_size=square',
        content: '关于Web3的一些常见问题解答，希望对大家有所帮助...',
        likes: 67,
        comments: 23,
        time: '4小时前',
        tags: ['Web3', '技术答疑']
      },
      {
        id: 3,
        user: '企业C',
        avatar: 'https://via.placeholder.com/100/722ed1/ffffff?text=企业&image_size=square',
        content: '我们公司正在招聘AR开发工程师，有意向的同学可以私信我...',
        likes: 32,
        comments: 8,
        time: '6小时前',
        tags: ['招聘', 'AR开发']
      }
    ],
    comments: {
      1: [
        { id: 1, user: '学生D', content: '请问你是怎么学习AR技术的？' },
        { id: 2, user: '学生A', content: '我是通过课程学习和实践项目相结合的方式' }
      ],
      2: [
        { id: 1, user: '学生E', content: 'Web3的未来发展趋势是什么？' },
        { id: 2, user: '导师B', content: 'Web3将在去中心化金融、数字身份等领域有广泛应用' }
      ]
    },
    newPostContent: '',
    showCommentInput: false,
    currentPostId: null
  },
  onLoad: function () {
  },
  likePost: function (e) {
    const id = parseInt(e.currentTarget.dataset.id);
    const posts = this.data.posts;
    const idx = posts.findIndex(p => p.id === id);
    if (idx === -1) return;
    // 防止重复点赞
    if (posts[idx].liked) {
      wx.showToast({ title: '已经点过赞了', icon: 'none' });
      return;
    }
    const key = 'posts[' + idx + '].likes';
    const likedKey = 'posts[' + idx + '].liked';
    const update = {};
    update[key] = posts[idx].likes + 1;
    update[likedKey] = true;
    this.setData(update);
    wx.showToast({ title: '点赞成功', icon: 'success' });
  },
  showComments: function (e) {
    const id = e.currentTarget.dataset.id;
    if (this.data.currentPostId === id && this.data.showCommentInput) {
      // 再次点击则收起评论
      this.setData({ showCommentInput: false, currentPostId: null });
    } else {
      this.setData({ currentPostId: id, showCommentInput: true });
    }
  },
  postComment: function (e) {
    const content = e.detail.value;
    if (!content || !content.trim()) {
      wx.showToast({ title: '评论内容不能为空', icon: 'none' });
      return;
    }
    const postId = this.data.currentPostId;
    const posts = this.data.posts;
    const idx = posts.findIndex(p => p.id == postId);
    if (idx !== -1) {
      const countKey = 'posts[' + idx + '].comments';
      const update = {};
      update[countKey] = posts[idx].comments + 1;
      this.setData(update);
    }
    wx.showToast({ title: '评论成功', icon: 'success' });
    this.setData({ showCommentInput: false, currentPostId: null });
  },
  bindNewPostContent: function (e) {
    this.setData({ newPostContent: e.detail.value });
  },
  createPost: function () {
    const content = this.data.newPostContent;
    if (!content || !content.trim()) {
      wx.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }
    const newPost = {
      id: Date.now(),
      user: '我',
      avatar: 'https://via.placeholder.com/100/1890ff/ffffff?text=用户&image_size=square',
      content: content,
      likes: 0,
      comments: 0,
      time: '刚刚',
      tags: [],
      liked: false
    };
    const posts = [newPost].concat(this.data.posts);
    this.setData({ posts: posts, newPostContent: '' });
    wx.showToast({ title: '发布成功', icon: 'success' });
  }
})