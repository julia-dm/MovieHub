import moviesRouter from './routes/movies.js';
import express from 'express';
import cors from 'cors';
import 'dotenv/config';

const app = express();


app.use(cors({ origin: process.env.CLIENT_URL }));

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});
app.use('/api/movies', moviesRouter);

const PORT = process.env.PORT || 4000;
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong' });
  });
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});