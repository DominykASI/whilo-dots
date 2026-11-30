import { createFileRoute } from "@tanstack/solid-router";
import { CollectionIndexPage } from "../../components/content/CollectionIndexPage";
import { ARTICLES_COLLECTION } from "../../lib/articles";
import { collectionIndexHead } from "../../lib/content-metadata";

export const Route = createFileRoute("/articles/")({
  head: ({ match }) => collectionIndexHead(ARTICLES_COLLECTION, match.context.siteUrl),
  component: ArticlesIndexRoute,
});

function ArticlesIndexRoute() {
  return <CollectionIndexPage collection={ARTICLES_COLLECTION} />;
}
