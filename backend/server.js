import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();
const origins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((url) => url.trim());

app.use(cors({ origin: origins }));
app.use(express.json());

app.get('/', (req, res) => res.json({ success: true, message: 'TaskFlow API is running' }));
app.use('/api/tasks', taskRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`)))
  .catch((error) => {
    console.error('Startup failed:', error.message);
    process.exit(1);
  });
