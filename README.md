# VitalLog - 健康管理アプリ

体重、食事、運動、睡眠、水分を一元管理する健康トラッキングアプリです。

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38bdf8)

## 機能

### 体重管理
- 体重・体脂肪率の記録
- BMI自動計算・カテゴリ表示
- 体重トレンドグラフ（折れ線）
- 体脂肪率推移グラフ（エリア）
- 目標体重の設定と表示

### 食事記録
- 朝食・昼食・夕食・間食のカテゴリ分け
- カロリー・タンパク質・脂質・炭水化物の記録
- 1日のカロリー進捗バー
- 週間カロリーグラフ（棒グラフ）
- 栄養バランス円グラフ

### 運動記録
- 10種類以上の運動カテゴリ
- 消費カロリー自動概算
- 週間運動グラフ
- 連続運動日数（ストリーク）カウンター
- 週間運動目標の設定

### 睡眠記録
- 就寝・起床時間の記録
- 睡眠の質（5段階）評価
- 睡眠時間自動計算
- 週間睡眠グラフ
- 目標睡眠時間の設定

### 水分記録
- ワンタップクイック記録（コップ/ペットボトル/マグカップ）
- 円形プログレスバー
- 1日の摂取量グラフ
- 目標水分量の設定

### ダッシュボード
- 総合ヘルススコア（0-100点）
- 週間オーバービューグラフ
- 実績バッジシステム（12種類）
- 各指標のサマリーカード

### その他
- ダークモード対応（ライト/ダーク/システム）
- モバイルファーストレスポンシブデザイン
- データエクスポート/インポート（JSON）
- データリセット機能
- Supabase認証（メール/パスワード）
- Row Level Security によるデータ保護

## 技術スタック

- **Next.js 16** (App Router)
- **TypeScript 5**
- **Tailwind CSS 4**
- **Recharts 3** (グラフ表示)
- **Lucide React** (アイコン)
- **Supabase** (認証 & データベース)
- **Vercel** (デプロイ)

## セットアップ

### ローカル開発（localStorageモード）

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) でアプリを開きます。
Supabaseの設定なしでもlocalStorageで動作します。

### Supabase連携（オプション）

1. [supabase.com](https://supabase.com) でプロジェクト作成
2. SQL Editorで `supabase/schema.sql` を実行
3. `.env.local` を作成:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

詳細は `supabase/SETUP.md` を参照してください。

### Vercelデプロイ

```bash
npm run build    # プロダクションビルド確認
```

Vercelにデプロイ後、環境変数にSupabaseの値を設定してください。

## 開発コマンド

```bash
npm run dev      # 開発サーバー起動
npm run build    # プロダクションビルド
npm run start    # プロダクションサーバー起動
npm run lint     # ESLint チェック
```

## ディレクトリ構成

```
vitallog/
├── app/                  # Next.js App Router ページ
│   ├── weight/           # 体重管理
│   ├── meals/            # 食事記録
│   ├── exercise/         # 運動記録
│   ├── sleep/            # 睡眠記録
│   ├── water/            # 水分記録
│   ├── dashboard/        # ダッシュボード
│   ├── settings/         # 設定
│   ├── login/            # ログイン
│   ├── signup/           # サインアップ
│   └── auth/callback/    # OAuth コールバック
├── components/
│   ├── ui/               # 汎用UIコンポーネント
│   ├── layout/           # レイアウト（Header, Sidebar, BottomNav）
│   ├── weight/           # 体重関連コンポーネント
│   ├── meals/            # 食事関連コンポーネント
│   ├── exercise/         # 運動関連コンポーネント
│   ├── sleep/            # 睡眠関連コンポーネント
│   ├── water/            # 水分関連コンポーネント
│   └── dashboard/        # ダッシュボード関連コンポーネント
├── lib/                  # ユーティリティ・データ操作
├── types/                # TypeScript 型定義
└── supabase/             # Supabase スキーマ・セットアップガイド
```

## ライセンス

MIT
