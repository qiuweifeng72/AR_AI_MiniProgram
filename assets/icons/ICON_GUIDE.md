# 图标设计规范指南

## 一、TabBar 底部导航图标

### 需要的图标（5组 × 2个状态 = 10个文件）

#### 1. 首页 (Home)
- `home.png` - 未选中（灰色 #999999）
- `home_active.png` - 选中（蓝色 #1890ff）

**设计建议：**
- 房子图标
- 简洁线条风格
- 尺寸：81px × 81px

#### 2. 学习 (Learn)
- `learn.png` - 未选中
- `learn_active.png` - 选中

**设计建议：**
- 书本或帽子图标
- 教育主题

#### 3. 实践 (Practice)
- `practice.png` - 未选中
- `practice_active.png` - 选中

**设计建议：**
- 工具或实践图标
- 动手操作主题

#### 4. 企业 (Enterprise)
- `enterprise.png` - 未选中
- `enterprise_active.png` - 选中

**设计建议：**
- 建筑或握手图标
- 商务主题

#### 5. 互动 (Social)
- `social.png` - 未选中
- `social_active.png` - 选中

**设计建议：**
- 气泡或人群图标
- 社交主题

---

## 二、核心功能图标

### 尺寸：100px × 100px

1. **学习中心** - 书本/教育图标（蓝色背景 #1890ff）
2. **实践项目** - 工具/手型图标（绿色背景 #52c41a）
3. **技能大赛** - 奖杯图标（橙色背景 #faad14）
4. **企业合作** - 握手/建筑图标（紫色背景 #722ed1）
5. **社区互动** - 聊天气泡图标（粉色背景 #eb2f96）
6. **奖励中心** - 礼物/星星图标（红色背景 #f5222d）

---

## 三、快速获取图标的方法

### 方法一：使用 Iconfont（推荐）

1. 访问 https://www.iconfont.cn
2. 搜索需要的图标（如"首页"、"学习"等）
3. 下载 PNG 格式
4. 调整尺寸为 81px × 81px
5. 使用 Photoshop/GIMP 调整颜色

### 方法二：使用 Font Awesome

1. 访问 https://fontawesome.com
2. 下载免费图标
3. 转换为 PNG 格式
4. 调整尺寸和颜色

### 方法三：在线生成（临时方案）

使用以下链接生成带文字的图标：

```
https://via.placeholder.com/81/999999/ffffff?text=首页
https://via.placeholder.com/81/1890ff/ffffff?text=首页
```

### 方法四：让设计师制作

提供以下规范给设计师：
- 尺寸：81px × 81px（TabBar）、100px × 100px（功能图标）
- 格式：PNG，透明背景
- 颜色：
  - 未选中：#999999（灰色）
  - 选中：#1890ff（蓝色）
- 风格：线性、简洁、统一

---

## 四、图标文件放置位置

```
AR_AI_MiniProgram/
└── assets/
    └── icons/
        ├── TabBar图标
        │   ├── home.png
        │   ├── home_active.png
        │   ├── learn.png
        │   ├── learn_active.png
        │   ├── practice.png
        │   ├── practice_active.png
        │   ├── enterprise.png
        │   ├── enterprise_active.png
        │   ├── social.png
        │   └── social_active.png
        └── 功能图标（可选）
            ├── learn_center.png
            ├── practice_project.png
            ├── competition.png
            ├── enterprise_coop.png
            ├── community.png
            └── reward.png
```

---

## 五、临时解决方案

在图标文件准备好之前，可以：

1. **继续使用占位图**（当前方案）
2. **使用纯文字图标**（修改 app.json）
3. **使用微信小程序默认图标**

---

## 六、图标设计工具推荐

### 在线工具
- **Canva** - https://www.canva.com
- **Figma** - https://www.figma.com
- **IconScout** - https://iconscout.com

### 桌面软件
- **Adobe Illustrator** - 专业矢量图标设计
- **Sketch** - Mac 平台设计工具
- **Figma** - 跨平台设计工具
- **Inkscape** - 免费矢量图软件

### 移动应用
- **Icongraphia** - iOS 图标设计
- **Make It Icon** - Android 图标制作

---

## 七、图标检查清单

获取图标后，请确认：

- [ ] 尺寸正确（81px × 81px 或 100px × 100px）
- [ ] 格式正确（PNG，透明背景）
- [ ] 颜色正确（未选中 #999999，选中 #1890ff）
- [ ] 风格统一
- [ ] 清晰可见
- [ ] 文件命名正确

---

## 八、常见问题

### Q: 为什么我的图标显示模糊？
A: 请确保图标尺寸是 81px × 81px 的倍数（如 162px × 162px）

### Q: 可以用其他格式的图标吗？
A: 微信小程序只支持 PNG 格式的 TabBar 图标

### Q: 图标大小有限制吗？
A: 建议不超过 40KB，否则影响加载速度

---

*更新时间：2026-03-14*
