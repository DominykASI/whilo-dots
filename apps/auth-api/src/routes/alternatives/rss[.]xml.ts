import { createFileRoute } from "@tanstack/solid-router";
import { ALTERNATIVES_COLLECTION } from "../../lib/alternatives";
import { contentRssResponse } from "../../server/content-feed";

export const Route = createFileRoute("/alternatives/rss.xml")({
  server: { handlers: { GET: () => contentRssResponse(ALTERNATIVES_COLLECTION) } },
});
