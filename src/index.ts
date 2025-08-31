import 'dotenv/config';
import cors from 'cors';
import express, { Application } from 'express';
import { setupOutputDirectories } from './utils/fileSystem';
import analysisRoutes from './api/routes/analysis.routes';

const app: Application = express();
const PORT: number = parseInt(process.env.PORT || '8080', 10);

setupOutputDirectories();

app.use(cors());
app.use(express.json());
app.use('/screenshots', express.static('screenshots')); 

app.use('/api', analysisRoutes);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is listening on http://0.0.0.0:${PORT}`);
});