const BOOKMARKS_KEY = "dispatch:bookmarks";
const CACHE_PREFIX = "dispatch:cache:";
const THEME_KEY = "dispatch:theme";
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// ---- Bookmarks ----
export function getBookmarks() {
  return safeParse(localStorage.getItem(BOOKMARKS_KEY), []);
}

export function isBookmarked(articleId) {
  return getBookmarks().some((a) => a.id === articleId);
}

export function toggleBookmark(article) {
  const current = getBookmarks();
  const exists = current.some((a) => a.id === article.id);
  const next = exists
    ? current.filter((a) => a.id !== article.id)
    : [{ ...article, savedAt: Date.now() }, ...current];
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
  return !exists;
}

// ---- Article cache (per category, so last-seen content works offline) ----
export function cacheArticles(categoryId, articles) {
  localStorage.setItem(
    CACHE_PREFIX + categoryId,
    JSON.stringify({ articles, fetchedAt: Date.now() })
  );
}

export function getCachedArticles(categoryId) {
  const data = safeParse(localStorage.getItem(CACHE_PREFIX + categoryId), null);
  if (!data) return null;
  return { ...data, isStale: Date.now() - data.fetchedAt > CACHE_TTL_MS };
}

// ---- Theme ----
export function getStoredTheme() {
  return localStorage.getItem(THEME_KEY) || "light";
}

export function setStoredTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}
