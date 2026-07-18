import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ExamNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
      <div className="max-w-md space-y-4 text-center">
        <h1 className="text-2xl font-semibold text-zinc-900">
          Examen introuvable
        </h1>
        <p className="text-zinc-600">
          Cet examen n&apos;existe pas ou n&apos;est plus disponible.
        </p>
        <Button asChild>
          <Link href="/">Retour à l&apos;accueil</Link>
        </Button>
      </div>
    </main>
  );
}
