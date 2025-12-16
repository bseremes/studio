'use client';

import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h2 className="text-2xl font-bold mb-4">Quelque chose s'est mal passé !</h2>
      <p className="text-muted-foreground mb-6">Une erreur inattendue est survenue. Veuillez réessayer.</p>
      <Button onClick={() => reset()}>
        Réessayer
      </Button>
    </div>
  );
}
