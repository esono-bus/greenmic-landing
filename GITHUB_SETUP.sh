#!/bin/bash
# GreenMic Landing Page - GitHub セットアップスクリプト

echo "🔧 GreenMic Landing Page GitHub Setup"
echo "====================================="
echo ""

# ステップ1：リポジトリURLを入力
read -p "GitHub リポジトリURL を入力してください (例: https://github.com/esono-bus/greenmic-landing.git): " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo "❌ リポジトリURLが入力されていません"
    exit 1
fi

echo ""
echo "📡 Remote origin を設定中..."
git remote add origin $REPO_URL

echo "🚀 GitHub へ push 中..."
git branch -M main
git push -u origin main

echo ""
echo "✅ GitHub へのpush が完了しました！"
echo ""
echo "次のステップ："
echo "1. Vercel ダッシュボード (https://vercel.com) にアクセス"
echo "2. 「Add New」 > 「Project」 をクリック"
echo "3. GitHubリポジトリを選択: $REPO_URL"
echo "4. 「Deploy」 をクリック"
echo ""
echo "📍 デプロイ完了後、Vercelが一意のURLを提供します"
