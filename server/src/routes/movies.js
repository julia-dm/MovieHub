import { Router } from 'express';
import { tmdbRequest } from '../services/tmdb.js';

const router = Router();

// GET /api/movies/popular
router.get('/popular', async (req, res, next) => {
  try {
    const data = await tmdbRequest('/movie/popular?language=en-US');
    res.json(data.results);
  } catch (err) {
    next(err);
  }
});

// GET /api/movies/top-rated
router.get('/top-rated', async (req, res, next) => {
  try {
    const data = await tmdbRequest('/movie/top_rated?language=en-US');
    res.json(data.results);
  } catch (err) {
    next(err);
  }
});

// GET /api/movies/upcoming
router.get('/upcoming', async (req, res, next) => {
  try {
    const data = await tmdbRequest('/movie/upcoming?language=en-US');
    res.json(data.results);
  } catch (err) {
    next(err);
  }
});

// GET /api/movies/search?query=batman
router.get('/search', async (req, res, next) => {
  try {
    const query = req.query.query;
    if (!query) return res.json([]);

    const data = await tmdbRequest(
      `/search/movie?query=${encodeURIComponent(query)}&language=en-US`
    );
    res.json(data.results);
  } catch (err) {
    next(err);
  }
});

// GET /api/movies/550
router.get('/:id', async (req, res, next) => {
  try {
    const data = await tmdbRequest(
      `/movie/${req.params.id}?language=en-US&append_to_response=videos,credits`
    );
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;