import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { categoryPath, findCategory } from "@/lib/catalogue";

export const Route = createFileRoute("/products/$category")({
  beforeLoad: ({ params }) => {
    const c = findCategory(params.category);
    if (!c) throw notFound();
    throw redirect({ to: categoryPath(c), replace: true });
  },
  component: () => null,
});
