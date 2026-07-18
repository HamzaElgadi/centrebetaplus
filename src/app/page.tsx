import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
      <div className="w-full max-w-xl space-y-6 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-medium tracking-wide text-blue-600 uppercase">
          Centre Beta Plus
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
          Plateforme multi-écoles
        </h1>
        <p className="leading-relaxed text-zinc-600">
          Consultez les examens des lycées partenaires. L&apos;accès au PDF
          s&apos;ouvre après un formulaire rapide.
        </p>
        <Button asChild size="lg">
          <Link href="/ibn-abbad/examens/controle-continu-mathematiques">
            Voir un examen exemple
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </main>
  );
}
