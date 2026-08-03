"use client";

import { useRouter } from "next/navigation";
import { CustomBoardBuilder } from "@/components/board/CustomBoardBuilder";

export default function BuilderPage() {
  const router = useRouter();

  return (
    <CustomBoardBuilder
      onAskAICoachWithBoard={(description) => {
        router.push(`/coach?q=${encodeURIComponent(description)}`);
      }}
    />
  );
}
