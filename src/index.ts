#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
  ListPromptsRequestSchema,
  GetPromptRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { generateRequirementSpec } from './tools/requirementSpec.js';
import { generateFunctionalSpec } from './tools/functionalSpec.js';
import { FOUR_DIMENSIONS_GUIDE } from './resources/fourDimensions.js';
import { SIMPLICITY_PRINCIPLES } from './resources/simplicityPrinciples.js';
import { DESIGN_PRINCIPLES } from './resources/designPrinciples.js';

/**
 * Evolution MCP Server
 * 4次元（実存性・歴史性・関係性・非合理性）とシンプルさを込めた
 * 人が使い続けたくなるアプリケーションを生成する
 */
class SpecGeneratorServer {
  private server: Server;

  constructor() {
    this.server = new Server(
      {
        name: 'evolution-mcp',
        version: '2.0.0',
      },
      {
        capabilities: {
          tools: {},
          resources: {},
          prompts: {},
        },
      }
    );

    this.setupHandlers();
  }

  private setupHandlers(): void {
    // Resources: 4次元・シンプルさ・デザインの原則を提供
    this.server.setRequestHandler(ListResourcesRequestSchema, async () => ({
      resources: [
        {
          uri: 'evolution://principles/four-dimensions',
          name: '4次元の原則',
          description: '実存性・歴史性・関係性・非合理性：人が使い続けたくなるアプリの本質',
          mimeType: 'text/markdown',
        },
        {
          uri: 'evolution://principles/simplicity',
          name: 'シンプルさの原則',
          description: '3-1-1ルール：機能を最小化し、本質的価値を最大化する',
          mimeType: 'text/markdown',
        },
        {
          uri: 'evolution://principles/design',
          name: 'デザイン原則',
          description: 'Figma的UIの実装：プロフェッショナルで美しいインターフェース（必須要件）',
          mimeType: 'text/markdown',
        },
      ],
    }));

    this.server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      const uri = request.params.uri;

      switch (uri) {
        case 'evolution://principles/four-dimensions':
          return {
            contents: [
              {
                uri,
                mimeType: 'text/markdown',
                text: FOUR_DIMENSIONS_GUIDE,
              },
            ],
          };

        case 'evolution://principles/simplicity':
          return {
            contents: [
              {
                uri,
                mimeType: 'text/markdown',
                text: SIMPLICITY_PRINCIPLES,
              },
            ],
          };

        case 'evolution://principles/design':
          return {
            contents: [
              {
                uri,
                mimeType: 'text/markdown',
                text: DESIGN_PRINCIPLES,
              },
            ],
          };

        default:
          throw new Error(`Unknown resource: ${uri}`);
      }
    });

    // Prompts: アプリ作成のための定型指示
    this.server.setRequestHandler(ListPromptsRequestSchema, async () => ({
      prompts: [
        {
          name: 'create_app',
          description: '4次元とシンプルさを込めた新しいアプリケーションを作成',
          arguments: [
            {
              name: 'concept',
              description: 'アプリの簡単なコンセプト（例：Todoアプリ、写真共有アプリ）',
              required: false,
            },
          ],
        },
      ],
    }));

    this.server.setRequestHandler(GetPromptRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      if (name === 'create_app') {
        const concept = args?.concept || 'ユーザーが求めるアプリ';

        return {
          messages: [
            {
              role: 'user',
              content: {
                type: 'text',
                text: `# ${concept}を作成

以下の原則を**必ず**適用してください：

## 1. 4次元の原則（evolution://principles/four-dimensions）
- 実存性：生きた体験から生まれる価値
- 歴史性：時間を生きた蓄積
- 関係性：他者との創発的相互作用
- 非合理性：論理を超えた人間の本質

**最低1次元を深く実装すること**

## 2. シンプルさの原則（evolution://principles/simplicity）
- 3-1-1ルール：コア機能1つ、必須サポート3つまで、Nice-to-have 1つまで
- 機能を増やすのではなく、既存機能に4次元を込める

## 3. デザイン原則（evolution://principles/design）【必須要件】
- Figma的なモダンでプロフェッショナルなUI
- Claude的なシンプルすぎるUIは避ける
- shadcn/ui、Tailwind CSS等を活用

## タスク

1. アイデアを分析し、どの4次元を重視するか決定
2. 3-1-1ルールに従って機能を絞る
3. Figma的UIを前提とした設計
4. 実装開始

**水面下でこれらの原則が自然に適用されるように進めてください。**
ユーザーは詳しく指示しなくても、素晴らしいアプリが出来上がることを期待しています。`,
              },
            },
          ],
        };
      }

      throw new Error(`Unknown prompt: ${name}`);
    });

    // 利用可能なツールのリストを返す
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: 'generate_requirement_spec',
            description: '要件定義書を生成します。プロジェクト名、目的、背景から詳細な要件定義書（機能要件、非機能要件、制約事項など）を自動生成します。',
            inputSchema: {
              type: 'object',
              properties: {
                projectName: {
                  type: 'string',
                  description: 'プロジェクト名',
                },
                purpose: {
                  type: 'string',
                  description: 'プロジェクトの目的',
                },
                background: {
                  type: 'string',
                  description: '背景情報（オプション）',
                },
                targetUsers: {
                  type: 'array',
                  items: { type: 'string' },
                  description: '対象ユーザー（オプション）',
                },
                constraints: {
                  type: 'array',
                  items: { type: 'string' },
                  description: '制約条件（オプション）',
                },
              },
              required: ['projectName', 'purpose'],
            },
          },
          {
            name: 'generate_functional_spec',
            description: '機能仕様書を生成します。機能一覧から詳細な機能仕様書（ユースケース、画面仕様、データ仕様など）を自動生成します。',
            inputSchema: {
              type: 'object',
              properties: {
                projectName: {
                  type: 'string',
                  description: 'プロジェクト名',
                },
                features: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: {
                        type: 'string',
                        description: '機能名',
                      },
                      description: {
                        type: 'string',
                        description: '機能の説明',
                      },
                      priority: {
                        type: 'string',
                        enum: ['high', 'medium', 'low'],
                        description: '優先度',
                      },
                      actors: {
                        type: 'array',
                        items: { type: 'string' },
                        description: '関係者（オプション）',
                      },
                    },
                    required: ['name', 'description', 'priority'],
                  },
                  description: '機能一覧',
                },
                requirementSpec: {
                  type: 'string',
                  description: '要件定義書の内容（オプション、より正確な仕様書生成のため）',
                },
              },
              required: ['projectName', 'features'],
            },
          },
        ],
      };
    });

    // ツールの実行
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'generate_requirement_spec': {
            const spec = await generateRequirementSpec(args);
            return {
              content: [
                {
                  type: 'text',
                  text: spec,
                },
              ],
            };
          }

          case 'generate_functional_spec': {
            const spec = await generateFunctionalSpec(args);
            return {
              content: [
                {
                  type: 'text',
                  text: spec,
                },
              ],
            };
          }

          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return {
          content: [
            {
              type: 'text',
              text: `エラーが発生しました: ${errorMessage}`,
            },
          ],
          isError: true,
        };
      }
    });
  }

  async start(): Promise<void> {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Evolution MCP Server v2.0 started');
    console.error('4次元（実存性・歴史性・関係性・非合理性）× シンプルさ × Figma UI');
    console.error('水面下で素晴らしいアプリケーションを生み出します');
  }
}

// サーバー起動
const server = new SpecGeneratorServer();
server.start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
