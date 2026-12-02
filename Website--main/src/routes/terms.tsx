import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const TermsPage = lazy(() => import("@/pages/TermsPage"));

export const Route = createFileRoute("/terms")({
  component: () => (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <TermsPage />
    </Suspense>
  ),
});
