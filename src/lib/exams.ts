import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import type { ExamWithSchool, School } from "@/types/exam";

export async function getSchools(): Promise<Pick<School, "name" | "slug">[]> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("schools")
    .select("name, slug")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Impossible de charger les établissements: ${error.message}`);
  }

  return data ?? [];
}

export async function getExamBySchoolAndSlug(
  schoolSlug: string,
  examSlug: string,
): Promise<ExamWithSchool | null> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("exams")
    .select(
      `
      id,
      school_id,
      title,
      slug,
      subject,
      level,
      teacher,
      pdf_url,
      published_at,
      view_count,
      created_at,
      school:schools!inner (
        id,
        name,
        slug
      )
    `,
    )
    .eq("slug", examSlug)
    .eq("school.slug", schoolSlug)
    .maybeSingle();

  if (error) {
    throw new Error(`Impossible de charger l'examen: ${error.message}`);
  }

  if (!data) return null;

  const school = Array.isArray(data.school) ? data.school[0] : data.school;

  if (!school) return null;

  return {
    ...data,
    school,
  } as ExamWithSchool;
}
