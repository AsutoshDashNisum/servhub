import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import researchRoutes from './routes/research.js';
import foodRoutes from './routes/food.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Main Routes
app.use('/api/research', researchRoutes);
app.use('/api/food', foodRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'ServHub API is live', endpoints: ['/api/research', '/api/food', '/health'] });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'ServHub Server is running perfectly' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
