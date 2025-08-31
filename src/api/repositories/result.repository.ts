import { promises as fs } from 'fs';
import path from 'path';
import { AnalysisResult } from '../../types/analysis.types';

const resultsDir = path.resolve('results');

export const saveResult = async (result: AnalysisResult): Promise<void> => {
  const filePath = path.join(resultsDir, `${result.id}.json`);
  await fs.mkdir(resultsDir, { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(result, null, 2));
};

export const findResultById = async (id: string): Promise<AnalysisResult | null> => {
  try {
    const data = await fs.readFile(path.join(resultsDir, `${id}.json`), 'utf-8');
    return JSON.parse(data) as AnalysisResult;
  } catch {
    return null;
  }
};
