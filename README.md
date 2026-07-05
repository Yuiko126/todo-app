# Modern Todo App

A full-stack Todo application built with Next.js 16 (App Router), Prisma, and SQLite.

## 🚀 ローカル開発の始め方

1. 依存関係のインストール
   ```bash
   npm install
   ```

2. データベースのセットアップ
   ```bash
   npx prisma db push
   ```

3. 開発サーバーの起動
   ```bash
   npm run dev
   ```
   ブラウザで `http://localhost:3000` にアクセスしてください。

## ⚙️ CI/CD (GitHub Actions)

このリポジトリには `.github/workflows/ci.yml` が含まれており、GitHubの `main` ブランチへの Push または Pull Request ごとに以下のパイプラインが自動実行されます。
- `npm ci` (依存関係のクリーンインストール)
- `npx tsc` (型チェック)
- `npm run lint` (静的コード解析)
- `npm run build` (ビルドテスト)

## ☁️ Vercel へのデプロイ準備 (無料枠)

Next.jsプロジェクトのため、GitHubリポジトリをVercelにインポートするだけで数分で無料デプロイが完了します。

**⚠️ サーバーレス環境（Vercel）とSQLiteに関する注意点**
本プロジェクトは学習・開発用として、ファイルベースの「SQLite (`dev.db`)」を採用しています。
Vercelは「サーバーレス環境」であり、実行ごとに関数コンテナがリセットされるため、Vercel上にデプロイされたSQLiteデータベースにTodoを追加しても、時間が経つとデータがリセットされてしまいます。

**✅ 本番運用向けのステップアップ (無料)**
データを永続化したい場合、アーキテクチャの次のステップとして **Vercel Postgres** への移行をおすすめします。
1. Vercelのダッシュボード「Storage」からPostgresデータベースを無料で作成。
2. `prisma/schema.prisma` の `provider` を `"sqlite"` から `"postgresql"` に変更。
3. 発行されたURLを環境変数 `DATABASE_URL` に設定。
