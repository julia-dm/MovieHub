import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import moviesRouter from './routes/movies.js';
import { prisma } from './db.js';

import authRouter from './routes/auth.js';

const app = express();


app.use(cors({ origin: process.env.CLIENT_URL }));

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});
app.get('/api/health/db', async (req, res, next) => {
  try {
    const users = await prisma.user.count();
    res.json({ database: 'ok', users });
  } catch (err) {
    next(err);
  }
});
app.use('/api/movies', moviesRouter);
app.use('/api/auth', authRouter);

const PORT = process.env.PORT || 4000;
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong' });
  });
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});