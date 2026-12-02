import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useState } from "react";

import { reportClientError } from "../lib/error-reporting";
import { Preloader } from "../components/site/Preloader";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";
import { FloatingActions } from "../components/site/FloatingActions";
import { ScrollProgress } from "../components/motion/ScrollProgress";

const FullscreenMenu = lazy(() =>
  import("../components/site/Menu").then((m) => ({ default: m.FullscreenMenu })),
);
const Cursor = lazy(() => import("../components/site/Cursor").then((m) => ({ default: m.Cursor })));
const SmoothScroll = lazy(() =>
  import("../components/motion/SmoothScroll").then((m) => ({ default: m.SmoothScroll })),
);
const ParticleTrail = lazy(() =>
  import("../components/motion/ParticleTrail").then((m) => ({ default: m.ParticleTrail })),
);

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

function RouteFallback() {
  return (
    <div className="min-h-[60vh] grid place-items-center bg-background" aria-busy="true">
      <span className="text-xs uppercase tracking-[0.32em] text-copper-light/70">Loading…</span>
    </div>
  );
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportClientError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopMotionReady, setDesktopMotionReady] = useState(false);
  const [particleTrailReady, setParticleTrailReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setParticleTrailReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const idleWindow = window as IdleWindow;
    let idleId: number | undefined;
    const enableMotion = () => {
      window.clearTimeout(timerId);
      setDesktopMotionReady(true);
    };
    const timerId = window.setTimeout(enableMotion, 1500);
    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(enableMotion, { timeout: 1500 });
    }

    return () => {
      window.clearTimeout(timerId);
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-foreground">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Preloader />
        {particleTrailReady && (
          <Suspense fallback={null}>
            <ParticleTrail />
          </Suspense>
        )}
        {desktopMotionReady && (
          <Suspense fallback={null}>
            <SmoothScroll />
            <Cursor />
          </Suspense>
        )}
        <ScrollProgress />
        <Header onOpenMenu={() => setMenuOpen(true)} />
        {menuOpen && (
          <Suspense fallback={null}>
            <FullscreenMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
          </Suspense>
        )}
        <main id="main-content" className="relative">
          <Suspense fallback={<RouteFallback />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </QueryClientProvider>
  );
}
