import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

export default function ApiKeyError() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Alert variant="destructive" className="max-w-2xl mx-auto">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Erreur de Configuration</AlertTitle>
        <AlertDescription>
          <p>La clé d'API TMDB n'est pas configurée.</p>
          <p className="mt-2">
            Veuillez créer un fichier <code className="font-mono bg-muted px-1.5 py-0.5 rounded-sm">.env.local</code> à la racine du projet et y ajouter :
          </p>
          <pre className="mt-2 bg-muted p-2 rounded-md text-sm">
            <code>TMDB_API_KEY=votre_cle_api_ici</code>
          </pre>
        </AlertDescription>
      </Alert>
    </div>
  );
}
