
# React + TypeScript + Vite + ESLint + Prettier

このプロジェクトは **React (TypeScript) + Vite** をベースに、  
**ESLint + Prettier** を統合したフロントエンド開発環境です。

保存時に自動でコード品質チェックとフォーマットを実行できるよう設定されています。

---

## 📦 セットアップ

### 1. リポジトリをクローン
```bash
git clone <リポジトリURL>
cd <プロジェクト名>
````

### 2. 依存関係のインストール

```bash
npm install
```

### 3. 開発サーバー起動

```bash
npm run dev
```

---

## 🛠 使用技術

* [React](https://react.dev/) + TypeScript
* [Vite](https://vitejs.dev/) – 高速ビルドと HMR
* [ESLint](https://eslint.org/) – コード品質チェック
* [Prettier](https://prettier.io/) – コードフォーマット
* [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks) – Hooks の安全チェック
* [eslint-plugin-react-refresh](https://www.npmjs.com/package/eslint-plugin-react-refresh) – Vite Fast Refresh 安定化
* [typescript-eslint](https://typescript-eslint.io/) – TypeScript 向けルール
* [eslint-plugin-prettier](https://github.com/prettier/eslint-plugin-prettier) – Prettier 統合

---

## 📂 ディレクトリ構成

```bash
project-root/
├── src/                # ソースコード
│   ├── main.tsx        # エントリーポイント
│   └── App.tsx         # ルートコンポーネント
├── public/             # 静的ファイル
├── eslint.config.js    # ESLint + Prettier 設定
├── tsconfig.json       # TypeScript 設定
├── vite.config.ts      # Vite 設定
├── .vscode/settings.json
└── package.json
```

---

## 🔍 Lint & Format

### ESLint 実行

```bash
npm run lint
```

### 自動修正付き

```bash
npm run lint:fix
```

### Prettier 単独実行

```bash
npm run format
```

---

## ⚙️ VSCode 連携

`.vscode/settings.json` を追加すると保存時フォーマットが有効になります。

```json
{
  "eslint.enable": true,
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll": "always",
    "source.fixAll.eslint": "always"
  }
}
```

---

## 📝 ESLint 設定の拡張ポイント

`eslint.config.js` は **プロジェクト全体のコード品質とフォーマットを統一** する中心ファイルです。

### Type-aware ルールの有効化例

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      ...tseslint.configs.recommendedTypeChecked,
      // またはより厳格な
      // ...tseslint.configs.strictTypeChecked,
      // スタイリング系ルールも追加可能
      // ...tseslint.configs.stylisticTypeChecked
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

### React 専用ルール追加例

```js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      reactX.configs['recommended-typescript'],
      reactDom.configs.recommended
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

---

## 🚀 今後の拡張予定

* React Router 導入
* 状態管理ライブラリ（Redux / Zustand など）の導入
* Storybook や Vitest の導入
* ESLint / Prettier ルールのプロジェクト別カスタマイズ

---
