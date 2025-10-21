import { generateRequirementTemplate } from '../templates/requirement.js';
import { generateRequirementTemplateV2 } from '../templates/requirementV2.js';

interface RequirementSpecArgs {
  projectName: string;
  purpose: string;
  background?: string;
  targetUsers?: string[];
  constraints?: string[];
  useV2?: boolean; // v2.0の4次元対応テンプレートを使用するか
}

/**
 * 要件定義書を生成する（v2.0: 4次元対応）
 */
export async function generateRequirementSpec(args: any): Promise<string> {
  const {
    projectName,
    purpose,
    background = '',
    targetUsers = [],
    constraints = [],
    useV2 = true, // デフォルトでv2を使用
  } = args as RequirementSpecArgs;

  // 入力検証
  if (!projectName || !purpose) {
    throw new Error('projectName と purpose は必須です');
  }

  // v2.0の4次元対応テンプレートを優先使用
  const spec = useV2
    ? generateRequirementTemplateV2({
        projectName,
        purpose,
        background,
        targetUsers,
        constraints,
      })
    : generateRequirementTemplate({
        projectName,
        purpose,
        background,
        targetUsers,
        constraints,
      });

  return spec;
}
