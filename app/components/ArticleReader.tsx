"use client";

import Link from "next/link";
import Header from "./Header";
import { useRadio } from "./RadioProvider";
import { articles, type Article } from "../data/articles";

type ArticleReaderProps = {
  article: Article;
};

export default function ArticleReader({ article }: ArticleReaderProps) {
  const { startListening } = useRadio();

  const relatedArticles = articles.filter((item) => item.slug !== article.slug);

  return (
    <>
      <Header activePath="/articulos" onListen={startListening} />

      <main>
        <article>
          <header className="relative isolate overflow-hidden border-b border-border">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[url('/images/hero-industrial.png')] bg-cover bg-center"
            >
              <div className="absolute inset-0 bg-black/80" />
            </div>

            <div className="mx-auto max-w-4xl px-5 py-12 lg:px-8 lg:py-20">
              <Link
                href="/#articles-title"
                className="inline-flex min-h-11 items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors hover:text-accent"
              >
                <span aria-hidden="true">←</span>
                Volver a las lecturas
              </Link>

              <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {article.category}
              </p>

              <h1 className="mt-5 max-w-3xl font-display text-5xl font-bold uppercase leading-tight sm:text-6xl lg:text-7xl">
                {article.title}
                <span className="text-accent">.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                {article.excerpt}
              </p>
            </div>
          </header>

          <div className="mx-auto max-w-3xl space-y-12 px-5 py-12 lg:px-8 lg:py-16">
            {article.sections.map((section, index) => (
              <section
                key={section.heading}
                aria-labelledby={`article-section-${index}`}
              >
                <h2
                  id={`article-section-${index}`}
                  className="border-l-4 border-accent pl-4 font-display text-3xl font-semibold sm:text-4xl"
                >
                  {section.heading}
                </h2>

                <div className="mt-6 space-y-5">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-8 text-foreground/85"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <aside
              aria-label="Explorar el archivo sonoro"
              className="border border-border bg-surface p-6"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                Seguí explorando
              </p>

              <p className="mt-3 text-sm leading-7 text-muted">
                Encontrá nuevas escuchas en nuestro archivo sonoro. Podés
                recorrer la radio mientras la música sigue sonando.
              </p>

              <Link
                href="/archivo"
                className="mt-4 inline-flex min-h-11 items-center gap-3 font-mono text-xs uppercase tracking-wider transition-colors hover:text-accent"
              >
                Explorar el archivo
                <span aria-hidden="true">↗</span>
              </Link>
            </aside>
          </div>
        </article>

        <section
          aria-labelledby="related-articles-title"
          className="border-t border-border bg-surface/30"
        >
          <div className="mx-auto max-w-4xl px-5 py-12 lg:px-8">
            <h2
              id="related-articles-title"
              className="font-display text-3xl font-semibold uppercase"
            >
              Otras lecturas
              <span className="text-accent">.</span>
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((item) => (
                <Link
                  key={item.slug}
                  href={`/articulos/${item.slug}`}
                  className="border border-border bg-background p-5 transition-colors hover:border-accent"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {item.category}
                  </p>

                  <h3 className="mt-3 font-display text-2xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.excerpt}
                  </p>

                  <span aria-hidden="true" className="mt-4 block text-accent">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
