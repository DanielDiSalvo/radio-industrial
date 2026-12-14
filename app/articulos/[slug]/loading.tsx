export default function ArticleLoading() {
  return (
    <main
      aria-busy="true"
      className="mx-auto min-h-[60vh] max-w-4xl px-5 py-20 lg:px-8"
    >
      <p
        role="status"
        className="font-mono text-xs uppercase tracking-widest text-accent"
      >
        Cargando lectura…
      </p>

      <div
        aria-hidden="true"
        className="mt-8 space-y-5 motion-safe:animate-pulse"
      >
        <div className="h-14 w-3/4 bg-surface" />
        <div className="h-6 w-full bg-surface" />
        <div className="h-6 w-5/6 bg-surface" />
      </div>
    </main>
  );
}
