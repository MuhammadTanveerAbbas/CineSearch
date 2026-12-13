<div align="center">

  <img src="https://i.postimg.cc/nrhG0xY3/CineSearch.png" alt="CineSearch Logo" />
</div>

<div align="center">
  <h1>CineSearch - Movie Discovery Tool</h1>
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black&style=for-the-badge" height="40" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white&style=for-the-badge" height="40" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=black&style=for-the-badge" height="40" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TMDB_API-01B4E4?logo=tmdb&logoColor=white&style=for-the-badge" height="40" alt="TMDB API" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" height="40" alt="MIT License" />
</div>

---

### What is it

**CineSearch** is a modern, fast, and responsive movie and TV show discovery web application that allows users to explore the entertainment world in real time.

It lets users:
- Search for movies and TV series with instant debounced search
- Browse trending titles powered by TMDB
- View detailed information in an elegant modal
- Build a personal watchlist, saved locally, no account needed
- Access comprehensive metadata using **The Movie Database (TMDB)** API

Built with **React 19**, **Vite**, **Tailwind CSS 4**, and **TMDB API**, CineSearch delivers a smooth and polished user experience with no external backend dependencies.

---

### Features

- **Real-time Search** - Debounced search for instant results across movies and TV series
- **Movies & TV Toggle** - Switch between movie and TV show discovery seamlessly
- **Trending Today** - Discover what's hot right now via TMDB's trending endpoint, auto-refreshed every hour
- **Advanced Filters** - Filter by genre, release year, minimum rating, and sort order
- **Movie Details Modal** - Full details including backdrop, genres, runtime, cast, and overview
- **Watchlist** - Bookmark up to 200 titles, persisted in localStorage with cross-tab sync
- **Surprise Me** - Randomly opens a title from the current results or trending list
- **Keyboard Shortcut** - Press `/` anywhere to instantly focus the search bar
- **Smart Caching** - API responses are cached in-memory with per-endpoint TTLs to reduce redundant requests
- **Skeleton Loading** - Smooth skeleton grid while content loads
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Modern UI** - Clean, dark-themed interface with smooth animations
- **Fast Performance** - Built with Vite for lightning-fast development and builds

---

### Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 8 |
| Styling | Tailwind CSS 4 |
| API | TMDB API (v3) |
| Utilities | react-use (debounce), localStorage |

---

### Project Structure

```
src/
├── components/       # UI components (NavBar, MovieCard, MovieModal, FilterBar, ...)
├── hooks/            # useWatchlist - watchlist state & localStorage sync
├── services/         # api.js (TMDB calls), extras.js (daily quote)
├── utils/            # cache.js (in-memory TTL cache), movieFormat.js (helpers)
├── App.jsx           # Root component & application state
└── main.jsx          # Entry point
```

---

### Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/muhammadtanveerabbas/CineSearch.git
   cd CineSearch
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Create a `.env` file and add your TMDB API key:
   ```env
   VITE_APP_API_KEY=your_tmdb_bearer_token
   ```
   > Get a free API key at [themoviedb.org](https://www.themoviedb.org/settings/api)

4. Start the dev server
   ```bash
   npm run dev
   ```
5. Build for production
   ```bash
   npm run build
   ```

---

### License

This project is licensed under the **MIT License** - see the [LICENSE](./LICENSE) file for details.

---

<div align="center">

Designed and Developed by **Muhammad Tanveer Abbas**

</div>
