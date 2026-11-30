import { createFileRoute } from "@tanstack/solid-router";
import { USE_CASES_COLLECTION } from "../../lib/use-cases";
import { contentRssResponse } from "../../server/content-feed";

export const Route = createFileRoute("/use-cases/rss.xml")({
  server: { handlers: { GET: () => contentRssResponse(USE_CASES_COLLECTION) } },
});
