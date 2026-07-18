import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";

export default async function Page() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { error } = await supabase.auth.getSession();

  const connected = !error;
  const projectHost = process.env.NEXT_PUBLIC_SUPABASE_URL
    ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).host
    : "non configuré";

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
      <div className="w-full max-w-lg space-y-4 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-medium tracking-wide text-zinc-500 uppercase">
          Centre Beta Plus
        </p>
        <h1 className="text-2xl font-semibold text-zinc-900">
          Connexion Supabase
        </h1>
        <p className="text-zinc-600">
          Projet : <span className="font-medium text-zinc-900">{projectHost}</span>
        </p>
        <p
          className={
            connected
              ? "rounded-lg bg-emerald-50 px-4 py-3 text-emerald-800"
              : "rounded-lg bg-red-50 px-4 py-3 text-red-800"
          }
        >
          {connected
            ? "Client Supabase opérationnel."
            : `Erreur : ${error?.message ?? "connexion impossible"}`}
        </p>
      </div>
    </main>
  );
}
