import ytdl from '@distube/ytdl-core';
import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import fs from 'fs';
import { PassThrough } from 'stream';

export const processAudio = (url: string, id: string): Promise<string> =>
  new Promise((resolve, reject) => {
    if (!ytdl.validateURL(url)) return reject(new Error('Invalid YouTube URL'));

    const audioDir = path.resolve('audio');
    if (!fs.existsSync(audioDir)) fs.mkdirSync(audioDir);

    const outputPath = path.join(audioDir, `${id}.wav`);
    const passthrough = new PassThrough();

    const audioStream = ytdl(url, {
      quality: 'highestaudio',
      filter: 'audioonly',
      requestOptions: { headers: { 'User-Agent': 'Mozilla/5.0' } },
    }).on('error', reject);

    audioStream.pipe(passthrough);

    ffmpeg(passthrough)
      .audioFrequency(16000)
      .audioChannels(1)
      .toFormat('wav')
      .on('end', () => resolve(outputPath))
      .on('error', reject)
      .save(outputPath);
  });
