import fs from 'fs';
import path from 'path';

export const setupOutputDirectories = (): void => {
    const dirs = ['screenshots', 'audio', 'results'];
    console.log('Setting up output directories...');
    dirs.forEach(dir => {
        const dirPath = path.join(process.cwd(), dir);
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
        }
    });
    console.log('Directories are ready.');
};