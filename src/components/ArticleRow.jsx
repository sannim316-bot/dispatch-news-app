import { Link } from "react-router-dom";
import { timeAgo } from "../utils/time";

function BookmarkIcon({ filled }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
      <path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z" />
    </svg>
  );
}

export default function ArticleRow({ article, saved, onToggleSave }) {
  return (
    <div className="article-row" style={{ "--row-color": article.color || "transparent" }}>
      <Link to={`/article/${encodeURIComponent(article.id)}`} className="article-row__body" state={{ article }}>
        <div className="article-row__title">{article.title}</div>
        <div className="article-row__meta">
          {article.source}
          {article.pubDate ? `, ${timeAgo(article.pubDate)}` : ""}
        </div>
        {article.description && (
          <div className="article-row__desc">{article.description}</div>
        )}
      </Link>
      {article.thumbnail && (
        <img className="article-row__thumb" src={article.thumbnail} alt="" loading="lazy" />
      )}
      <button
        className={`bookmark-btn ${saved ? "saved" : ""}`}
        onClick={() => onToggleSave(article)}
        aria-label={saved ? "Remove bookmark" : "Save article"}
      >
        <BookmarkIcon filled={saved} />
      </button>
    </div>
  );
}
