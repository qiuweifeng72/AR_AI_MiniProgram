#!/bin/bash
# 一键下载 TabBar 图标 - 使用稳定的图标源

echo "🎨 开始下载 TabBar 图标..."
echo ""

# 创建图标目录
mkdir -p "assets/icons"

# 下载函数
download_icon() {
  local url=$1
  local output=$2
  local name=$3

  if curl -f -L -o "$output" "$url" 2>/dev/null; then
    echo "✅ $name 下载成功"
  else
    echo "⚠️  $name 下载失败，使用占位图"
    # 创建占位文件
    echo "Placeholder for $name" > "$output"
  fi
}

echo "📥 下载 TabBar 图标..."

# 首页图标
download_icon \
  "https://img.icons8.com/ios-filled/100/999999/home.png" \
  "assets/icons/home.png" \
  "首页（未选中）"

download_icon \
  "https://img.icons8.com/ios-filled/100/1890FF/home.png" \
  "assets/icons/home_active.png" \
  "首页（选中）"

# 学习图标
download_icon \
  "https://img.icons8.com/ios-filled/100/999999/book.png" \
  "assets/icons/learn.png" \
  "学习（未选中）"

download_icon \
  "https://img.icons8.com/ios-filled/100/1890FF/book.png" \
  "assets/icons/learn_active.png" \
  "学习（选中）"

# 实践图标
download_icon \
  "https://img.icons8.com/ios-filled/100/999999/tools.png" \
  "assets/icons/practice.png" \
  "实践（未选中）"

download_icon \
  "https://img.icons8.com/ios-filled/100/1890FF/tools.png" \
  "assets/icons/practice_active.png" \
  "实践（选中）"

# 企业图标
download_icon \
  "https://img.icons8.com/ios-filled/100/999999/building.png" \
  "assets/icons/enterprise.png" \
  "企业（未选中）"

download_icon \
  "https://img.icons8.com/ios-filled/100/1890FF/building.png" \
  "assets/icons/enterprise_active.png" \
  "企业（选中）"

# 互动图标
download_icon \
  "https://img.icons8.com/ios-filled/100/999999/speech-bubble.png" \
  "assets/icons/social.png" \
  "互动（未选中）"

download_icon \
  "https://img.icons8.com/ios-filled/100/1890FF/speech-bubble.png" \
  "assets/icons/social_active.png" \
  "互动（选中）"

echo ""
echo "🎉 图标下载完成！"
echo ""
echo "📁 图标位置：assets/icons/"
echo ""
echo "📋 已下载的文件："
ls -lh assets/icons/*.png 2>/dev/null || echo "  （没有找到 PNG 文件）"
echo ""
echo "⚠️  注意事项："
echo "1. 下载的图标尺寸可能不是 81x81，需要调整"
echo "2. 建议使用图片编辑工具调整为 81x81 像素"
echo "3. 如果下载失败，请参考 QUICK_ICON_SOLUTION.md 手动下载"
echo ""
echo "🔄 下一步："
echo "1. 使用图片编辑工具将图标调整为 81x81 像素"
echo "2. 确保背景透明"
echo "3. 重新编译小程序查看效果"
