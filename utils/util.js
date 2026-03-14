/**
 * 工具函数库
 */

/**
 * 格式化时间
 */
const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

/**
 * 相对时间格式化
 */
const formatRelativeTime = timestamp => {
  const now = Date.now()
  const diff = now - timestamp
  const minute = 60 * 1000
  const hour = 60 * minute
  const day = 24 * hour
  const month = 30 * day
  const year = 365 * day

  if (diff < minute) return '刚刚'
  if (diff < hour) return Math.floor(diff / minute) + '分钟前'
  if (diff < day) return Math.floor(diff / hour) + '小时前'
  if (diff < month) return Math.floor(diff / day) + '天前'
  if (diff < year) return Math.floor(diff / month) + '个月前'
  return Math.floor(diff / year) + '年前'
}

/**
 * 防抖函数
 */
const debounce = (fn, delay = 300) => {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

/**
 * 节流函数
 */
const throttle = (fn, delay = 300) => {
  let last = 0
  return function (...args) {
    const now = Date.now()
    if (now - last > delay) {
      last = now
      fn.apply(this, args)
    }
  }
}

/**
 * 深拷贝
 */
const deepClone = obj => {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj)
  if (obj instanceof Array) return obj.map(item => deepClone(item))
  if (obj instanceof Object) {
    const copyObj = {}
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        copyObj[key] = deepClone(obj[key])
      }
    }
    return copyObj
  }
}

/**
 * 生成唯一ID
 */
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

/**
 * 存储相关
 */
const storage = {
  set: (key, value) => {
    try {
      wx.setStorageSync(key, value)
      return true
    } catch (e) {
      console.error('存储失败:', e)
      return false
    }
  },
  get: (key, defaultValue = null) => {
    try {
      const value = wx.getStorageSync(key)
      return value !== '' ? value : defaultValue
    } catch (e) {
      console.error('读取失败:', e)
      return defaultValue
    }
  },
  remove: (key) => {
    try {
      wx.removeStorageSync(key)
      return true
    } catch (e) {
      console.error('删除失败:', e)
      return false
    }
  },
  clear: () => {
    try {
      wx.clearStorageSync()
      return true
    } catch (e) {
      console.error('清空失败:', e)
      return false
    }
  }
}

/**
 * 提示框
 */
const toast = {
  success: (title, duration = 2000) => {
    wx.showToast({
      title,
      icon: 'success',
      duration
    })
  },
  error: (title, duration = 2000) => {
    wx.showToast({
      title,
      icon: 'none',
      duration
    })
  },
  loading: (title = '加载中...') => {
    wx.showLoading({
      title,
      mask: true
    })
  },
  hideLoading: () => {
    wx.hideLoading()
  }
}

/**
 * 路由跳转
 */
const navigate = {
  push: (url, params = {}) => {
    const query = Object.keys(params).map(key => `${key}=${encodeURIComponent(params[key])}`).join('&')
    const fullUrl = query ? `${url}?${query}` : url
    wx.navigateTo({ url: fullUrl })
  },
  replace: (url, params = {}) => {
    const query = Object.keys(params).map(key => `${key}=${encodeURIComponent(params[key])}`).join('&')
    const fullUrl = query ? `${url}?${query}` : url
    wx.redirectTo({ url: fullUrl })
  },
  switchTab: (url) => {
    wx.switchTab({ url })
  },
  back: (delta = 1) => {
    wx.navigateBack({ delta })
  }
}

/**
 * 验证函数
 */
const validator = {
  isPhone: (phone) => {
    return /^1[3-9]\d{9}$/.test(phone)
  },
  isEmail: (email) => {
    return /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(email)
  },
  isUrl: (url) => {
    return /^https?:\/\/.+/.test(url)
  },
  isEmpty: (value) => {
    return value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)
  }
}

/**
 * 数字格式化
 */
const formatNumber = {
  // 千分位
  thousands: (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  },
  // 缩写大数字 1200 -> 1.2k
  abbreviate: (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
  }
}

/**
 * 颜色相关
 */
const color = {
  // 十六进制转RGB
  hexToRgb: (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null
  },
  // RGB转十六进制
  rgbToHex: (r, g, b) => {
    return '#' + [r, g, b].map(x => {
      const hex = x.toString(16)
      return hex.length === 1 ? '0' + hex : hex
    }).join('')
  }
}

module.exports = {
  formatTime,
  formatRelativeTime,
  debounce,
  throttle,
  deepClone,
  generateId,
  storage,
  toast,
  navigate,
  validator,
  formatNumber,
  color
}
