import { createFileRoute } from "@tanstack/solid-router";
import { CollectionIndexPage } from "../../components/content/CollectionIndexPage";
import { collectionIndexHead } from "../../lib/content-metadata";
import { USE_CASES_COLLECTION } from "../../lib/use-cases";

export const Route = createFileRoute("/use-cases/")({
  head: ({ match }) => collectionIndexHead(USE_CASES_COLLECTION, match.context.siteUrl),
  component: UseCasesIndexRoute,
});

function UseCasesIndexRoute() {
  return <CollectionIndexPage collection={USE_CASES_COLLECTION} />;
}
