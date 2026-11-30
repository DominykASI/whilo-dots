import { createFileRoute, notFound } from "@tanstack/solid-router";
import { ArticlePage } from "../../components/content/ArticlePage";
import { USE_CASE_FAQS } from "../../content/use-cases/faqs";
import { type CollectionArticle, findArticle } from "../../lib/content-collection";
import { articleHead } from "../../lib/content-metadata";
import { faqStructuredData } from "../../lib/landing-faq";
import { USE_CASES_COLLECTION } from "../../lib/use-cases";

// In `loader` for the reason given in routes/news/$slug.tsx: an unknown slug is a
// real not-found response, not a 200 with an error card.
function loadUseCase(slug: string): CollectionArticle {
  const article = findArticle(USE_CASES_COLLECTION, slug);
  if (!article) throw notFound();
  return article;
}

export const Route = createFileRoute("/use-cases/$slug")({
  loader: ({ params }) => loadUseCase(params.slug),
  head: ({ loaderData, match }) => {
    if (!loaderData) return {};
    const head = articleHead(USE_CASES_COLLECTION, loaderData, match.context.siteUrl);
    const faq = USE_CASE_FAQS[loaderData.slug];
    return faq ? { ...head, meta: [...head.meta, { "script:ld+json": faqStructuredData(faq) }] } : head;
  },
  component: UseCaseRoute,
});

function UseCaseRoute() {
  const article = Route.useLoaderData();
  return <ArticlePage collection={USE_CASES_COLLECTION} article={article()} />;
}
