import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const PrivacyPage = lazy(() => import("@/pages/PrivacyPage"));

export const Route = createFileRoute("/privacy")({
  component: () => (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <PrivacyPage />
    </Suspense>
  ),
});
