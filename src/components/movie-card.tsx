import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { getImageUrl } from '@/lib/tmdb';
import type { Movie } from '@/lib/types';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const title = movie.title || movie.name;
  const releaseDate = movie.release_date || movie.first_air_date;
  const formatRuntime = (runtime: number | null) => {
    if (!runtime) return null;
    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;
    return `${hours}h ${minutes}m`;
  };

  return (
    <Link href={`/movie/${movie.id}`} className="group">
      <Card className="overflow-hidden h-full bg-transparent border-none shadow-none rounded-md">
        <CardContent className="p-0">
          <div className="aspect-[2/3] relative bg-muted rounded-md overflow-hidden">
            {movie.poster_path ? (
              <Image
                src={getImageUrl(movie.poster_path)!}
                alt={title || 'Movie poster'}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground text-xs">
                Pas d'image
              </div>
            )}
          </div>
          <div className="pt-2">
            <h3 className="font-semibold truncate text-sm text-foreground" title={title}>{title}</h3>
            <p className="text-xs text-muted-foreground">{formatRuntime(movie.runtime) ?? (new Date(releaseDate || '').getFullYear() || 'N/A')}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
