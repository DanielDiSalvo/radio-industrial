import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleReader from "../../components/ArticleReader";
import { articles, getArticleBySlug } from "../../data/articles";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Artículo no encontrado | Radio Industrial",
    };
  }

  return {
    title: `${article.title} | Radio Industrial`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return <ArticleReader article={article} />;
}
