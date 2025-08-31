import axios from 'axios';
import fs from 'fs';
import FormData from 'form-data';
import { ElevenLabsScribeResult } from '../../types/analysis.types';

export const transcribeAudio = async (filePath: string): Promise<ElevenLabsScribeResult> => {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) throw new Error('Missing ELEVENLABS_API_KEY');

  const formData = new FormData();
  formData.append('file', fs.createReadStream(filePath));
  formData.append('model_id', 'scribe_v1');
  formData.append('diarize', 'true');

  const { data } = await axios.post(
    'https://api.elevenlabs.io/v1/speech-to-text',
    formData,
    { headers: { ...formData.getHeaders(), 'xi-api-key': apiKey }, timeout: 120000 }
  );

  return data;
};
