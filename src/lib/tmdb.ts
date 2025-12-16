import type { Movie, MovieListResponse, MovieCredits, MovieVideosResponse } from './types';

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const API_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';

async function fetchFromTMDB<T>(endpoint: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!TMDB_API_KEY) {
    console.error('TMDB API key is missing. Please add it to your .env.local file.');
    return null;
  }

  const url = new URL(`${API_BASE_URL}/${endpoint}`);
  url.searchParams.append('api_key', TMDB_API_KEY);
  url.searchParams.append('language', 'fr-FR');
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.append(key, value);
  }

  try {
    const response = await fetch(url.toString(), { next: { revalidate: 3600 } }); // Revalidate cache every hour
    if (!response.ok) {
      const errorData = await response.json();
      console.error(`TMDB API Error: ${response.status} ${response.statusText}`, errorData);
      return null;
    }
    return response.json();
  } catch (error) {
    console.error('Failed to fetch from TMDB', error);
    return null;
  }
}

export function getImageUrl(path: string | null, size: 'w500' | 'w780' | 'original' = 'w500') {
  return path ? `${IMAGE_BASE_URL}${size}${path}` : null;
}

export async function getTrendingMovies(): Promise<Movie[] | null> {
  if (!TMDB_API_KEY) return null;
  const data = await fetchFromTMDB<MovieListResponse>('trending/movie/week');
  return data?.results || [];
}

export async function searchMovies(query: string, page: number = 1): Promise<MovieListResponse | null> {
  if (!query || !TMDB_API_KEY) return null;
  return fetchFromTMDB<MovieListResponse>('search/movie', { query, page: String(page) });
}

export async function getMovieDetails(id: string): Promise<Movie | null> {
  if (!TMDB_API_KEY) return null;
  const movie = await fetchFromTMDB<Movie>(`movie/${id}`);
  if (!movie) return null;

  const credits = await fetchFromTMDB<MovieCredits>(`movie/${id}/credits`);
  if (credits) {
    movie.credits = credits;
  }

  const videos = await fetchFromTMDB<MovieVideosResponse>(`movie/${id}/videos`);
  if (videos) {
    movie.videos = videos.results.filter(v => v.site === 'YouTube' && v.type === 'Trailer');
  }

  return movie;
}