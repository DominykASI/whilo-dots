import { createFileRoute } from "@tanstack/solid-router";
import { ARTICLES_COLLECTION } from "../../lib/articles";
import { contentRssResponse } from "../../server/content-feed";

export const Route = createFileRoute("/articles/rss.xml")({
  server: { handlers: { GET: () => contentRssResponse(ARTICLES_COLLECTION) } },
});
