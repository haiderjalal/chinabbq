// Shown instantly while a route loads, so the page never looks frozen.
export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-smoke-950" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-smoke-700 border-t-ember-500" />
        <p className="text-xs uppercase tracking-[0.3em] text-smoke-400">Loading</p>
      </div>
    </div>
  );
}
