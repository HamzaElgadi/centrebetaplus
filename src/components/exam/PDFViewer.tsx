"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

type PDFViewerProps = {
  url: string;
  unlocked: boolean;
};

export function PDFViewer({ url, unlocked }: PDFViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(720);
  const [numPages, setNumPages] = useState(0);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateWidth = () => {
      setWidth(Math.max(280, Math.min(820, node.clientWidth - 24)));
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const pagesToRender = unlocked ? numPages || 1 : 1;

  return (
    <motion.div
      initial={{ opacity: 0.85, scale: 0.985 }}
      animate={{
        opacity: 1,
        scale: unlocked ? 1 : 0.99,
      }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100"
    >
      <div ref={containerRef} className="max-h-[70vh] overflow-auto">
        <Document
          file={url}
          loading={
            <div className="flex min-h-[420px] items-center justify-center gap-2 text-sm text-zinc-500">
              <Loader2 className="h-4 w-4 animate-spin" />
              Chargement du document…
            </div>
          }
          onLoadSuccess={({ numPages: pages }) => {
            setNumPages(pages);
            setLoadError(null);
          }}
          onLoadError={() => {
            setLoadError(
              "Impossible de charger le PDF. Réessayez dans un instant.",
            );
          }}
          className="flex flex-col items-center gap-4 py-4"
        >
          {loadError ? (
            <p className="px-4 py-16 text-center text-sm text-red-600">
              {loadError}
            </p>
          ) : (
            Array.from({ length: pagesToRender }, (_, index) => (
              <Page
                key={`page-${index + 1}`}
                pageNumber={index + 1}
                width={width}
                className="shadow-sm"
                renderTextLayer={unlocked}
                renderAnnotationLayer={unlocked}
              />
            ))
          )}
        </Document>
      </div>
    </motion.div>
  );
}
