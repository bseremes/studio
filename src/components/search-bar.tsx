'use client';

import { useState, useTransition, ChangeEvent, FormEvent, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Loader2 } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { searchMoviesAction } from '@/app/actions';
import type { Movie } from '@/lib/types';
import { getImageUrl } from '@/lib/tmdb';

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Movie[]>([]);
  const [isPending, startTransition] = useTransition();
  const [popoverOpen, setPopoverOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (query.length > 1) {
      const timer = setTimeout(() => {
        startTransition(async () => {
          const result = await searchMoviesAction(query);
          if (result && result.results.length > 0) {
            setSuggestions(result.results);
            setPopoverOpen(true);
          } else {
            setPopoverOpen(false);
          }
        });
      }, 300); // Debounce
      return () => clearTimeout(timer);
    } else {
      setSuggestions([]);
      setPopoverOpen(false);
    }
  }, [query]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?query=${encodeURIComponent(query.trim())}`);
      setQuery('');
      setPopoverOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div className="relative w-full max-w-xs">
      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <form onSubmit={handleSubmit} className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              ref={inputRef}
              value={query}
              onChange={handleInputChange}
              placeholder="Rechercher un film, un réalisateur, un acteur"
              className="pl-9 w-full"
            />
            {isPending && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
            )}
          </form>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-[--radix-popover-trigger-width]" align="start">
          <div className="max-h-96 overflow-y-auto">
            {suggestions.map((movie) => (
              <Link
                key={movie.id}
                href={`/movie/${movie.id}`}
                onClick={() => setPopoverOpen(false)}
                className="flex items-center gap-4 p-2 hover:bg-muted transition-colors"
              >
                <div className="relative h-16 w-12 flex-shrink-0 bg-muted rounded-sm">
                  {movie.poster_path && (
                    <Image
                      src={getImageUrl(movie.poster_path, 'w500')!}
                      alt={movie.title || movie.name || ''}
                      fill
                      className="object-cover rounded-sm"
                    />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-sm">{movie.title || movie.name}</p>
                  <p className="text-xs text-muted-foreground">{new Date(movie.release_date || movie.first_air_date || '').getFullYear() || 'N/A'}</p>
                </div>
              </Link>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
