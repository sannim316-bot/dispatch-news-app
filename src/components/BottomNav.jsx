import { NavLink } from "react-router-dom";

function FeedIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="14" y2="18" />
    </svg>
  );
}

function BookmarkTabIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z" />
    </svg>
  );
}

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink
        to="/"
        end
        className={({ isActive }) => `bottom-nav__item ${isActive ? "active" : ""}`}
      >
        <FeedIcon />
        Feed
      </NavLink>
      <NavLink
        to="/bookmarks"
        className={({ isActive }) => `bottom-nav__item ${isActive ? "active" : ""}`}
      >
        <BookmarkTabIcon />
        Saved
      </NavLink>
    </nav>
  );
}
