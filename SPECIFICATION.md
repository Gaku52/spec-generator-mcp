# 仕様書生成MCPサーバー - 実装計画

## プロジェクト概要

Claude Code向けのMCPサーバーで、仕様書を高速かつ並列に生成するためのツールを提供します。

## 実装予定の機能

### 優先度1: 明日実装

#### 1. 要件定義書生成 (Requirement Specification Generator)

**ツール名**: `generate_requirement_spec`

**機能**:
- プロジェクト名、目的、背景から要件定義書を自動生成
- ステークホルダー分析
- 機能要件・非機能要件の抽出
- 成功基準の定義

**入力パラメータ**:
```typescript
{
  projectName: string;        // プロジェクト名
  purpose: string;            // プロジェクトの目的
  background?: string;        // 背景情報
  targetUsers?: string[];     // 対象ユーザー
  constraints?: string[];     // 制約条件
}
```

**出力形式**:
- Markdown形式の要件定義書
- 以下のセクションを含む:
  - プロジェクト概要
  - 目的と背景
  - ステークホルダー
  - 機能要件
  - 非機能要件
  - 制約事項
  - 成功基準

#### 2. 機能仕様書生成 (Functional Specification Generator)

**ツール名**: `generate_functional_spec`

**機能**:
- 機能一覧から詳細な機能仕様書を生成
- ユースケース図の記述
- 画面遷移図の記述
- データフロー図の記述

**入力パラメータ**:
```typescript
{
  projectName: string;
  features: Array<{
    name: string;             // 機能名
    description: string;      // 機能説明
    priority: 'high' | 'medium' | 'low';
    actors?: string[];        // 関係者
  }>;
  requirementSpec?: string;   // 要件定義書(オプション)
}
```

**出力形式**:
- Markdown形式の機能仕様書
- 以下のセクションを含む:
  - 機能一覧
  - 各機能の詳細仕様
  - ユースケース
  - 画面仕様
  - データ仕様
  - インターフェース仕様

### 優先度2: 将来実装予定

3. **API仕様書生成** (`generate_api_spec`)
   - RESTful API設計
   - エンドポイント定義
   - リクエスト/レスポンス形式
   - 認証・認可方式

4. **データベース設計書生成** (`generate_database_design`)
   - ER図の記述
   - テーブル定義
   - インデックス設計
   - データ移行計画

5. **テスト仕様書生成** (`generate_test_spec`)
   - テストケース一覧
   - テストシナリオ
   - 期待結果の定義

## 技術スタック

- **言語**: TypeScript
- **SDK**: @modelcontextprotocol/sdk
- **通信**: stdio transport
- **フォーマット**: Markdown

## アーキテクチャ

```
spec-generator-mcp/
├── src/
│   ├── index.ts              # MCPサーバーのエントリーポイント
│   ├── tools/
│   │   ├── requirementSpec.ts   # 要件定義書生成
│   │   ├── functionalSpec.ts    # 機能仕様書生成
│   │   ├── apiSpec.ts           # API仕様書生成(将来)
│   │   ├── databaseDesign.ts    # DB設計書生成(将来)
│   │   └── testSpec.ts          # テスト仕様書生成(将来)
│   ├── templates/
│   │   ├── requirement.ts       # 要件定義書テンプレート
│   │   ├── functional.ts        # 機能仕様書テンプレート
│   │   └── ...
│   └── utils/
│       ├── markdown.ts          # Markdown生成ユーティリティ
│       └── validator.ts         # 入力検証
├── package.json
├── tsconfig.json
├── README.md
└── SPECIFICATION.md
```

## Claude Code連携

### 設定方法

`claude_desktop_config.json`に以下を追加:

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

### 使用例

```
Claude Codeでの使用:

1. 要件定義書生成:
「新しいEコマースプロジェクトの要件定義書を生成してください」

2. 機能仕様書生成:
「ユーザー認証、商品管理、カート機能の機能仕様書を生成してください」

3. 並列生成:
「要件定義書と機能仕様書を並列で生成してください」
```

## 開発スケジュール

### Day 1 (明日)
- [x] リポジトリ作成
- [ ] 基本的なMCPサーバー実装
- [ ] 要件定義書生成ツール実装
- [ ] 機能仕様書生成ツール実装
- [ ] ローカルテスト
- [ ] Claude Codeとの連携テスト

### Day 2-3
- 実運用でのフィードバック収集
- テンプレートの改善
- エラーハンドリング強化

### 将来
- API仕様書生成
- データベース設計書生成
- テスト仕様書生成

## 期待される効果

1. **生産性向上**: 仕様書作成時間を50-70%削減
2. **品質向上**: テンプレートベースで一貫性のある仕様書
3. **並列処理**: 複数の仕様書を同時生成
4. **柔軟性**: プロジェクトに応じてカスタマイズ可能

## 注意事項

- 生成された仕様書は必ず人間がレビューすること
- プロジェクト固有の要件は手動で追加・修正すること
- テンプレートは実運用を通じて継続的に改善すること

## ライセンス

MIT License
