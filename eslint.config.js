/*
eslint.config.js
================
目的:
- ESLint + Prettier を統合し、保存時に自動でコード品質とフォーマットを統一する
- React + TypeScript + Vite 環境に最適化

構成:
- JS/TS の基本ルール
- React Hooks の安全チェック
- Vite + React Refresh の安定化
- Prettier によるフォーマット統一
*/


// ESLint の公式推奨ルールセット（JS 用）
import js from '@eslint/js'

// ブラウザや Node.js で使えるグローバル変数一覧
// 例: window, document などを未定義エラーにしないため
import globals from 'globals'

// React Hooks 専用の ESLint プラグイン
// useEffect の依存配列チェックなどを自動でしてくれる
import reactHooks from 'eslint-plugin-react-hooks'

// Vite 環境での React Fast Refresh 用ルール
// 不要な副作用や更新不具合を防ぐ
import reactRefresh from 'eslint-plugin-react-refresh'

// TypeScript 専用の ESLint 設定やルールをまとめたもの
import tseslint from 'typescript-eslint'

// Prettier を ESLint に統合するためのプラグイン
// フォーマット系のルールを ESLint で検出＆修正できる
import prettier from 'eslint-plugin-prettier'

// ESLint v9 (Flat Config) のユーティリティ
// 無視するファイルやディレクトリを設定できる
import { globalIgnores } from 'eslint/config'

// Flat Config 形式で設定をエクスポート
export default tseslint.config([
  // dist ディレクトリを ESLint のチェック対象から除外
  // ⚠️ プロジェクトに応じて build, coverage なども追加推奨
  globalIgnores(['dist']),
  {
    // 対象ファイル: TS / TSX（React コンポーネント含む）
    // ⚠️ Node.js サーバーコードなども lint するなら js/mjs/cjs も追加
    files: ['**/*.{ts,tsx}'],

    // 推奨ルールセットの読み込み
    extends: [
      js.configs.recommended,                   // JS の基本ルール
      tseslint.configs.recommended,             // TS 用の基本ルール
      reactHooks.configs['recommended-latest'], // React Hooks 最適化ルール
      reactRefresh.configs.vite,                // Vite + React Refresh 用ルール
      'plugin:prettier/recommended',            // Prettier と競合するルールを無効化し Prettier を優先
    ],

    // 利用するプラグイン
    plugins: {
      prettier, // Prettier を ESLint 内で有効化
    },

    // JavaScript の仕様やグローバル変数の設定
    languageOptions: {
      ecmaVersion: 2020,        // 最新 ECMAScript (ES11) を許可
      globals: globals.browser, // ブラウザ環境のグローバル変数を有効化
      // ⚠️ Node.js を対象にするなら globals.node も追加
    },

    // 独自ルール設定
    rules: {
      // Prettier のフォーマットルールを ESLint でチェック
      // ⚠️ チーム方針に合わせて singleQuote/semi など調整
      'prettier/prettier': [
        'error', // 違反があればエラーにする
        {
          singleQuote: true,  // 文字列はシングルクォート
          semi: true,         // 文末にセミコロン
          endOfLine: 'auto',  // 改行コードは環境に合わせる
        },
      ],
    },
  },
])
