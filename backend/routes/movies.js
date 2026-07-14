import { Router } from 'express';
import axios from 'axios';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { supabase } from '../lib/supabase.js';
import localMonsterHighMovies from '../data/localMovies.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const router = Router();

const TMDB_BASE = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE = 'https://image.tmdb.org/t/p/original';

const tmdbApi = axios.create({
  baseURL: TMDB_BASE,
  params: { api_key: process.env.TMDB_API_KEY },
});

router.get('/trending/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const { data } = await tmdbApi.get(`/trending/${type}/week`);
    res.json(data.results);
  } catch (error) {
    console.error('Error fetching trending:', error.message);
    res.status(500).json({ error: 'Failed to fetch trending' });
  }
});

router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).json({ error: 'Query parameter required' });
    const { data } = await tmdbApi.get('/search/multi', { params: { query } });
    res.json(data.results);
  } catch (error) {
    console.error('Error searching:', error.message);
    res.status(500).json({ error: 'Failed to search' });
  }
});

router.get('/anime', async (req, res) => {
  try {
    const { data } = await tmdbApi.get('/discover/tv', {
      params: { with_genres: 16, with_original_language: 'ja' },
    });
    res.json(data.results);
  } catch (error) {
    console.error('Error fetching anime:', error.message);
    res.status(500).json({ error: 'Failed to fetch anime' });
  }
});

router.get('/movies/local', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .order('title');

    if (error) {
      console.error('Supabase error, falling back to static data:', error.message);
      return res.json(localMonsterHighMovies);
    }

    const mapped = data.map(m => ({
      id: m.id,
      title: m.title,
      name: m.name,
      overview: m.overview,
      release_date: m.release_date,
      vote_average: m.vote_average,
      poster_path: m.poster_path,
      backdrop_path: m.backdrop_path,
      videoPath: m.video_path,
      subtitlePath: m.subtitle_path,
      isLocal: m.is_local,
      quality: m.quality,
    }));

    res.json(mapped);
  } catch (error) {
    console.error('Error fetching local movies from Supabase, using fallback:', error.message);
    res.json(localMonsterHighMovies);
  }
});

router.get('/image/tmdb/:path(*)', async (req, res) => {
  try {
    const imagePath = req.params.path;
    const size = req.query.size || 'w500';
    const base = size === 'original' ? BACKDROP_BASE : IMAGE_BASE;
    const url = `${base}/${imagePath}`;
    const response = await axios.get(url, { responseType: 'stream' });
    response.data.pipe(res);
  } catch (error) {
    res.redirect(`https://via.placeholder.com/500x750?text=No+Image`);
  }
});

async function findMovieById(id) {
  try {
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    if (data) {
      return {
        id: data.id,
        title: data.title,
        name: data.name,
        overview: data.overview,
        release_date: data.release_date,
        vote_average: data.vote_average,
        poster_path: data.poster_path,
        backdrop_path: data.backdrop_path,
        videoPath: data.video_path,
        subtitlePath: data.subtitle_path,
        isLocal: data.is_local,
        quality: data.quality,
      };
    }
  } catch {}
  return localMonsterHighMovies.find(m => m.id === id);
}

router.get('/stream/:id', async (req, res) => {
  const movie = await findMovieById(req.params.id);

  const filePath = path.join(__dirname, '..', movie.videoPath);
  if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'File not found' });

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunkSize = end - start + 1;

    const stream = fs.createReadStream(filePath, { start, end });
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': 'video/mp4',
    });
    stream.pipe(res);
  } else {
    res.writeHead(200, {
      'Content-Length': fileSize,
      'Content-Type': 'video/mp4',
    });
    fs.createReadStream(filePath).pipe(res);
  }
});

router.get('/subtitles/:id', async (req, res) => {
  const movie = await findMovieById(req.params.id);
  if (!movie || !movie.subtitlePath) return res.status(404).json({ error: 'Subtitles not found' });

  const filePath = path.join(__dirname, '..', movie.subtitlePath);
  if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'Subtitle file not found' });

  res.setHeader('Content-Type', 'text/vtt');
  res.sendFile(filePath);
});

export default router;
