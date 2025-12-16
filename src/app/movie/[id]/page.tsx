import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getImageUrl, getMovieDetails } from '@/lib/tmdb';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Play, Clock, Calendar } from 'lucide-react';
import ApiKeyError from '@/components/api-key-error';

interface MoviePageProps {
  params: {
    id: string;
  };
}

export default async function MoviePage({ params }: MoviePageProps) {
  const movie = await getMovieDetails(params.id);

  if (!process.env.TMDB_API_KEY) {
    return <ApiKeyError />;
  }
  
  if (!movie) {
    notFound();
  }

  const backdropUrl = getImageUrl(movie.backdrop_path, 'original');
  const posterUrl = getImageUrl(movie.poster_path, 'w500');

  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';

  const formatRuntime = (runtime: number | null) => {
    if (!runtime) return null;
    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;
    return `${hours}h ${minutes}min`;
  };

  return (
    <div className="relative">
      {backdropUrl && (
        <div className="absolute inset-0 h-[60vh] opacity-20">
          <Image src={backdropUrl} alt={`${movie.title} backdrop`} fill className="object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
      )}

      <div className="container relative mx-auto px-4 py-16 pt-8 md:pt-16">
        <div className="grid md:grid-cols-[300px_1fr] gap-8 md:gap-12">
          <div className="flex-shrink-0">
            <div className="aspect-[2/3] relative rounded-lg overflow-hidden shadow-2xl">
              {posterUrl ? (
                <Image src={posterUrl} alt={movie.title} fill className="object-cover" />
              ) : (
                <div className="bg-muted h-full flex items-center justify-center text-muted-foreground">No poster</div>
              )}
            </div>
          </div>
          
          <div className="flex flex-col space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">{movie.title}</h1>
              {movie.tagline && <p className="text-lg text-muted-foreground italic mt-2">"{movie.tagline}"</p>}
            </div>

            <div className="flex items-center flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span className="font-bold text-foreground">{movie.vote_average.toFixed(1)}</span>
                <span className="text-xs">({movie.vote_count} votes)</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{releaseYear}</span>
              </div>
              {movie.runtime && (
                 <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{formatRuntime(movie.runtime)}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {movie.genres.map(genre => (
                <Badge key={genre.id} variant="secondary">{genre.name}</Badge>
              ))}
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-2">Synopsis</h2>
                <p className="text-foreground/80 leading-relaxed">{movie.overview || 'Aucun synopsis disponible.'}</p>
            </div>

            <div className="flex gap-4 pt-4">
                <Button size="lg" className="bg-primary/90 hover:bg-primary">
                    <Play className="mr-2 h-5 w-5" />
                    Regarder
                </Button>
                <Button size="lg" variant="outline">
                    <Star className="mr-2 h-5 w-5" />
                    Ajouter aux favoris
                </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
