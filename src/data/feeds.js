// Each category maps to a public RSS feed, fetched through rss2json.
// Swap sources or add categories here without touching any component.
export const CATEGORIES = [
  {
    id: "world",
    label: "World",
    color: "#2F4858",
    rssUrl: "http://feeds.bbci.co.uk/news/world/rss.xml",
  },
  {
    id: "tech",
    label: "Technology",
    color: "#3D5A80",
    rssUrl: "https://techcrunch.com/feed/",
  },
  {
    id: "business",
    label: "Business",
    color: "#6B5B3E",
    rssUrl: "http://feeds.bbci.co.uk/news/business/rss.xml",
  },
  {
    id: "science",
    label: "Science",
    color: "#3F6B5A",
    rssUrl: "http://feeds.bbci.co.uk/news/science_and_environment/rss.xml",
  },
  {
    id: "culture",
    label: "Culture",
    color: "#A85C32",
    rssUrl: "http://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml",
  },
];

export const DEFAULT_CATEGORY = "world";
