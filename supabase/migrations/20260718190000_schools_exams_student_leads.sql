-- Multi-school exam platform: schools, exams, and lead capture

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  cover_image text,
  created_at timestamptz not null default now()
);

create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  title text not null,
  slug text not null,
  subject text not null,
  level text not null,
  teacher text not null,
  pdf_url text not null,
  published_at timestamptz not null default now(),
  view_count integer not null default 0 check (view_count >= 0),
  created_at timestamptz not null default now(),
  unique (school_id, slug)
);

create table if not exists public.student_leads (
  id uuid primary key default gen_random_uuid(),
  fullname text not null,
  phone text not null,
  email text,
  school text not null,
  level text not null,
  exam_id uuid references public.exams (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists exams_school_id_idx on public.exams (school_id);
create index if not exists exams_slug_idx on public.exams (slug);
create index if not exists student_leads_exam_id_idx on public.student_leads (exam_id);
create index if not exists student_leads_created_at_idx on public.student_leads (created_at desc);

alter table public.schools enable row level security;
alter table public.exams enable row level security;
alter table public.student_leads enable row level security;

-- Public read access for catalog content
create policy "schools_public_select"
  on public.schools
  for select
  to anon, authenticated
  using (true);

create policy "exams_public_select"
  on public.exams
  for select
  to anon, authenticated
  using (true);

-- Anyone can submit a lead (no public read)
create policy "student_leads_public_insert"
  on public.student_leads
  for insert
  to anon, authenticated
  with check (true);

grant select on public.schools to anon, authenticated;
grant select on public.exams to anon, authenticated;
grant insert on public.student_leads to anon, authenticated;

-- Seed schools
insert into public.schools (name, slug, description, cover_image)
values
  (
    'Lycée Ibn Abbad',
    'ibn-abbad',
    'Établissement public proposant des ressources pédagogiques pour le baccalauréat.',
    'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80'
  ),
  (
    'Lycée Ibn Sina',
    'ibn-sina',
    'Lycée axé sur l''excellence scientifique et les séries corrigées.',
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80'
  ),
  (
    'Lycée Sahnoune',
    'sahnoune',
    'Ressources d''examens et de cours pour les élèves de Marrakech.',
    'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80'
  ),
  (
    'Lycée Abou Abbas Sebti',
    'abou-abbas-sebti',
    'Plateforme de documents scolaires et d''annonces pédagogiques.',
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&q=80'
  ),
  (
    'Lycée Hassan II',
    'hassan-ii',
    'Examens, séries et corrigés pour accompagner la préparation au bac.',
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80'
  )
on conflict (slug) do nothing;

-- Seed one exam per school (public sample PDF)
insert into public.exams (
  school_id,
  title,
  slug,
  subject,
  level,
  teacher,
  pdf_url,
  published_at,
  view_count
)
select
  s.id,
  e.title,
  e.slug,
  e.subject,
  e.level,
  e.teacher,
  e.pdf_url,
  e.published_at,
  e.view_count
from public.schools s
join (
  values
    (
      'ibn-abbad',
      'Contrôle continu — Mathématiques',
      'controle-continu-mathematiques',
      'Mathématiques',
      '1ère Bac',
      'Pr. Amine Benjelloun',
      'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      '2026-05-12T10:00:00Z'::timestamptz,
      1284
    ),
    (
      'ibn-sina',
      'Examen de Physique-Chimie',
      'examen-physique-chimie',
      'Physique-Chimie',
      '2ème Bac',
      'Pr. Sara El Amrani',
      'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      '2026-06-02T09:30:00Z'::timestamptz,
      956
    ),
    (
      'sahnoune',
      'Série avec correction — SVT',
      'serie-correction-svt',
      'SVT',
      'Tronc Commun',
      'Pr. Youssef Chakir',
      'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      '2026-04-20T14:00:00Z'::timestamptz,
      742
    ),
    (
      'abou-abbas-sebti',
      'Devoir surveillé — Français',
      'devoir-surveille-francais',
      'Français',
      '2ème année collège',
      'Pr. Nadia Tazi',
      'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      '2026-03-18T11:15:00Z'::timestamptz,
      511
    ),
    (
      'hassan-ii',
      'Examen blanc — Philosophie',
      'examen-blanc-philosophie',
      'Philosophie',
      '2ème Bac',
      'Pr. Karim Ouazzani',
      'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      '2026-06-28T08:45:00Z'::timestamptz,
      1630
    )
) as e(school_slug, title, slug, subject, level, teacher, pdf_url, published_at, view_count)
  on s.slug = e.school_slug
on conflict (school_id, slug) do nothing;
