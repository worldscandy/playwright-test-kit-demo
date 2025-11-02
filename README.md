# 🎭 Playwright Test Kit Demo

[playwright-test-kit](https://github.com/worldscandy/playwright-test-kit)の実践デモサイト

20デバイス構成でのマルチデバイステストを実際に体験できます。

## ✨ 特徴

- 📱 **レスポンシブデザイン** - モバイル、タブレット、デスクトップに対応
- 🎨 **インタラクティブUI** - モーダル、ギャラリー、ハンバーガーメニュー
- 🧪 **包括的なテスト** - 機能テスト、ビジュアルリグレッションテスト、レスポンシブテスト
- 🚀 **シンプルな構成** - 依存関係なし、純粋なHTML/CSS/JavaScript

## 🚀 クイックスタート

### 初回セットアップ

このリポジトリは[playwright-test-kit](https://github.com/worldscandy/playwright-test-kit)をgitサブモジュールとして使用しています。

```bash
# リポジトリをクローン（サブモジュール含む）
git clone --recurse-submodules git@github.com:worldscandy/playwright-test-kit-demo.git

# または、既にクローン済みの場合
git submodule update --init --recursive
```

### 方法1: Docker（推奨）

Dockerを使えば、ローカル環境にNode.jsやPlaywrightをインストールする必要はありません。

```bash
# デモサイトを起動
docker-compose up -d demo-site

# ブラウザで http://localhost:5175 を開く

# テストを実行
docker-compose run --rm playwright-test

# テストレポートをブラウザで表示
docker-compose --profile test up playwright-report
# ブラウザで http://localhost:9325 を開く
```

**注**: このリポジトリには既にテスト実行済みのレポート(`playwright-report/`)とスナップショット(`tests/*-snapshots/`)が含まれています。テストを実行しなくても、レポートサーバーを起動するだけで結果を確認できます。

```bash
# テスト実行済みレポートを表示（テスト実行不要）
docker-compose --profile test up playwright-report
# ブラウザで http://localhost:9325 を開く
```

### 方法2: ローカル環境

```bash
# 1. 依存関係のインストール
npm install

# 2. 開発サーバーの起動
npm run dev
# ブラウザで http://localhost:5175 を開く

# 3. テストの実行
npm test                # 全テスト実行
npm run test:headed     # ブラウザ表示
npm run test:ui         # UIモード
npm run test:report     # レポート表示（http://localhost:9323 で開く）
```

**注**: このリポジトリには既にテスト実行済みのレポートが含まれています。テストを実行しなくても、`npm run test:report`でレポートを確認できます。
```

## 📁 プロジェクト構成

```
playwright-test-kit-demo/
├── index.html              # デモサイト（レスポンシブ対応）
├── playwright.config.ts    # Playwright設定（20デバイス構成）
├── package.json
├── tests/
│   ├── test-helpers.ts     # ヘルパー関数
│   └── demo.spec.ts        # デモテスト
└── README.md
```

## 🧪 テストケース

### 基本機能テスト（5テスト × 20デバイス = 100ケース）

1. **ページ表示テスト** - タイトル、ヘッダー、ロゴの表示確認
2. **ナビゲーションテスト** - モバイル/デスクトップでの表示切り替え
3. **フィーチャーカード表示テスト** - 3つのカードが正しく表示
4. **モーダル動作テスト** - 開く/閉じる動作の確認
5. **ギャラリー動作テスト** - スライド切り替えの確認

### ビジュアルリグレッションテスト（2テスト × 20デバイス = 40ケース）

1. **トップページスナップショット** - 各デバイスでの表示確認
2. **モーダル表示スナップショット** - モーダル開いた状態の確認

### レスポンシブデザインテスト（2テスト × 20デバイス = 40ケース）

1. **レイアウトテスト** - ビューポートサイズに応じた適切なレイアウト
2. **テキスト可読性テスト** - コンテンツの読みやすさ確認

**合計: 180テストケース**

## 📱 テスト対象デバイス

playwright-test-kitの20デバイス構成でテスト:

### モバイル（10デバイス）
- Small Mobile (320px)
- iPhone 12 mini (360px)
- Galaxy S24 (360px)
- iPhone SE (375px)
- iPhone 13 (390px) ⭐
- iPhone 15 Pro (393px)
- Pixel 5 (393px)
- Galaxy S23 Ultra (412px)
- iPhone XR (414px)
- iPhone 14 Pro Max (430px)

### タブレット（4デバイス）
- iPad Mini (768px)
- iPad 10.2" (810px)
- iPad Pro 11" (834px)
- iPad landscape (1024px)

### デスクトップ（6デバイス）
- Browser Half (960px)
- Laptop (1280px)
- Browser Half 2K (1280px)
- Laptop (1440px)
- Desktop (1920px)
- Desktop 2K (2560px)

## 🎨 デモサイトの機能

### レスポンシブナビゲーション
- **デスクトップ**: 横並びナビゲーション
- **モバイル**: ハンバーガーメニュー

### インタラクティブ要素
- **モーダルダイアログ**: ボタンクリックで表示/非表示
- **画像ギャラリー**: 自動スライドとドットナビゲーション
- **ホバーエフェクト**: カードのホバーアニメーション

### レスポンシブグリッド
- **モバイル**: 1カラム
- **タブレット**: 2カラム
- **デスクトップ**: 3カラム

## 🔗 関連リンク

- [playwright-test-kit](https://github.com/worldscandy/playwright-test-kit) - 本体ツールキット
- [Playwright Documentation](https://playwright.dev/) - Playwright公式ドキュメント

## 📄 ライセンス

MIT License

---

Made with ❤️ using [playwright-test-kit](https://github.com/worldscandy/playwright-test-kit)
