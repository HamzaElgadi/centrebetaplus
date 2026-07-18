"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

type SuccessAnimationProps = {
  show: boolean;
};

export function SuccessAnimation({ show }: SuccessAnimationProps) {
  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      className="mb-4 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-800"
    >
      <CheckCircle2 className="h-5 w-5 shrink-0" />
      <p className="text-sm font-medium">
        Accès débloqué. Vous pouvez consulter l&apos;examen ci-dessous.
      </p>
    </motion.div>
  );
}
