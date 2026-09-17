import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/feeds";

function SearchIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="11" x2="12" y2="16" />
      <circle cx="12" cy="8" r="0.5" fill="currentColor" />
    </svg>
  );
}

export default function Header({
  query,
  onQueryChange,
  showSearch,
  onToggleSearch,
  selectedCategory,
  onSelectCategory,
  theme,
  onToggleTheme,
  showCategories,
}) {
  return (
    <header className="app-header">
      <div className="app-header__row">
        <span className="app-header__mark">Dispatch</span>
        <div className="app-header__actions">
          <Link to="/about" className="icon-btn" aria-label="About and contact">
            <InfoIcon />
          </Link>
          <button className="icon-btn" onClick={onToggleTheme} aria-label="Toggle dark mode">
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            className={`icon-btn ${showSearch ? "active" : ""}`}
            onClick={onToggleSearch}
            aria-label="Search articles"
          >
            <SearchIcon />
          </button>
        </div>
      </div>

      {showSearch && (
        <div className="search-bar">
          <input
            autoFocus
            type="text"
            placeholder="Search this feed"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </div>
      )}

      {showCategories && (
        <div className="chip-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`chip ${selectedCategory === cat.id ? "selected" : ""}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
