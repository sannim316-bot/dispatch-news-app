import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import ArticleRow from "../components/ArticleRow";
import DispatchCommunity from "../components/DispatchCommunity";
import { CATEGORIES, DEFAULT_CATEGORY } from "../data/feeds";
import { loadCategory } from "../utils/fetchNews";
import { getBookmarks, toggleBookmark } from "../utils/storage";

export default function Feed({ theme, onToggleTheme }) {
  const [categoryId, setCategoryId] = useState(DEFAULT_CATEGORY);
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("loading");
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");

  const [bookmarkIds, setBookmarkIds] = useState(
    () => new Set(getBookmarks().map((article) => article.id))
  );

  const category = CATEGORIES.find((item) => item.id === categoryId);

  useEffect(() => {
    let cancelled = false;

    setStatus("loading");

    loadCategory(category).then((result) => {
      if (cancelled) return;

      setArticles(result.articles);
      setStatus(result.fromCache ? "offline" : "live");
    });

    return () => {
      cancelled = true;
    };
  }, [category]);

  const filtered = useMemo(() => {
    if (!query.trim()) return articles;

    const search = query.trim().toLowerCase();

    return articles.filter(
      (article) =>
        (article.title || "").toLowerCase().includes(search) ||
        (article.description || "").toLowerCase().includes(search)
    );
  }, [articles, query]);

  function handleToggleSave(article) {
    const nowSaved = toggleBookmark(article);

    setBookmarkIds((previous) => {
      const next = new Set(previous);

      if (nowSaved) {
        next.add(article.id);
      } else {
        next.delete(article.id);
      }

      return next;
    });
  }

  return (
    <>
      <Header
        query={query}
        onQueryChange={setQuery}
        showSearch={showSearch}
        onToggleSearch={() => setShowSearch((previous) => !previous)}
        selectedCategory={categoryId}
        onSelectCategory={setCategoryId}
        theme={theme}
        onToggleTheme={onToggleTheme}
        showCategories
      />

      <div className="feed-list">
        <DispatchCommunity />

        {status === "loading" && (
          <p className="status-line">
            Loading {category.label.toLowerCase()}…
          </p>
        )}

        {status === "offline" && (
          <p className="status-line">
            Showing saved copy — you're offline or the feed is unreachable.
          </p>
        )}

        {status !== "loading" && filtered.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__title">Nothing here</div>
            <p>No stories match "{query}" in this category.</p>
          </div>
        )}

        {filtered.map((article) => (
          <ArticleRow
            key={article.id}
            article={article}
            saved={bookmarkIds.has(article.id)}
            onToggleSave={handleToggleSave}
          />
        ))}
      </div>
    </>
  );
}