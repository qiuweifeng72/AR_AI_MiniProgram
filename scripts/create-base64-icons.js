/**
 * 创建简单的 Base64 图标
 * 运行此脚本生成图标文件
 */

const fs = require('fs')
const path = require('path')

// 简单的 1x1 PNG 图标（透明）
const createPngIcon = (color) => {
  // 这是一个最小的 PNG 文件（1x1 透明像素）
  const base64Png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
  return Buffer.from(base64Png, 'base64')
}

// 创建更实用的图标（使用 SVG 转 PNG 的思路）
const createSimpleIcon = (text, color, bgColor) => {
  // 对于真正的图标，应该使用 canvas 或其他工具
  // 这里创建一个占位文件
  return `Icon: ${text}\nColor: ${color}\nBgColor: ${bgColor}`
}

// 图标配置
const icons = [
  { name: 'home', text: '🏠', color: '#999999' },
  { name: 'home_active', text: '🏠', color: '#1890ff' },
  { name: 'learn', text: '📚', color: '#999999' },
  { name: 'learn_active', text: '📚', color: '#1890ff' },
  { name: 'practice', text: '🔧', color: '#999999' },
  { name: 'practice_active', text: '🔧', color: '#1890ff' },
  { name: 'enterprise', text: '🏢', color: '#999999' },
  { name: 'enterprise_active', text: '🏢', color: '#1890ff' },
  { name: 'social', text: '💬', color: '#999999' },
  { name: 'social_active', text: '💬', color: '#1890ff' }
]

// 创建图标目录
const iconsDir = path.join(__dirname, '../assets/icons')
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true })
}

console.log('📝 注意：此脚本仅创建占位文件')
console.log('📝 真实的图标文件需要从图标库下载或使用设计工具创建')
console.log('')
console.log('推荐方式：')
console.log('1. 访问 https://www.iconfont.cn')
console.log('2. 搜索并下载图标（PNG格式，81x81px）')
console.log('3. 将图标保存到 assets/icons/ 目录')
console.log('4. 未选中颜色：#999999，选中颜色：#1890ff')
console.log('')
console.log('或者运行：bash scripts/download-icons.sh')
