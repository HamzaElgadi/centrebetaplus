import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ExamViewer } from "@/components/exam/ExamViewer";
import { getExamBySchoolAndSlug, getSchools } from "@/lib/exams";

type ExamPageProps = {
  params: Promise<{
    school: string;
    slug: string;
  }>;
};

export async function generateMetadata({ params }: ExamPageProps) {
  const { school, slug } = await params;
  const exam = await getExamBySchoolAndSlug(school, slug);

  if (!exam) {
    return { title: "Examen introuvable | Centre Beta Plus" };
  }

  return {
    title: `${exam.title} | ${exam.school.name}`,
    description: `Consultez l'examen de ${exam.subject} (${exam.level}) du ${exam.school.name}.`,
  };
}

export default async function ExamPage({ params }: ExamPageProps) {
  const { school, slug } = await params;
  const [exam, schools] = await Promise.all([
    getExamBySchoolAndSlug(school, slug),
    getSchools(),
  ]);

  if (!exam) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l&apos;accueil
        </Link>

        <ExamViewer exam={exam} schools={schools} />
      </div>
    </main>
  );
}
