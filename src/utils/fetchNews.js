import { cacheArticles, getCachedArticles } from "./storage";
import { getSampleFor } from "../data/sampleArticles";

const RSS2JSON_ENDPOINT = "https://api.rss2json.com/v1/api.json";

// Get a free key at https://rss2json.com/ and paste it below.
// Without a key, requests are rate-limited to ~10/hour per IP, which is
// what caused the Play Store review rejection — the reviewer's request
// got rate-limited and the app fell back to placeholder sample content.
const API_KEY = "q7e0ecvrrxpgcwfqh51uzoggr6huccbpwkwxhhma";

function normalize(item, category) {
  const cleanDescription = (item.description || "")
    .replace(/<[^>]+>/g, "")
    .trim()
    .slice(0, 220);

  return {
    id: item.guid || item.link,
    title: item.title,
    description: cleanDescription,
    link: item.link,
    pubDate: item.pubDate,
    thumbnail: item.thumbnail || item.enclosure?.link || null,
    source: category.sourceName,
    category: category.id,
    color: category.color,
  };
}

// Returns { articles, fromCache, isStale }
export async function loadCategory(category) {
  const cached = getCachedArticles(category.id);

  try {
    const url = `${RSS2JSON_ENDPOINT}?rss_url=${encodeURIComponent(
      category.rssUrl
    )}${API_KEY ? `&api_key=${API_KEY}` : ""}&count=25`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`rss2json responded ${res.status}`);
    const data = await res.json();
    if (data.status !== "ok" || !Array.isArray(data.items)) {
      throw new Error("Unexpected feed response");
    }

    const sourceName = data.feed?.title || category.label;
    const articles = data.items.map((item) =>
      normalize(item, { ...category, sourceName })
    );

    cacheArticles(category.id, articles);
    return { articles, fromCache: false, isStale: false };
  } catch (err) {
    if (cached) {
      return { articles: cached.articles, fromCache: true, isStale: cached.isStale };
    }
    // No network and nothing cached yet — never show a dead screen.
    return { articles: getSampleFor(category.id), fromCache: true, isStale: true };
  }
}
