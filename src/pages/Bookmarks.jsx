import { useState } from "react";
import Header from "../components/Header";
import ArticleRow from "../components/ArticleRow";
import { getBookmarks, toggleBookmark } from "../utils/storage";

export default function Bookmarks({ theme, onToggleTheme }) {
  const [bookmarks, setBookmarks] = useState(getBookmarks());

  function handleToggleSave(article) {
    toggleBookmark(article);
    setBookmarks(getBookmarks());
  }

  return (
    <>
      <Header
        showSearch={false}
        theme={theme}
        onToggleTheme={onToggleTheme}
        showCategories={false}
      />
      <div className="feed-list">
        {bookmarks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__title">No saved stories yet</div>
            <p>Tap the bookmark icon on any article to keep it here for offline reading.</p>
          </div>
        ) : (
          bookmarks.map((article) => (
            <ArticleRow
              key={article.id}
              article={article}
              saved={true}
              onToggleSave={handleToggleSave}
            />
          ))
        )}
      </div>
    </>
  );
}
