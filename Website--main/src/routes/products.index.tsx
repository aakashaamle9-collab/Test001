import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const ProductsIndexPage = lazy(() => import("@/pages/ProductsIndexPage"));

export const Route = createFileRoute("/products/")({
  component: () => (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ProductsIndexPage />
    </Suspense>
  ),
});
