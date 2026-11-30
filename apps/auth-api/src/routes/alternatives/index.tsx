import { createFileRoute } from "@tanstack/solid-router";
import { CollectionIndexPage } from "../../components/content/CollectionIndexPage";
import { ALTERNATIVES_COLLECTION } from "../../lib/alternatives";
import { collectionIndexHead } from "../../lib/content-metadata";

export const Route = createFileRoute("/alternatives/")({
  head: ({ match }) => collectionIndexHead(ALTERNATIVES_COLLECTION, match.context.siteUrl),
  component: AlternativesIndexRoute,
});

function AlternativesIndexRoute() {
  return <CollectionIndexPage collection={ALTERNATIVES_COLLECTION} />;
}
