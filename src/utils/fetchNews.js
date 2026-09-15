import { cacheArticles, getCachedArticles } from "./storage";
import { getSampleFor } from "../data/sampleArticles";

const RSS2JSON_ENDPOINT = "https://api.rss2json.com/v1/api.json";

// Set an rss2json.com API key here if you have one — the free tier works
// without a key at low volume, but a key raises the request ceiling.
const API_KEY = "";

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
