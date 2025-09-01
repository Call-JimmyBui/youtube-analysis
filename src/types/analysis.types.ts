export interface ElevenLabsScribeSegment {
  text: string;
  start: number;
  end: number;
  speaker?: string;
  ai_probability?: number;
}

export interface ElevenLabsScribeResult {
  text: string;
  segments: ElevenLabsScribeSegment[];
  ai_probability?: number;
}

export interface AnalysisResult {
  id: string;
  sourceUrl: string;
  status: 'completed' | 'failed';
  createdAt: string;
  screenshotPath: string;
  audioPath: string;
  transcription: ElevenLabsScribeResult;
}
