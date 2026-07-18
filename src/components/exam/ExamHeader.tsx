import { BookOpen, CalendarDays, Eye, GraduationCap, UserRound } from "lucide-react";
import type { ExamWithSchool } from "@/types/exam";

type ExamHeaderProps = {
  exam: ExamWithSchool;
};

function formatPublishedDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function ExamHeader({ exam }: ExamHeaderProps) {
  const meta = [
    { icon: BookOpen, label: "Matière", value: exam.subject },
    { icon: GraduationCap, label: "Niveau", value: exam.level },
    { icon: UserRound, label: "Professeur", value: exam.teacher },
    {
      icon: CalendarDays,
      label: "Publication",
      value: formatPublishedDate(exam.published_at),
    },
    {
      icon: Eye,
      label: "Consultations",
      value: exam.view_count.toLocaleString("fr-FR"),
    },
  ];

  return (
    <header className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm font-medium tracking-wide text-blue-600 uppercase">
          {exam.school.name}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          {exam.title}
        </h1>
      </div>

      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {meta.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="rounded-2xl border border-zinc-200 bg-white px-4 py-3"
          >
            <dt className="flex items-center gap-2 text-xs font-medium tracking-wide text-zinc-500 uppercase">
              <Icon className="h-3.5 w-3.5 text-blue-600" />
              {label}
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-zinc-900">{value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
