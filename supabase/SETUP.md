# Supabase セットアップガイド

## 1. Supabaseプロジェクト作成

1. [supabase.com](https://supabase.com) でアカウント作成
2. 「New Project」でプロジェクト作成
3. プロジェクト名: `vitallog`
4. パスワードを設定（メモしておく）
5. リージョン: Northeast Asia (Tokyo)

## 2. データベーステーブル作成

1. Supabaseダッシュボード → SQL Editor
2. `schema.sql` の内容をコピー＆ペースト
3. 「Run」をクリック

## 3. 環境変数の設定

1. Supabaseダッシュボード → Settings → API
2. 以下の値をコピー:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. `.env.local` を作成:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

## 4. 認証設定

1. Authentication → Providers
2. Email を有効化（デフォルトで有効）
3. Authentication → URL Configuration
4. Site URL: `http://localhost:3000`（開発時）
5. Redirect URLs: `http://localhost:3000/auth/callback`

## 5. Vercelデプロイ時

Vercelの環境変数に同じ値を設定:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
