import { useEffect, useRef, useState } from "react";
import Search from "./Search.jsx";
import { lenis } from "../main.jsx";

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const ChevronIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const BookmarkIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 4h12v17l-6-4-6 4V4z" />
  </svg>
);

const SparkIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
    <path d="M18 15.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" />
  </svg>
);

const FilmIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4" />
  </svg>
);

const TvIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="m8 2 4 4 4-4" />
  </svg>
);

const TrendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m3 17 6-6 4 4 8-8" />
    <path d="M14 7h7v7" />
  </svg>
);

const FOCUSABLE = 'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

const NavBar = ({
  genres = [],
  selectedGenre,
  onSelectGenre,
  watchlistCount = 0,
  searchTerm,
  setSearchTerm,
  mediaType = "movie",
  onMediaChange,
  onSurprise,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [genreOpen, setGenreOpen] = useState(false);
  const genreRef = useRef(null);
  const sidebarRef = useRef(null);
  const closeRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!genreOpen) return undefined;
    const onPointerDown = (event) => {
      if (genreRef.current && !genreRef.current.contains(event.target)) setGenreOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setGenreOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [genreOpen]);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const toggleEl = toggleRef.current;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
        return;
      }
      if (event.key !== "Tab" || !sidebarRef.current) return;
      const focusable = sidebarRef.current.querySelectorAll(FOCUSABLE);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!sidebarRef.current.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    lenis.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lenis.start();
      document.body.style.overflow = "";
      toggleEl?.focus();
    };
  }, [sidebarOpen]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event) => {
      if (event.matches) setSidebarOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const goTo = (id) => {
    setSidebarOpen(false);
    setGenreOpen(false);
    const el = document.getElementById(id);
    if (el) lenis.scrollTo(el, { offset: -80, duration: 1.2 });
  };

  const pickGenre = (name) => {
    onSelectGenre(name);
    goTo("browse");
  };

  return (
    <header className="navbar">
      <a className="skip-link" href="#browse">Skip to movies</a>
      <div className="container navbar__inner">
        <a
          href="#top"
          className="brand"
          onClick={(event) => {
            event.preventDefault();
            lenis.scrollTo(0, { duration: 1.2 });
          }}
        >
          <img src="/logo.webp" alt="" width="72" height="72" />
          <span className="brand__name">Cine<span>Search</span></span>
        </a>

        <nav className="navbar__links" aria-label="Primary">
          <button
            type="button"
            className={`nav-link ${mediaType === "movie" ? "is-active" : ""}`}
            aria-current={mediaType === "movie" ? "page" : undefined}
            onClick={() => {
              onMediaChange?.("movie");
              goTo("browse");
            }}
          >
            Movies
          </button>
          <button
            type="button"
            className={`nav-link ${mediaType === "tv" ? "is-active" : ""}`}
            aria-current={mediaType === "tv" ? "page" : undefined}
            onClick={() => {
              onMediaChange?.("tv");
              goTo("browse");
            }}
          >
            TV
          </button>
          <div className="navbar__genre-wrap" ref={genreRef}>
            <button
              type="button"
              className={`nav-link ${genreOpen ? "is-open" : ""}`}
              onClick={() => setGenreOpen((open) => !open)}
              aria-expanded={genreOpen}
              aria-haspopup="menu"
            >
              Genres
              <ChevronIcon />
            </button>
            {genreOpen ? (
              <div className="genre-menu" role="menu" aria-label="Browse by genre">
                <button
                  type="button"
                  role="menuitem"
                  className={`genre-menu__item ${!selectedGenre ? "is-active" : ""}`}
                  onClick={() => pickGenre("")}
                >
                  All genres
                </button>
                {genres.map((genre) => (
                  <button
                    key={genre.id}
                    type="button"
                    role="menuitem"
                    className={`genre-menu__item ${selectedGenre === genre.name ? "is-active" : ""}`}
                    onClick={() => pickGenre(genre.name)}
                  >
                    {genre.name}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <button type="button" className="nav-link" onClick={() => goTo("trending")}>
            Trending
          </button>
          <button type="button" className="nav-link nav-link--watch" onClick={() => goTo("watchlist")}>
            Watchlist
            <span className="nav-count" aria-label={`${watchlistCount} saved`}>{watchlistCount}</span>
          </button>
        </nav>

        <div className="navbar__actions">
          <button type="button" className="navbar__surprise" onClick={onSurprise} aria-label="Surprise me with a random title">
            <SparkIcon />
          </button>
          <div className="navbar__search">
            <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} variant="compact" />
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="navbar__toggle"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-expanded={sidebarOpen}
            aria-controls="nav-sidebar"
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          >
            {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {sidebarOpen ? (
        <div className="sidebar">
          <div className="sidebar__scrim" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
          <aside
            id="nav-sidebar"
            ref={sidebarRef}
            className="sidebar__panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="sidebar__head">
              <span className="sidebar__title">Menu</span>
              <button
                ref={closeRef}
                type="button"
                className="sidebar__close"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close menu"
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="sidebar__links" aria-label="Mobile navigation">
              <button
                type="button"
                className={`sidebar__link ${mediaType === "movie" ? "is-active" : ""}`}
                aria-current={mediaType === "movie" ? "page" : undefined}
                onClick={() => {
                  onMediaChange?.("movie");
                  goTo("browse");
                }}
              >
                <FilmIcon /> Movies
              </button>
              <button
                type="button"
                className={`sidebar__link ${mediaType === "tv" ? "is-active" : ""}`}
                aria-current={mediaType === "tv" ? "page" : undefined}
                onClick={() => {
                  onMediaChange?.("tv");
                  goTo("browse");
                }}
              >
                <TvIcon /> TV
              </button>
              <button type="button" className="sidebar__link" onClick={() => goTo("trending")}>
                <TrendIcon /> Trending
              </button>
              <button type="button" className="sidebar__link" onClick={() => goTo("watchlist")}>
                <BookmarkIcon /> Watchlist
                <span className="nav-count">{watchlistCount}</span>
              </button>
            </nav>

            <div className="sidebar__section">
              <p className="sidebar__label">Genres</p>
              <div className="sidebar__genres">
                <button
                  type="button"
                  className={`chip ${!selectedGenre ? "is-active" : ""}`}
                  onClick={() => pickGenre("")}
                >
                  All
                </button>
                {genres.map((genre) => (
                  <button
                    key={genre.id}
                    type="button"
                    className={`chip ${selectedGenre === genre.name ? "is-active" : ""}`}
                    onClick={() => pickGenre(genre.name)}
                  >
                    {genre.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="sidebar__foot">
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => {
                  setSidebarOpen(false);
                  onSurprise?.();
                }}
              >
                <SparkIcon /> Surprise me
              </button>
            </div>
          </aside>
        </div>
      ) : null}
    </header>
  );
};

export default NavBar;
