/**
 * デザイン原則
 * Figma的なモダンでプロフェッショナルなUIを推奨
 */

export const DESIGN_PRINCIPLES = `# デザイン原則：Figma的UIの実装

## UI/UXの方向性

**❌ Claude的なシンプルすぎるUI**
- 機能的だが味気ない
- テキストベース
- 最小限すぎる

**✅ Figma的なモダンUI**
- プロフェッショナル
- 視覚的に洗練
- ミニマルだが美しい
- インタラクティブ
- 細部へのこだわり

---

## Figma的UIの特徴

### 1. **洗練されたタイポグラフィ**

\`\`\`css
/* Figmaスタイル */
font-family: 'Inter', 'SF Pro', -apple-system, system-ui, sans-serif;

/* 階層的なフォントサイズ */
H1: 32px (bold)
H2: 24px (semibold)
H3: 18px (medium)
Body: 14px (regular)
Caption: 12px (regular)

/* 適切な行間 */
line-height: 1.5-1.6
letter-spacing: -0.01em (タイトル), 0 (本文)
\`\`\`

---

### 2. **統一されたカラーシステム**

\`\`\`typescript
// Figmaスタイルのカラーパレット
const colors = {
  // メインカラー（ブランド）
  primary: {
    50: '#f0f4ff',
    100: '#e0e9ff',
    500: '#3b82f6',  // メイン
    600: '#2563eb',
    900: '#1e3a8a',
  },

  // グレースケール（重要）
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    500: '#6b7280',
    700: '#374151',
    900: '#111827',
  },

  // セマンティックカラー
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
};
\`\`\`

---

### 3. **適切なスペーシング**

\`\`\`css
/* 8pxベースのスペーシングシステム */
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;

/* 一貫した余白 */
padding: var(--space-4);
gap: var(--space-3);
\`\`\`

---

### 4. **細やかなシャドウとボーダー**

\`\`\`css
/* Figmaスタイルのシャドウ */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

/* 繊細なボーダー */
border: 1px solid rgba(0, 0, 0, 0.06);
border-radius: 8px; /* 控えめな角丸 */
\`\`\`

---

### 5. **滑らかなアニメーション**

\`\`\`css
/* マイクロインタラクション */
transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

/* ホバー時の変化 */
button:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

/* フェードイン */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}
\`\`\`

---

### 6. **アイコンの効果的使用**

\`\`\`tsx
// Lucide React、Heroicons等のモダンアイコン
import { Plus, Search, Settings, User } from 'lucide-react';

// 適切なサイズ
<Plus size={16} /> // 小
<Search size={20} /> // 中
<Settings size={24} /> // 大

// 一貫したstroke-width（通常1.5-2）
\`\`\`

---

## コンポーネント設計例

### ボタン（Figmaスタイル）

\`\`\`tsx
// Primary Button
<button className="
  px-4 py-2.5
  bg-blue-500 hover:bg-blue-600
  text-white font-medium text-sm
  rounded-lg
  shadow-sm hover:shadow-md
  transition-all duration-200
  active:scale-[0.98]
">
  Create Project
</button>

// Secondary Button
<button className="
  px-4 py-2.5
  bg-white hover:bg-gray-50
  text-gray-700 font-medium text-sm
  border border-gray-200
  rounded-lg
  shadow-sm
  transition-all duration-200
">
  Cancel
</button>
\`\`\`

---

### カード（Figmaスタイル）

\`\`\`tsx
<div className="
  p-6
  bg-white
  border border-gray-100
  rounded-xl
  shadow-sm hover:shadow-md
  transition-shadow duration-200
">
  <h3 className="text-lg font-semibold text-gray-900 mb-2">
    Project Name
  </h3>
  <p className="text-sm text-gray-600 leading-relaxed">
    Description text with proper line height and color
  </p>
</div>
\`\`\`

---

### インプット（Figmaスタイル）

\`\`\`tsx
<div className="space-y-2">
  <label className="text-sm font-medium text-gray-700">
    Project Name
  </label>
  <input
    type="text"
    className="
      w-full px-3 py-2
      bg-white
      border border-gray-200
      rounded-lg
      text-sm text-gray-900
      placeholder:text-gray-400
      focus:outline-none
      focus:ring-2 focus:ring-blue-500 focus:border-transparent
      transition-all duration-200
    "
    placeholder="Enter project name"
  />
</div>
\`\`\`

---

## レイアウトパターン

### サイドバー + メインコンテンツ

\`\`\`tsx
<div className="flex h-screen bg-gray-50">
  {/* Sidebar */}
  <aside className="w-64 bg-white border-r border-gray-200">
    <div className="p-4">
      <h2 className="text-sm font-semibold text-gray-900">
        Projects
      </h2>
    </div>
  </aside>

  {/* Main Content */}
  <main className="flex-1 overflow-auto">
    <div className="max-w-5xl mx-auto px-8 py-6">
      {/* コンテンツ */}
    </div>
  </main>
</div>
\`\`\`

---

## ダークモード対応

\`\`\`css
/* システムカラーの活用 */
@media (prefers-color-scheme: dark) {
  :root {
    --bg-primary: #0f1419;
    --bg-secondary: #1a1f28;
    --text-primary: #e7e9ea;
    --text-secondary: #8b98a5;
    --border: rgba(255, 255, 255, 0.1);
  }
}
\`\`\`

---

## 推奨技術スタック

### React/Next.js
\`\`\`
shadcn/ui - Figmaライクなコンポーネント
Tailwind CSS - ユーティリティファースト
Lucide React - モダンアイコン
Framer Motion - 滑らかなアニメーション
\`\`\`

### Vue/Nuxt
\`\`\`
Radix Vue - ヘッドレスコンポーネント
UnoCSS - アトミックCSS
Iconify - アイコン
VueUse - ユーティリティ
\`\`\`

---

## 避けるべきこと

❌ **過度な装飾**
- グラデーション多用
- 派手なエフェクト
- 古いスキューモーフィズム

❌ **不統一**
- バラバラなスペーシング
- 複数のフォントファミリー
- 一貫性のないカラー

❌ **アクセシビリティ無視**
- コントラスト比不足
- フォーカス状態なし
- キーボード操作不可

---

## チェックリスト

### デザイン設計時
- [ ] カラーシステムを定義したか？
- [ ] タイポグラフィスケールを設定したか？
- [ ] スペーシングシステムを決めたか？
- [ ] アイコンセットを選んだか？

### 実装時
- [ ] 一貫したスペーシングを使っているか？
- [ ] ホバー・フォーカス状態を実装したか？
- [ ] アニメーションは滑らかか？
- [ ] レスポンシブ対応したか？

### リリース前
- [ ] ダークモード対応したか？
- [ ] アクセシビリティチェックしたか？
- [ ] 各デバイスで確認したか？

---

## 参考デザイン

### 模範とすべきプロダクト
- Figma（本家）
- Linear（プロジェクト管理）
- Vercel Dashboard
- Raycast（ランチャー）
- Arc Browser

### 使用を推奨するデザインシステム
- Tailwind UI
- shadcn/ui
- Radix UI
- Mantine
- Chakra UI

---

このガイドに従うことで、Figma的な洗練されたUIを実現できます。
Claude的なシンプルすぎるUIではなく、プロフェッショナルで美しいアプリを作りましょう。
`;
