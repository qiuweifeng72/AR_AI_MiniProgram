/**
 * 批量替换临时图片链接为稳定的占位图
 * 这个脚本可以帮助你快速替换所有页面中的临时图片链接
 */

const fs = require('fs')
const path = require('path')

// 图片映射表
const imageMapping = {
  // 课程封面映射
  'AR%20technology%20basics%20course%20cover%20modern%20design': 'https://picsum.photos/400/300?random=1',
  'AI%20large%20model%20application%20course%20futuristic%20style': 'https://picsum.photos/400/300?random=2',
  'Web3%20basics%20blockchain%20course%20crypto%20style': 'https://picsum.photos/400/300?random=3',
  'digital%20marketing%20live%20streaming%20course%20vibrant%20colors': 'https://picsum.photos/400/300?random=4',
  'AR%20enterprise%20application%20course%20professional%20style': 'https://picsum.photos/400/300?random=5',
  'AI%20art%20and%20design%20course%20creative%20style': 'https://picsum.photos/400/300?random=6',
  'blockchain%20development%20course%20code%20style': 'https://picsum.photos/400/300?random=7',
  'short%20video%20production%20course%20modern%20style': 'https://picsum.photos/400/300?random=8',
  '3D%20modeling%20and%20rendering%20course%20creative%20style': 'https://picsum.photos/400/300?random=9',
  'digital%20human%20cloning%20technology%20course%20futuristic': 'https://picsum.photos/400/300?random=10',
  'AR%20game%20development%20course%20fun%20style': 'https://picsum.photos/400/300?random=11',
  'brand%20marketing%20strategy%20course%20professional': 'https://picsum.photos/400/300?random=12',

  // 首页轮播图
  'AR%20technology%20training%20campus%20banner%20modern%20design': 'https://picsum.photos/800/400?random=21',
  'Web3%20blockchain%20education%20banner%20futuristic%20style': 'https://picsum.photos/800/400?random=22',
  'AI%20digital%20marketing%20banner%20vibrant%20colors': 'https://picsum.photos/800/400?random=23',

  // 功能图标
  'learning%20center%20icon%20book%20education': 'https://via.placeholder.com/100/1890ff/ffffff?text=学习',
  'practice%20projects%20icon%20hands%20on%20learning': 'https://via.placeholder.com/100/52c41a/ffffff?text=实践',
  'skill%20competition%20icon%20trophy%20award': 'https://via.placeholder.com/100/faad14/ffffff?text=大赛',
  'enterprise%20cooperation%20icon%20business%20partnership': 'https://via.placeholder.com/100/722ed1/ffffff?text=企业',
  'community%20interaction%20icon%20people%20chat': 'https://via.placeholder.com/100/eb2f96/ffffff?text=互动',
  'reward%20center%20icon%20points%20badges': 'https://via.placeholder.com/100/f5222d/ffffff?text=奖励',

  // 活动图片
  'AR%20skill%20competition%20poster': 'https://picsum.photos/400/300?random=31',
  'blockchain%20hackathon%20poster': 'https://picsum.photos/400/300?random=32',

  // 头像占位
  'student%20avatar%20icon': 'https://via.placeholder.com/100/1890ff/ffffff?text=学生',
  'teacher%20avatar%20icon': 'https://via.placeholder.com/100/52c41a/ffffff?text=导师',
  'enterprise%20avatar%20icon': 'https://via.placeholder.com/100/722ed1/ffffff?text=企业',
  'user%20avatar%20icon': 'https://via.placeholder.com/100/1890ff/ffffff?text=用户'
}

/**
 * 替换文件中的图片链接
 */
function replaceImagesInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8')
  let modified = false

  // 替换所有临时图片链接
  for (const [prompt, imageUrl] of Object.entries(imageMapping)) {
    const oldPattern = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${prompt}`
    if (content.includes(oldPattern)) {
      content = content.replaceAll(oldPattern, imageUrl)
      modified = true
      console.log(`✓ 替换: ${prompt.substring(0, 50)}...`)
    }
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8')
    console.log(`✅ 已更新: ${filePath}`)
    return true
  }
  return false
}

/**
 * 遍历目录处理所有文件
 */
function processDirectory(dir) {
  const files = fs.readdirSync(dir)
  let count = 0

  for (const file of files) {
    const fullPath = path.join(dir, file)
    const stat = fs.statSync(fullPath)

    if (stat.isDirectory()) {
      count += processDirectory(fullPath)
    } else if (file.endsWith('.js') || file.endsWith('.wxml')) {
      if (replaceImagesInFile(fullPath)) {
        count++
      }
    }
  }

  return count
}

// 执行替换
console.log('🔄 开始替换图片链接...\n')
const projectRoot = path.join(__dirname, '..')
const count = processDirectory(projectRoot)
console.log(`\n✅ 完成！共更新了 ${count} 个文件`)

module.exports = { imageMapping, replaceImagesInFile }
