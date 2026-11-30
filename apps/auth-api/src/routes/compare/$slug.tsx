import { createFileRoute, notFound } from "@tanstack/solid-router";
import { Show } from "solid-js";
import { CompareArticlePage } from "../../components/compare/CompareArticlePage";
import { ArticlePage } from "../../components/content/ArticlePage";
import { COMPARISONS } from "../../content/compare";
import { WHILO_VS_FAQS } from "../../content/seo/faqs";
import { COMPARE_COLLECTION } from "../../lib/compare";
import { articleUrl, type CollectionArticle, findArticle } from "../../lib/content-collection";
import { articleHead } from "../../lib/content-metadata";
import { faqStructuredData } from "../../lib/landing-faq";

// Two kinds of page share /compare/$slug: the data comparisons in COMPARISONS,
// drawn by CompareArticlePage, and the "whilo-vs-*" prose pages in
// src/content/seo, drawn by the ordinary article page. The lookup is in
// `loader` for the reason given in routes/news/$slug.tsx: an unknown slug is a
// real not-found response, not a 200 with an error card.
// `loader` and `head` stay in the bundle of every page, so they import the comparisons when they
// run. Only `component` goes to the chunk of this route, so it can import them at the top.
async function loadComparison(slug: string): Promise<CollectionArticle> {
  const article = findArticle(COMPARE_COLLECTION, slug);
  if (!article) throw notFound();
  const { COMPARISONS } = await import("../../content/compare");
  if (COMPARISONS[slug]) return article;
  const { WHILO_VS_BODIES } = await import("../../content/seo");
  if (WHILO_VS_BODIES[slug]) return article;
  throw notFound();
}

export const Route = createFileRoute("/compare/$slug")({
  loader: ({ params }) => loadComparison(params.slug),
  head: async ({ loaderData, match }) => {
    if (!loaderData) return {};
    const siteUrl = match.context.siteUrl;
    const [{ COMPARISONS }, { comparisonFaqStructuredData, roundupAppAnchor, roundupItemListStructuredData }] =
      await Promise.all([import("../../content/compare"), import("../../content/compare/comparison")]);
    const page = COMPARISONS[loaderData.slug];
    if (!page) {
      // A prose "whilo-vs-*" page. Its questions live in content/seo/faqs.ts, the
      // same list its body renders, so the JSON-LD cannot disagree with the page.
      const faq = WHILO_VS_FAQS[loaderData.slug];
      if (!faq) return {};
      const head = articleHead(COMPARE_COLLECTION, loaderData, siteUrl);
      return { ...head, meta: [...head.meta, { "script:ld+json": faqStructuredData(faq) }] };
    }
    const head = articleHead(COMPARE_COLLECTION, loaderData, siteUrl, "featured");
    // Each app in a roundup points to its own entry on the page, so no two items share
    // a URL. Whilo points to the home page.
    const pageUrl = articleUrl(COMPARE_COLLECTION, loaderData.slug, siteUrl);
    const itemList =
      page.kind === "roundup"
        ? [
            roundupItemListStructuredData(page, loaderData.title, (app) =>
              app.mark === "openbot" ? new URL("/", siteUrl).toString() : `${pageUrl}#${roundupAppAnchor(app)}`,
            ),
          ]
        : [];
    return {
      ...head,
      meta: [
        ...head.meta,
        { "script:ld+json": comparisonFaqStructuredData(page) },
        ...itemList.map((data) => ({ "script:ld+json": data })),
      ],
    };
  },
  component: ComparisonRoute,
});

function ComparisonRoute() {
  const article = Route.useLoaderData();
  return (
    // Keyed: a link from one comparison to another keeps this route mounted, and
    // CompareArticlePage picks its layout once, so each page gets a fresh tree.
    <Show
      when={COMPARISONS[article().slug]}
      keyed
      fallback={<ArticlePage collection={COMPARE_COLLECTION} article={article()} />}
    >
      {(page) => <CompareArticlePage collection={COMPARE_COLLECTION} article={article()} page={page} />}
    </Show>
  );
}
