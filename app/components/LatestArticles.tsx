import Link from "next/link";
import { articles } from "../data/articles";

export default function LatestArticles() {
  return (
    <section
      aria-labelledby="articles-title"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <div className="mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            Más allá de la señal
          </p>

          <h2
            id="articles-title"
            className="mt-3 font-display text-4xl font-bold uppercase sm:text-5xl"
          >
            Lecturas del underground
            <span className="text-accent">.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
            Ideas, sonidos y otras formas de escuchar. Una pausa para explorar
            lo que hay detrás del ruido.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {articles.map((article, index) => (
            <article
              key={article.slug}
              className="group relative flex min-w-0 flex-col overflow-hidden border border-border bg-surface/40 p-6 transition-colors hover:border-accent"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-accent"
              />

              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  {article.category}
                </p>

                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-muted"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-semibold leading-tight">
                {article.title}
              </h3>

              <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                {article.excerpt}
              </p>

              <Link
                href={`/articulos/${article.slug}`}
                aria-label={`Leer artículo: ${article.title}`}
                className="mt-6 flex min-h-11 items-center justify-between gap-4 border-t border-border pt-4 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:text-accent"
              >
                Leer artículo
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
