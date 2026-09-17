import { useEffect, useState } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import Feed from "./pages/Feed";
import Bookmarks from "./pages/Bookmarks";
import ArticleDetail from "./pages/ArticleDetail";
import About from "./pages/About";
import BottomNav from "./components/BottomNav";
import { getStoredTheme, setStoredTheme } from "./utils/storage";

function Shell({ theme, onToggleTheme }) {
  const location = useLocation();
  const isDetail = location.pathname.startsWith("/article/");

  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Feed theme={theme} onToggleTheme={onToggleTheme} />} />
        <Route path="/bookmarks" element={<Bookmarks theme={theme} onToggleTheme={onToggleTheme} />} />
        <Route path="/article/:id" element={<ArticleDetail />} />
        <Route path="/about" element={<About />} />
      </Routes>
      {!isDetail && <BottomNav />}
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(getStoredTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    setStoredTheme(theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }

  return (
    <HashRouter>
      <Shell theme={theme} onToggleTheme={toggleTheme} />
    </HashRouter>
  );
}
