#!/bin/bash
# 批量替换小程序中的临时图片链接为稳定的占位图

echo "🔄 开始替换图片链接..."

# 定义项目路径
PROJECT_DIR="c:/Users/95365/密钥/AR_AI_MiniProgram"

# 替换所有页面中的临时图片链接
find "$PROJECT_DIR/pages" -type f \( -name "*.js" -o -name "*.wxml" \) -exec sed -i \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=AR%20technology%20basics%20course%20cover%20modern%20design|https://picsum.photos/400/300?random=1|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=AI%20large%20model%20application%20course%20futuristic%20style|https://picsum.photos/400/300?random=2|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=Web3%20basics%20blockchain%20course%20crypto%20style|https://picsum.photos/400/300?random=3|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=digital%20marketing%20live%20streaming%20course%20vibrant%20colors|https://picsum.photos/400/300?random=4|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=AR%20enterprise%20application%20course%20professional%20style|https://picsum.photos/400/300?random=5|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=AI%20art%20and%20design%20course%20creative%20style|https://picsum.photos/400/300?random=6|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=blockchain%20development%20course%20code%20style|https://picsum.photos/400/300?random=7|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=short%20video%20production%20course%20modern%20style|https://picsum.photos/400/300?random=8|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=3D%20modeling%20and%20rendering%20course%20creative%20style|https://picsum.photos/400/300?random=9|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=digital%20human%20cloning%20technology%20course%20futuristic|https://picsum.photos/400/300?random=10|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=AR%20game%20development%20course%20fun%20style|https://picsum.photos/400/300?random=11|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=brand%20marketing%20strategy%20course%20professional|https://picsum.photos/400/300?random=12|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=AR%20technology%20training%20campus%20banner%20modern%20design|https://picsum.photos/800/400?random=21|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=Web3%20blockchain%20education%20banner%20futuristic%20style|https://picsum.photos/800/400?random=22|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=AI%20digital%20marketing%20banner%20vibrant%20colors|https://picsum.photos/800/400?random=23|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=learning%20center%20icon%20book%20education|https://via.placeholder.com/100/1890ff/ffffff?text=学习|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=practice%20projects%20icon%20hands%20on%20learning|https://via.placeholder.com/100/52c41a/ffffff?text=实践|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=skill%20competition%20icon%20trophy%20award|https://via.placeholder.com/100/faad14/ffffff?text=大赛|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=enterprise%20cooperation%20icon%20business%20partnership|https://via.placeholder.com/100/722ed1/ffffff?text=企业|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=community%20interaction%20icon%20people%20chat|https://via.placeholder.com/100/eb2f96/ffffff?text=互动|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=reward%20center%20icon%20points%20badges|https://via.placeholder.com/100/f5222d/ffffff?text=奖励|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=AR%20skill%20competition%20poster|https://picsum.photos/400/300?random=31|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=blockchain%20hackathon%20poster|https://picsum.photos/400/300?random=32|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=student%20avatar%20icon|https://via.placeholder.com/100/1890ff/ffffff?text=学生|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=teacher%20avatar%20icon|https://via.placeholder.com/100/52c41a/ffffff?text=导师|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=enterprise%20avatar%20icon|https://via.placeholder.com/100/722ed1/ffffff?text=企业|g' \
  -e 's|https://trae-api-cn\.mchost\.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20icon|https://via.placeholder.com/100/1890ff/ffffff?text=用户|g' \
  {} \;

echo "✅ 图片链接替换完成！"
echo ""
echo "📝 说明："
echo "  - 课程封面使用 picsum.photos 随机图片"
echo "  - 图标使用 placeholder.com 生成带文字的图片"
echo "  - 所有图片都是稳定的在线图片服务"
echo ""
echo "⚠️  注意：生产环境建议使用本地图片或自己的CDN"
