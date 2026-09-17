import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { timeAgo, absoluteDate } from "../utils/time";
import { getBookmarks, isBookmarked, toggleBookmark } from "../utils/storage";
import { CATEGORIES } from "../data/feeds";

function BackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function BookmarkIcon({ filled }) {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
      <path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z" />
    </svg>
  );
}

export default function ArticleDetail() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const article =
    location.state?.article ||
    getBookmarks().find((a) => a.id === decodeURIComponent(id));

  const [saved, setSaved] = useState(article ? isBookmarked(article.id) : false);

  if (!article) {
    return (
      <div className="detail-body">
        <p>This article isn't available offline. Connect to the internet and open it from the feed.</p>
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <BackIcon /> Back
        </button>
      </div>
    );
  }

  const categoryLabel =
    CATEGORIES.find((c) => c.id === article.category)?.label || article.category;

  return (
    <>
      <div className="detail-header">
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Back">
          <BackIcon />
        </button>
        <button
          className={`icon-btn ${saved ? "active" : ""}`}
          style={{ marginLeft: "auto" }}
          onClick={() => setSaved(toggleBookmark(article))}
          aria-label={saved ? "Remove bookmark" : "Save article"}
        >
          <BookmarkIcon filled={saved} />
        </button>
      </div>
      <div className="detail-body">
        <div className="detail-body__category">{categoryLabel}</div>
        <h1 className="detail-body__title">{article.title}</h1>
        <div className="detail-body__meta">
          Originally published by {article.source}
          {article.pubDate ? ` — ${absoluteDate(article.pubDate)} (${timeAgo(article.pubDate)})` : ""}
        </div>
        {article.thumbnail && (
          <img
            src={article.thumbnail}
            alt=""
            style={{ width: "100%", borderRadius: 8, marginBottom: 18 }}
          />
        )}
        <p className="detail-body__desc">{article.description}</p>
        {article.link && (
          <a
            className="detail-body__link"
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the full story
          </a>
        )}
      </div>
    </>
  );
}
