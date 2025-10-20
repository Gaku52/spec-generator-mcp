# Spec Generator MCP Server

Claude Code用の仕様書生成MCPサーバーです。要件定義書と機能仕様書を高速かつ並列に生成できます。

## 機能

### 実装済み（v1.0.0）

1. **要件定義書生成** (`generate_requirement_spec`)
   - プロジェクト概要、目的、背景から詳細な要件定義書を自動生成
   - 機能要件、非機能要件、制約事項、成功基準などを含む

2. **機能仕様書生成** (`generate_functional_spec`)
   - 機能一覧から詳細な機能仕様書を自動生成
   - ユースケース、画面仕様、データ仕様、テストケースなどを含む

### 将来実装予定

- API仕様書生成
- データベース設計書生成
- テスト仕様書生成

## セットアップ

### 1. 依存パッケージのインストール

```bash
cd C:\develop\spec-generator-mcp
npm install
```

### 2. ビルド

```bash
npm run build
```

### 3. Claude Code設定ファイルの編集

Windowsの場合: `%APPDATA%\Claude\claude_desktop_config.json`

以下を追加:

```json
{
  "mcpServers": {
    "spec-generator": {
      "command": "node",
      "args": ["C:\\develop\\spec-generator-mcp\\dist\\index.js"]
    }
  }
}
```

### 4. Claude Codeを再起動

設定を反映させるため、Claude Codeを再起動してください。

## 使用方法

### 要件定義書の生成

Claude Codeで以下のように依頼します：

```
新しいEコマースプロジェクトの要件定義書を生成してください。

プロジェクト名: オンライン書店システム
目的: 書籍のオンライン販売と顧客管理を実現する
対象ユーザー: 一般消費者、書店スタッフ、管理者
```

MCPサーバーが自動的に呼び出され、詳細な要件定義書が生成されます。

### 機能仕様書の生成

```
以下の機能の機能仕様書を生成してください：

プロジェクト名: オンライン書店システム

機能:
1. ユーザー認証 - ログイン/ログアウト機能 - 優先度: 高
2. 書籍検索 - キーワードやカテゴリで書籍を検索 - 優先度: 高
3. ショッピングカート - 書籍をカートに追加・削除 - 優先度: 高
4. 決済処理 - クレジットカード決済 - 優先度: 高
```

### 並列生成

複数の仕様書を同時に生成できます：

```
オンライン書店システムの要件定義書と機能仕様書を並列で生成してください
```

Claude Codeが自動的に複数のツールを並列実行します。

## 開発

### 開発モード（自動ビルド）

```bash
npm run dev
```

TypeScriptファイルの変更を監視し、自動的に再ビルドします。

### ディレクトリ構成

```
spec-generator-mcp/
├── src/
│   ├── index.ts              # MCPサーバーのエントリーポイント
│   ├── tools/
│   │   ├── requirementSpec.ts   # 要件定義書生成
│   │   └── functionalSpec.ts    # 機能仕様書生成
│   └── templates/
│       ├── requirement.ts       # 要件定義書テンプレート
│       └── functional.ts        # 機能仕様書テンプレート
├── dist/                     # ビルド出力先
├── package.json
├── tsconfig.json
├── README.md
└── SPECIFICATION.md          # 詳細な実装計画
```

## カスタマイズ

### テンプレートの編集

生成される仕様書のフォーマットをカスタマイズする場合：

1. `src/templates/requirement.ts` または `src/templates/functional.ts` を編集
2. `npm run build` で再ビルド
3. Claude Codeを再起動

### 新しいツールの追加

1. `src/tools/` に新しいツールファイルを作成
2. `src/templates/` に対応するテンプレートを作成
3. `src/index.ts` にツールを登録
4. ビルドして再起動

## トラブルシューティング

### MCPサーバーが認識されない

1. `claude_desktop_config.json` のパスが正しいか確認
2. `npm run build` が成功しているか確認
3. Claude Codeを完全に再起動

### エラーが発生する

1. `dist/index.js` が存在するか確認
2. Node.jsのバージョンを確認（推奨: v18以上）
3. エラーログを確認

### ログの確認方法

MCPサーバーのログは標準エラー出力に出力されます。
Claude Codeのデバッグモードで確認できます。

## ライセンス

MIT License

## 貢献

プルリクエストを歓迎します！

## 詳細な仕様

詳しい実装計画については [SPECIFICATION.md](./SPECIFICATION.md) を参照してください。

## サポート

問題が発生した場合は、GitHubのIssuesで報告してください。
