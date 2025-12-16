'use server';

import { searchMovies } from '@/lib/tmdb';
import type { MovieListResponse } from '@/lib/types';

export async function searchMoviesAction(query: string): Promise<MovieListResponse | null> {
  if (!query || query.trim().length < 2) {
    return null;
  }
  const results = await searchMovies(query);
  // Return only top 10 for autocomplete
  if (results) {
    results.results = results.results.slice(0, 10);
  }
  return results;
}
