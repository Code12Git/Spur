import express from 'express'
import cors from 'cors';
import { logger } from './utils';
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.listen(PORT, () => {
    logger.info(`Server is running on http://localhost:${PORT}`);
});
