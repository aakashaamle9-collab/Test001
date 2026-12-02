import { createFileRoute, notFound } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { findProduct } from "@/lib/catalogue";

const ProductDetailPage = lazy(() => import("@/pages/ProductDetailPage"));

export const Route = createFileRoute("/$category/$product")({
  loader: ({ params }) => {
    const found = findProduct(params.category, params.product);
    if (!found) throw notFound();
    return found;
  },
  component: function ProductRouteComponent() {
    const { category, product } = Route.useLoaderData();
    return (
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <ProductDetailPage category={category} product={product} />
      </Suspense>
    );
  },
});
