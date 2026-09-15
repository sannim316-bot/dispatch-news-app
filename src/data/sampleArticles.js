// Shown only when a category has never loaded successfully and there is
// no cached copy yet — keeps the app from ever showing a dead blank screen.
export const SAMPLE_ARTICLES = {
  world: [
    {
      id: "sample-world-1",
      title: "Welcome to Dispatch",
      description:
        "This is a placeholder story. Once Dispatch connects to the internet, this space fills with live World headlines.",
      link: "",
      pubDate: new Date().toISOString(),
      source: "Dispatch",
      category: "world",
    },
  ],
};

export function getSampleFor(categoryId) {
  return SAMPLE_ARTICLES[categoryId] || SAMPLE_ARTICLES.world;
}
