interface Feature {
  name: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  actors?: string[];
}

interface FunctionalTemplateArgs {
  projectName: string;
  features: Feature[];
  requirementSpec: string;
}

/**
 * 機能仕様書のテンプレートを生成
 */
export function generateFunctionalTemplate(args: FunctionalTemplateArgs): string {
  const { projectName, features, requirementSpec } = args;

  const currentDate = new Date().toISOString().split('T')[0];

  // 優先度別に機能を分類
  const highPriorityFeatures = features.filter(f => f.priority === 'high');
  const mediumPriorityFeatures = features.filter(f => f.priority === 'medium');
  const lowPriorityFeatures = features.filter(f => f.priority === 'low');

  let spec = `# 機能仕様書: ${projectName}

**作成日**: ${currentDate}
**バージョン**: 1.0.0

---

## 1. 概要

### 1.1 ドキュメントの目的
本ドキュメントは、${projectName}における各機能の詳細仕様を定義します。

### 1.2 対象読者
- 開発チーム
- QAチーム
- プロジェクトマネージャー
- システムアーキテクト

---

## 2. 機能一覧

### 2.1 優先度別機能リスト

#### 高優先度 (High Priority)
`;

  if (highPriorityFeatures.length > 0) {
    highPriorityFeatures.forEach((feature, index) => {
      spec += `${index + 1}. **${feature.name}**: ${feature.description}\n`;
    });
  } else {
    spec += `- なし\n`;
  }

  spec += `
#### 中優先度 (Medium Priority)
`;

  if (mediumPriorityFeatures.length > 0) {
    mediumPriorityFeatures.forEach((feature, index) => {
      spec += `${index + 1}. **${feature.name}**: ${feature.description}\n`;
    });
  } else {
    spec += `- なし\n`;
  }

  spec += `
#### 低優先度 (Low Priority)
`;

  if (lowPriorityFeatures.length > 0) {
    lowPriorityFeatures.forEach((feature, index) => {
      spec += `${index + 1}. **${feature.name}**: ${feature.description}\n`;
    });
  } else {
    spec += `- なし\n`;
  }

  spec += `
---

## 3. 詳細機能仕様

`;

  // 各機能の詳細仕様
  features.forEach((feature, index) => {
    const priorityLabel = {
      high: '高',
      medium: '中',
      low: '低',
    }[feature.priority];

    spec += `### 3.${index + 1} ${feature.name}

#### 基本情報
- **機能ID**: F-${String(index + 1).padStart(3, '0')}
- **優先度**: ${priorityLabel}
- **説明**: ${feature.description}
`;

    if (feature.actors && feature.actors.length > 0) {
      spec += `- **関係者**: ${feature.actors.join(', ')}\n`;
    }

    spec += `
#### ユースケース

**UC-${String(index + 1).padStart(3, '0')}: ${feature.name}の利用**

- **アクター**: `;

    if (feature.actors && feature.actors.length > 0) {
      spec += feature.actors.join(', ');
    } else {
      spec += 'ユーザー';
    }

    spec += `
- **事前条件**:
  - ユーザーがログインしている
  - （追加の事前条件を記載）

- **基本フロー**:
  1. ユーザーが${feature.name}機能にアクセスする
  2. システムが利用可能なオプションを表示する
  3. ユーザーが必要な操作を実行する
  4. システムが処理を完了し、結果を表示する

- **代替フロー**:
  - **AF-1**: エラーが発生した場合
    - システムがエラーメッセージを表示
    - ユーザーは操作を再試行できる

- **事後条件**:
  - ${feature.name}の処理が正常に完了している
  - データが適切に保存されている

#### 画面仕様

##### 画面構成
- **画面名**: ${feature.name}画面
- **画面ID**: SCR-${String(index + 1).padStart(3, '0')}
- **アクセス方法**: （メニューパス、URL等を記載）

##### 画面要素
| 要素名 | タイプ | 必須 | 説明 |
|--------|--------|------|------|
| （要素名） | （テキスト/ボタン/等） | ○/× | （説明） |

##### 操作仕様
1. **（操作名）**
   - トリガー: （ボタンクリック等）
   - 処理: （実行される処理）
   - 結果: （画面遷移、表示変更等）

#### データ仕様

##### 入力データ
| 項目名 | データ型 | 必須 | 制約 | 説明 |
|--------|----------|------|------|------|
| （項目名） | （型） | ○/× | （制約） | （説明） |

##### 出力データ
| 項目名 | データ型 | 説明 |
|--------|----------|------|
| （項目名） | （型） | （説明） |

#### ビジネスルール
1. （ビジネスルール1）
2. （ビジネスルール2）

#### エラー処理
| エラーコード | エラーメッセージ | 対処方法 |
|--------------|------------------|----------|
| E-${String(index + 1).padStart(3, '0')}-001 | （エラーメッセージ） | （対処方法） |

#### 非機能要件
- **性能**: 処理時間は5秒以内
- **セキュリティ**: 適切な認証・認可を実施
- **アクセシビリティ**: WCAG 2.1 Level AA準拠

---

`;
  });

  spec += `## 4. インターフェース仕様

### 4.1 API仕様
（API仕様書を参照、または詳細を記載）

### 4.2 外部システム連携
| 連携先 | 連携方法 | データ形式 | 説明 |
|--------|----------|------------|------|
| （システム名） | （REST API等） | （JSON等） | （説明） |

---

## 5. データモデル

### 5.1 主要エンティティ
（ER図またはエンティティの説明を記載）

### 5.2 データフロー
（データの流れを記載）

---

## 6. セキュリティ仕様

### 6.1 認証
- 認証方式: （OAuth 2.0、JWT等）
- セッション管理: （セッション管理方法）

### 6.2 認可
- 権限モデル: （RBAC、ABAC等）
- アクセス制御: （アクセス制御方法）

### 6.3 データ保護
- 暗号化: （暗号化方式）
- 個人情報保護: （保護方法）

---

## 7. テスト要件

### 7.1 テスト範囲
- 単体テスト
- 統合テスト
- システムテスト
- ユーザー受け入れテスト (UAT)

### 7.2 テストケース概要
`;

  features.forEach((feature, index) => {
    spec += `
#### ${feature.name}のテストケース
- **TC-${String(index + 1).padStart(3, '0')}-001**: 正常系テスト
- **TC-${String(index + 1).padStart(3, '0')}-002**: 異常系テスト（バリデーションエラー）
- **TC-${String(index + 1).padStart(3, '0')}-003**: 異常系テスト（システムエラー）
`;
  });

  spec += `
---

## 8. 運用要件

### 8.1 監視
- （監視項目を記載）

### 8.2 ログ
- （ログ出力要件を記載）

### 8.3 バックアップ
- （バックアップ要件を記載）

---

## 9. 制限事項・既知の問題

### 9.1 制限事項
1. （制限事項1）
2. （制限事項2）

### 9.2 既知の問題
- 現時点ではなし

---

## 10. 今後の拡張予定

1. （将来的に追加予定の機能1）
2. （将来的に追加予定の機能2）

---

## 付録

### A. 画面遷移図
（画面遷移図を記載）

### B. 用語集
- （プロジェクト固有の用語を定義）

### C. 参考資料
`;

  if (requirementSpec) {
    spec += `- 要件定義書（提供済み）\n`;
  }

  spec += `- （その他の参考資料）

---

**注意事項**:
- この機能仕様書は自動生成されたテンプレートです
- プロジェクトの実情に合わせて内容を詳細化してください
- 特に画面仕様、データ仕様、テストケースは具体的に記述してください
- 実装前に関係者全員でレビューを実施してください
`;

  return spec;
}
