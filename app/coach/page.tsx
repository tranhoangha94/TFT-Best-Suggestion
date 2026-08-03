"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AICoach } from "@/components/coach/AICoach";

function CoachContent() {
  const searchParams = useSearchParams();
  const initialQuestion = searchParams.get("q") ?? "";

  return <AICoach initialQuestion={initialQuestion} />;
}

export default function CoachPage() {
  return (
    <Suspense
      fallback={
        <div className="text-center py-16 text-sm text-slate-400">
          Đang tải Trợ lý AI Coach...
        </div>
      }
    >
      <CoachContent />
    </Suspense>
  );
}
