import axios from 'axios';

interface SaplingResponse {
  score: number;
}

export const checkTextWithSapling = async (text: string): Promise<number> => {
  console.log('[Sapling] Checking text...');

  const apiKey = process.env.SAPLING_API_KEY;
  if (!apiKey) throw new Error('Sapling API key is missing');

  try {
    const { data } = await axios.post<SaplingResponse>(
      'https://api.sapling.ai/api/v1/aidetect',
      { key: apiKey, text },
      { headers: { 'Content-Type': 'application/json' } }
    );

    console.log('[Sapling] Response:', data);
    return data.score ?? -1;
  } catch (err: any) {
    console.error('[Sapling] API Error:', err.response?.data || err.message);
    return -1;
  }
};
