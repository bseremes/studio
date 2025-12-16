import { MovieCard } from '@/components/movie-card';
import { getTrendingMovies } from '@/lib/tmdb';
import ApiKeyError from '@/components/api-key-error';

export default async function Home() {
  const trendingMovies = await getTrendingMovies();

  if (!trendingMovies) {
    return <ApiKeyError />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 font-headline tracking-tight">
        Tendances de la semaine
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {trendingMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
