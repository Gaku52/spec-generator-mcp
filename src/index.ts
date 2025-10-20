#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { generateRequirementSpec } from './tools/requirementSpec.js';
import { generateFunctionalSpec } from './tools/functionalSpec.js';

/**
 * 仕様書生成MCPサーバー
 * 要件定義書と機能仕様書を生成するツールを提供
 */
class SpecGeneratorServer {
  private server: Server;

  constructor() {
    this.server = new Server(
      {
        name: 'spec-generator-mcp',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupHandlers();
  }

  private setupHandlers(): void {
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
    console.error('Spec Generator MCP Server started');
  }
}

// サーバー起動
const server = new SpecGeneratorServer();
server.start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
