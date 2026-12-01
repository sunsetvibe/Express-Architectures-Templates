import express from 'express';
import cors from 'cors';

import healthRoutes from './routes/health.routes.js';
import { notFound } from './middlewares/not-found.middleware.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', healthRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;