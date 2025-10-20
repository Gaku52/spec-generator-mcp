import { generateRequirementTemplate } from '../templates/requirement.js';

interface RequirementSpecArgs {
  projectName: string;
  purpose: string;
  background?: string;
  targetUsers?: string[];
  constraints?: string[];
}

/**
 * 要件定義書を生成する
 */
export async function generateRequirementSpec(args: any): Promise<string> {
  const {
    projectName,
    purpose,
    background = '',
    targetUsers = [],
    constraints = [],
  } = args as RequirementSpecArgs;

  // 入力検証
  if (!projectName || !purpose) {
    throw new Error('projectName と purpose は必須です');
  }

  // テンプレートを使用して要件定義書を生成
  const spec = generateRequirementTemplate({
    projectName,
    purpose,
    background,
    targetUsers,
    constraints,
  });

  return spec;
}
