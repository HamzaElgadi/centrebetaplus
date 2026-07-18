"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BlurOverlay } from "@/components/exam/BlurOverlay";
import { ExamHeader } from "@/components/exam/ExamHeader";
import { StudentLeadForm } from "@/components/exam/StudentLeadForm";
import { SuccessAnimation } from "@/components/exam/SuccessAnimation";
import { examUnlockStorageKey } from "@/lib/constants";
import type { ExamWithSchool, School } from "@/types/exam";

const PDFViewer = dynamic(
  () =>
    import("@/components/exam/PDFViewer").then((module) => module.PDFViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[420px] items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-100 text-sm text-zinc-500">
        Préparation du visualiseur…
      </div>
    ),
  },
);

type ExamViewerProps = {
  exam: ExamWithSchool;
  schools: Pick<School, "name" | "slug">[];
};

export function ExamViewer({ exam, schools }: ExamViewerProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const key = examUnlockStorageKey(exam.id);
    const alreadyUnlocked = sessionStorage.getItem(key) === "1";
    setUnlocked(alreadyUnlocked);
    setReady(true);
  }, [exam.id]);

  function handleUnlockSuccess() {
    sessionStorage.setItem(examUnlockStorageKey(exam.id), "1");
    setUnlocked(true);
    setShowSuccess(true);
  }

  return (
    <div className="space-y-8">
      <ExamHeader exam={exam} />

      <AnimatePresence>{showSuccess && <SuccessAnimation show />}</AnimatePresence>

      <section className="relative">
        {ready && <PDFViewer url={exam.pdf_url} unlocked={unlocked} />}
        {ready && (
          <BlurOverlay
            unlocked={unlocked}
            onUnlockClick={() => setDialogOpen(true)}
          />
        )}
      </section>

      <StudentLeadForm
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        examId={exam.id}
        defaultSchoolSlug={exam.school.slug}
        schools={schools}
        onSuccess={handleUnlockSuccess}
      />
    </div>
  );
}
