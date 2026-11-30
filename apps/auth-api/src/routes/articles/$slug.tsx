import { createFileRoute, notFound } from "@tanstack/solid-router";
import { ArticlePage } from "../../components/content/ArticlePage";
import { ARTICLES_FAQS } from "../../content/articles/faqs";
import { ARTICLES_COLLECTION } from "../../lib/articles";
import { type CollectionArticle, findArticle } from "../../lib/content-collection";
import { articleHead } from "../../lib/content-metadata";
import { faqStructuredData } from "../../lib/landing-faq";

// In `loader` for the reason given in routes/news/$slug.tsx: an unknown slug is a
// real not-found response, not a 200 with an error card.
function loadArticle(slug: string): CollectionArticle {
  const article = findArticle(ARTICLES_COLLECTION, slug);
  if (!article) throw notFound();
  return article;
}

export const Route = createFileRoute("/articles/$slug")({
  loader: ({ params }) => loadArticle(params.slug),
  head: ({ loaderData, match }) => {
    if (!loaderData) return {};
    const head = articleHead(ARTICLES_COLLECTION, loaderData, match.context.siteUrl);
    const faq = ARTICLES_FAQS[loaderData.slug];
    return faq ? { ...head, meta: [...head.meta, { "script:ld+json": faqStructuredData(faq) }] } : head;
  },
  component: ArticleRoute,
});

function ArticleRoute() {
  const article = Route.useLoaderData();
  return <ArticlePage collection={ARTICLES_COLLECTION} article={article()} />;
}
