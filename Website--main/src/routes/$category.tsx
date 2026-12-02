import { createFileRoute, notFound } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { findCategory } from "@/lib/catalogue";

const CategoryPage = lazy(() => import("@/pages/CategoryPage"));

export const Route = createFileRoute("/$category")({
  loader: ({ params }) => {
    const c = findCategory(params.category);
    if (!c) throw notFound();
    return { category: c };
  },
  component: function CategoryRouteComponent() {
    const { category } = Route.useLoaderData();
    return (
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <CategoryPage category={category} />
      </Suspense>
    );
  },
});
