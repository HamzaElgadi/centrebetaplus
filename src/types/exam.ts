export type School = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  cover_image: string | null;
  created_at: string;
};

export type Exam = {
  id: string;
  school_id: string;
  title: string;
  slug: string;
  subject: string;
  level: string;
  teacher: string;
  pdf_url: string;
  published_at: string;
  view_count: number;
  created_at: string;
};

export type ExamWithSchool = Exam & {
  school: Pick<School, "id" | "name" | "slug">;
};

export type StudentLeadInsert = {
  fullname: string;
  phone: string;
  email: string | null;
  school: string;
  level: string;
  exam_id: string;
};
