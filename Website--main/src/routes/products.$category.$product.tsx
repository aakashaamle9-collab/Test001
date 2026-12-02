import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { findProduct, productPath } from "@/lib/catalogue";

export const Route = createFileRoute("/products/$category/$product")({
  beforeLoad: ({ params }) => {
    const found = findProduct(params.category, params.product);
    if (!found) throw notFound();
    throw redirect({ to: productPath(found.category, found.product), replace: true });
  },
  component: () => null,
});
