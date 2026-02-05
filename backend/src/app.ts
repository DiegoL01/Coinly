import express from 'express';
import { env } from './config/env.js';
import cryptoRoutes from './routes/crypto.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();
app.use(express.json());
// Rutas
app.use('/api/crypto', cryptoRoutes);
// Middlewares globales
app.use(errorHandler);


// Health check
app.get('/health', (_, res) => {
  res.json({ status: 'ok', app: 'Conly API' });
});

app.listen(env.port, () => {
  console.log(`🚀 Conly backend corriendo en puerto ${env.port}`);
});
