import express from 'express'
import cors from 'cors';
import { logger } from './utils';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './swagger/swaggerConfig';
import routes from './routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api', routes);
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.listen(PORT, () => {
    logger.info(`Server is running on http://localhost:${PORT}`);
    logger.info(`API documentation is available at http://localhost:${PORT}/api-docs`);
});
