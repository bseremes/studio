import { MovieCard } from '@/components/movie-card';
import { searchMovies } from '@/lib/tmdb';
import ApiKeyError from '@/components/api-key-error';

interface SearchPageProps {
  searchParams: {
    query: string;
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { query } = searchParams;
  const searchResults = await searchMovies(query);

  if (!searchResults && process.env.TMDB_API_KEY) {
      // API call failed for other reasons
      return <div className="container mx-auto px-4 py-8 text-center">Une erreur est survenue lors de la recherche.</div>
  }

  if (!process.env.TMDB_API_KEY) {
    return <ApiKeyError />;
  }

  const resultText = searchResults?.total_results === 1 ? 'résultat' : 'résultats';

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-headline tracking-tight uppercase">
          {query}
        </h1>
        {searchResults && (
            <p className="text-muted-foreground">{searchResults.total_results} {resultText}</p>
        )}
      </div>
      
      {searchResults && searchResults.results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-6">
          {searchResults.results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground">Aucun résultat trouvé pour "{query}".</p>
        </div>
      )}
    </div>
  );
}
