"use client";

import { motion } from "framer-motion";
import { LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";

type BlurOverlayProps = {
  unlocked: boolean;
  onUnlockClick: () => void;
};

export function BlurOverlay({ unlocked, onUnlockClick }: BlurOverlayProps) {
  return (
    <motion.div
      aria-hidden={unlocked}
      initial={false}
      animate={{
        opacity: unlocked ? 0 : 1,
        backdropFilter: unlocked ? "blur(0px)" : "blur(8px)",
      }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`absolute inset-0 z-10 flex items-center justify-center bg-white/55 ${
        unlocked ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: unlocked ? 0 : 1, y: unlocked ? 8 : 0 }}
        transition={{ duration: 0.45 }}
        className="mx-4 max-w-md rounded-2xl border border-white/70 bg-white/90 p-6 text-center shadow-lg backdrop-blur"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <LockKeyhole className="h-5 w-5" />
        </div>
        <h2 className="text-xl font-semibold text-zinc-900">
          Consultez gratuitement cet examen
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          Remplissez le formulaire pour débloquer la lecture complète.
        </p>
        <Button
          type="button"
          size="lg"
          className="mt-5 w-full sm:w-auto"
          onClick={onUnlockClick}
        >
          Voir l&apos;examen
        </Button>
      </motion.div>
    </motion.div>
  );
}
