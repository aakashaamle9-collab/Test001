type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export function scheduleIdle(callback: () => void, timeoutMs = 1500) {
  const idleWindow = window as IdleWindow;
  let idleId: number | undefined;
  let cancelled = false;
  const timerId = window.setTimeout(run, timeoutMs);

  function run() {
    if (cancelled) return;
    cancelled = true;
    window.clearTimeout(timerId);
    callback();
  }

  if (idleWindow.requestIdleCallback) {
    idleId = idleWindow.requestIdleCallback(run, { timeout: timeoutMs });
  }

  return () => {
    cancelled = true;
    window.clearTimeout(timerId);
    if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
  };
}
