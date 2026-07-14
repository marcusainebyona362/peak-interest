import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE = 'https://image.tmdb.org/t/p/original';

export const getTrending = async (type = 'all') => {
  try {
    const { data } = await api.get(`/trending/${type}`);
    return data;
  } catch {
    return [];
  }
};

export const searchContent = async (query) => {
  try {
    const { data } = await api.get('/search', { params: { query } });
    return data;
  } catch {
    return [];
  }
};

export const getAnime = async () => {
  try {
    const { data } = await api.get('/anime');
    return data;
  } catch {
    return [];
  }
};

export const getLocalMovies = async () => {
  try {
    const { data } = await api.get('/movies/local');
    return data;
  } catch {
    return [];
  }
};

export const getStreamUrl = (id) => `/api/stream/${id}`;
export const getSubtitleUrl = (id) => `/api/subtitles/${id}`;
export const getImageUrl = (path) => path ? `${IMAGE_BASE}${path}` : 'https://via.placeholder.com/500x750?text=No+Image';
export const getBackdropUrl = (path) => path ? `${BACKDROP_BASE}${path}` : '';
