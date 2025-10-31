#!/bin/bash
# GitHub 上传脚本

echo "🚀 开始推送 fgi-refresh 插件到 GitHub..."

cd /Users/fgi/Desktop/fgi-refresh-plugin

# 确保远程仓库正确
git remote remove origin 2>/dev/null
git remote add origin https://github.com/silence3838438/fgi-refresh.git

echo "📤 推送到 GitHub..."
git push -u origin main

echo "✅ 完成！"
echo "📍 仓库地址: https://github.com/silence3838438/fgi-refresh"

