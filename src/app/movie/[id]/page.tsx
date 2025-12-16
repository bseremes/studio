import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getImageUrl, getMovieDetails } from '@/lib/tmdb';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import ApiKeyError from '@/components/api-key-error';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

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
    return `${hours}h ${minutes}m`;
  };

  const director = movie.credits?.crew.find(person => person.job === 'Director');
  const screenplay = movie.credits?.crew.filter(person => person.department === 'Writing');

  return (
    <div className="relative text-white">
      {backdropUrl && (
        <>
          <div className="absolute inset-0 h-[60vh] lg:h-screen opacity-20">
            <Image src={backdropUrl} alt={`${movie.title} backdrop`} fill className="object-cover object-top" />
          </div>
          <div className="absolute inset-0 h-[60vh] lg:h-screen bg-gradient-to-r from-background via-background/80 to-transparent" />
        </>
      )}

      <div className="container relative mx-auto px-4 py-16 pt-8 md:pt-24">
        <div className="grid lg:grid-cols-[2fr_1fr] gap-8 md:gap-12">
          <div className="flex flex-col space-y-6">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">{movie.title} ({releaseYear})</h1>
            </div>

            <div className="flex items-center flex-wrap gap-x-4 gap-y-2 text-sm">
                {movie.genres.map(g => g.name).join(', ')}
                {movie.runtime ? ` • ${formatRuntime(movie.runtime)}` : ''}
                {movie.adult && <Badge variant="outline" className="ml-2 border-white/50">PG</Badge>}
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center bg-gray-800/80 rounded-full">
                <p className="text-white font-bold">{movie.vote_average.toFixed(0)}</p>
              </div>
              <Progress value={movie.vote_average * 10} className="w-24 h-2 bg-gray-700" />
            </div>

            <div className="flex gap-4 pt-4">
                <Button size="lg" className="bg-white text-black hover:bg-gray-200">
                    Regarder
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                    <Star className="h-5 w-5" />
                </Button>
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-2 mt-8">Synopsis</h2>
                <p className="text-white/80 leading-relaxed max-w-2xl">{movie.overview || 'Aucun synopsis disponible.'}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 max-w-2xl">
              {director && (
                <div>
                  <p className="font-bold">{director.name}</p>
                  <p className="text-sm text-white/70">Director</p>
                </div>
              )}
              {screenplay?.slice(0, 5).map(person => (
                 <div key={person.id}>
                  <p className="font-bold">{person.name}</p>
                  <p className="text-sm text-white/70">{person.job}</p>
                </div>
              ))}
            </div>

          </div>
          
          <div className="hidden lg:block flex-shrink-0">
            <div className="aspect-[2/3] relative rounded-lg overflow-hidden shadow-2xl max-w-sm mx-auto">
              {posterUrl ? (
                <Image src={posterUrl} alt={movie.title} fill className="object-cover" />
              ) : (
                <div className="bg-muted h-full flex items-center justify-center text-muted-foreground">No poster</div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {movie.videos && movie.videos.length > 0 && (
        <div className="py-12">
            <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">Bandes-annonces</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {movie.videos.slice(0, 3).map(video => (
                <div key={video.id} className="aspect-video relative">
                    <iframe
                    src={`https://www.youtube.com/embed/${video.key}`}
                    title={video.name}
                    className="w-full h-full rounded-lg"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    ></iframe>
                </div>
                ))}
            </div>
            </div>
        </div>
      )}

      {movie.credits && movie.credits.cast.length > 0 && (
        <div className="py-12 bg-black/20">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Casting</h2>
                    <Button variant="link" asChild>
                        <Link href={`/movie/${movie.id}/cast`}>Voir tout &rarr;</Link>
                    </Button>
                </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {movie.credits.cast.slice(0, 12).map(person => (
                    <Card key={person.id} className="bg-transparent border-none text-center">
                        <CardContent className="p-0">
                            <div className="aspect-square relative rounded-full overflow-hidden mx-auto max-w-[150px]">
                                {person.profile_path ? (
                                    <Image src={getImageUrl(person.profile_path, 'w500')!} alt={person.name} fill className="object-cover"/>
                                ) : (
                                    <div className="bg-muted h-full w-full flex items-center justify-center text-xs text-muted-foreground">Pas d'image</div>
                                )}
                            </div>
                            <div className='mt-2'>
                                <p className="font-bold">{person.name}</p>
                                <p className="text-sm text-white/70">{person.character}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            </div>
        </div>
      )}
    </div>
  );
}
