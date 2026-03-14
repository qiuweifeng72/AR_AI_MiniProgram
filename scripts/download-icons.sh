#!/bin/bash
# 快速下载 TabBar 图标脚本

echo "🔄 开始下载图标..."

# 创建图标目录
mkdir -p "assets/icons"

# TabBar 图标下载链接（使用 iconfont 或其他图标库）
# 这里提供一些常用的图标下载链接

# 1. 首页图标
curl -L "https://img.icons8.com/ios-filled/100/999999/home.png" -o "assets/icons/home.png" 2>/dev/null || echo "⚠️  首页图标下载失败"
curl -L "https://img.icons8.com/ios-filled/100/1890FF/home.png" -o "assets/icons/home_active.png" 2>/dev/null || echo "⚠️  首页激活图标下载失败"

# 2. 学习图标
curl -L "https://img.icons8.com/ios-filled/100/999999/book.png" -o "assets/icons/learn.png" 2>/dev/null || echo "⚠️  学习图标下载失败"
curl -L "https://img.icons8.com/ios-filled/100/1890FF/book.png" -o "assets/icons/learn_active.png" 2>/dev/null || echo "⚠️  学习激活图标下载失败"

# 3. 实践图标
curl -L "https://img.icons8.com/ios-filled/100/999999/tools.png" -o "assets/icons/practice.png" 2>/dev/null || echo "⚠️  实践图标下载失败"
curl -L "https://img.icons8.com/ios-filled/100/1890FF/tools.png" -o "assets/icons/practice_active.png" 2>/dev/null || echo "⚠️  实践激活图标下载失败"

# 4. 企业图标
curl -L "https://img.icons8.com/ios-filled/100/999999/building.png" -o "assets/icons/enterprise.png" 2>/dev/null || echo "⚠️  企业图标下载失败"
curl -L "https://img.icons8.com/ios-filled/100/1890FF/building.png" -o "assets/icons/enterprise_active.png" 2>/dev/null || echo "⚠️  企业激活图标下载失败"

# 5. 互动图标
curl -L "https://img.icons8.com/ios-filled/100/999999/speech-bubble.png" -o "assets/icons/social.png" 2>/dev/null || echo "⚠️  互动图标下载失败"
curl -L "https://img.icons8.com/ios-filled/100/1890FF/speech-bubble.png" -o "assets/icons/social_active.png" 2>/dev/null || echo "⚠️  互动激活图标下载失败"

echo ""
echo "✅ 图标下载完成！"
echo ""
echo "📁 图标位置：assets/icons/"
echo ""
echo "⚠️  注意："
echo "1. 如果下载失败，请手动从 iconfont.cn 下载图标"
echo "2. 图标尺寸需要调整为 81px × 81px"
echo "3. 详细指南请查看 assets/icons/ICON_GUIDE.md"
