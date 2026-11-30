import { createFileRoute, notFound } from "@tanstack/solid-router";
import { ArticlePage } from "../../components/content/ArticlePage";
import { ALTERNATIVES_FAQS } from "../../content/alternatives/faqs";
import { ALTERNATIVES_COLLECTION } from "../../lib/alternatives";
import { type CollectionArticle, findArticle } from "../../lib/content-collection";
import { articleHead } from "../../lib/content-metadata";
import { faqStructuredData } from "../../lib/landing-faq";

// In `loader` for the reason given in routes/news/$slug.tsx: an unknown slug is a
// real not-found response, not a 200 with an error card.
function loadAlternative(slug: string): CollectionArticle {
  const article = findArticle(ALTERNATIVES_COLLECTION, slug);
  if (!article) throw notFound();
  return article;
}

export const Route = createFileRoute("/alternatives/$slug")({
  loader: ({ params }) => loadAlternative(params.slug),
  head: ({ loaderData, match }) => {
    if (!loaderData) return {};
    const head = articleHead(ALTERNATIVES_COLLECTION, loaderData, match.context.siteUrl);
    const faq = ALTERNATIVES_FAQS[loaderData.slug];
    return faq ? { ...head, meta: [...head.meta, { "script:ld+json": faqStructuredData(faq) }] } : head;
  },
  component: AlternativeRoute,
});

function AlternativeRoute() {
  const article = Route.useLoaderData();
  return <ArticlePage collection={ALTERNATIVES_COLLECTION} article={article()} />;
}
