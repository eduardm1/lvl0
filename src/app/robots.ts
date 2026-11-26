import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Everyone may read the public pages, AI answer engines included (GEO). The API is off-limits. */
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/"];
  const answerEngines = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow }, ...answerEngines.map((userAgent) => ({ userAgent, allow: "/", disallow }))],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
