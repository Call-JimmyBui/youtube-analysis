import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import * as puppeteerService from '../services/puppeteer.service';
import * as youtubeAudioService from '../services/youtubeAudio.service';
import * as elevenlabsService from '../services/elevenlabs.service';
import * as gptzeroService from '../services/aiDetection.service';
import * as resultRepository from '../repositories/result.repository';
import { AnalysisResult } from '../../types/analysis.types';

interface AnalyzeRequestBody {
  url: string;
}

export const analyzeUrl = async (
  req: Request<{}, {}, AnalyzeRequestBody>,
  res: Response
): Promise<Response> => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL is required' });

  const id = uuidv4();

  try {
    const [screenshotPath, audioPath] = await Promise.all([
      puppeteerService.takeScreenshot(url, id),
      youtubeAudioService.processAudio(url, id),
    ]);

    const transcription = await elevenlabsService.transcribeAudio(audioPath);
    console.log('transcription preview:', transcription.text.slice(0, 200) + '...');

    // Use ai detection service to get ai_probability
    const ai_probability = await gptzeroService.checkTextWithSapling(transcription.text);

    const finalResult: AnalysisResult = {
        id,
        sourceUrl: url,
        status: 'completed',
        createdAt: new Date().toISOString(),
        screenshotPath,
        audioPath,
        transcription: {
            ...transcription,
            ai_probability,
        },
      };

    await resultRepository.saveResult(finalResult);
    console.log(`[API] Analysis complete`);

    return res.status(200).json({ resultId: id, message: 'Analysis complete.' });
  } catch (error) {
    console.error(`[API] Analysis failed`, error);
    return res.status(500).json({ error: 'An error during analysis.' });
  }
};

export const getResultById = async (
  req: Request<{ id: string }>,
  res: Response
): Promise<Response> => {
  const { id } = req.params;
  const result = await resultRepository.findResultById(id);
  if (!result) {
    return res.status(404).json({ error: 'Result not found.' });
  }
  return res.status(200).json(result);
};
