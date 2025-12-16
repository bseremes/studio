import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { getImageUrl } from '@/lib/tmdb';
import type { Movie } from '@/lib/types';
import { Badge } from './ui/badge';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const title = movie.title || movie.name;
  const releaseDate = movie.release_date || movie.first_air_date;

  return (
    <Link href={`/movie/${movie.id}`} className="group">
      <Card className="overflow-hidden h-full transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <CardContent className="p-0">
          <div className="aspect-[2/3] relative bg-muted">
            {movie.poster_path ? (
              <Image
                src={getImageUrl(movie.poster_path)!}
                alt={title || 'Movie poster'}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                No Image
              </div>
            )}
             <Badge variant="destructive" className="absolute top-2 right-2 flex items-center gap-1">
                <Star className="h-3 w-3 fill-current" />
                <span>{movie.vote_average.toFixed(1)}</span>
              </Badge>
          </div>
          <div className="p-3">
            <h3 className="font-semibold truncate text-sm" title={title}>{title}</h3>
            <p className="text-xs text-muted-foreground">{new Date(releaseDate || '').getFullYear() || 'N/A'}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
