# 🚀 GreenMic Landing Page デプロイガイド

## 前提条件

- Node.js 18以上
- Vercel アカウント（https://vercel.com）
- Vercel CLI（オプション）

## 方法1：Vercel ダッシュボード経由（推奨）

### ステップ1：GitHub にリポジトリを作成
```bash
cd greenmic-landing
git init
git add .
git commit -m "Initial commit: GreenMic landing page"
git branch -M main
git remote add origin https://github.com/esono-bus/greenmic-landing.git
git push -u origin main
```

### ステップ2：Vercel ダッシュボードで接続
1. https://vercel.com に アクセス
2. 「Add New」 > 「Project」 をクリック
3. GitHubリポジトリを選択
4. 「Deploy」 をクリック
5. デプロイ完了！

## 方法2：Vercel CLI経由

### インストール
```bash
npm install -g vercel
```

### デプロイ
```bash
cd greenmic-landing
vercel
```

### インタラクティブ設定
- プロジェクト名：`greenmic-landing`
- Root directory：`.`（そのまま）
- Build command：自動検出（そのまま）
- Output directory：自動検出（`.next`）

### 確認
デプロイが完了すると、Vercelが一意のURLを提供します：
```
https://greenmic-landing.vercel.app
```

---

## 環境変数

このプロジェクトは特別な環境変数を必要としません。

## トラブルシューティング

### `next: command not found`
```bash
npm install
npm run build
```

### デプロイ後に404エラー
- Vercelダッシュボードで `Output Directory` が `.next` に設定されていることを確認

### GitHubとの同期
GitHubにpushすると、自動的にVercelが新しいデプロイを開始します。

---

## サポート

問題が発生した場合：
1. Vercel ダッシュボードのデプロイログを確認
2. GitHub Issues で報告

**デプロイ完了後のURL共有**: ランディングページのURLをGreenMicのREADMEに追加してください。
