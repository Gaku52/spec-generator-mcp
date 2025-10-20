import { generateFunctionalTemplate } from '../templates/functional.js';

interface Feature {
  name: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  actors?: string[];
}

interface FunctionalSpecArgs {
  projectName: string;
  features: Feature[];
  requirementSpec?: string;
}

/**
 * 機能仕様書を生成する
 */
export async function generateFunctionalSpec(args: any): Promise<string> {
  const {
    projectName,
    features,
    requirementSpec = '',
  } = args as FunctionalSpecArgs;

  // 入力検証
  if (!projectName || !features || features.length === 0) {
    throw new Error('projectName と features は必須です');
  }

  // 各機能の検証
  for (const feature of features) {
    if (!feature.name || !feature.description || !feature.priority) {
      throw new Error('各機能には name, description, priority が必要です');
    }
  }

  // テンプレートを使用して機能仕様書を生成
  const spec = generateFunctionalTemplate({
    projectName,
    features,
    requirementSpec,
  });

  return spec;
}
