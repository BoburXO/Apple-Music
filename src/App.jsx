
import React, { useState, useEffect, useCallback } from "react";
import "./index.css";

const songs = [
  { title: "Die With A Smile", artist: "Lady Gaga, Bruno Mars", album: "Die With A Smile", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500" },
  { title: "Birds of a Feather", artist: "Billie Eilish", album: "Hit Me Hard and Soft", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500" },
  { title: "Starboy", artist: "The Weeknd, Daft Punk", album: "Starboy", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500" },
  { title: "One Of The Girls", artist: "The Weeknd, JENNIE", album: "The Idol", image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500" },
  { title: "Blinding Lights", artist: "The Weeknd", album: "After Hours", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500" },
  { title: "As It Was", artist: "Harry Styles", album: "Harry's House", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500" },
];

const collections = [
  { name: "Today's Hits", desc: "The biggest songs right now", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=700" },
  { name: "Chill Mix", desc: "Relax and take it easy", image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700" },
  { name: "R&B Now", desc: "The latest in R&B", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=700" },
  { name: "Pure Focus", desc: "Music to help you concentrate", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=700" },
];

function SongRow({ song, index, playSong, liked, toggleLike }) {
  return (
    <div className="song-row">
      <button className="song-cover" onClick={() => playSong(index)}>
        <img src={song.image} alt={song.title} />
        <span>▶</span>
      </button>
      <div className="song-details" onClick={() => playSong(index)}>
        <strong>{song.title}</strong>
        <span>{song.artist}</span>
      </div>
      <span className="song-album">{song.album}</span>
      <button className={`row-like ${liked.includes(song.title) ? "liked" : ""}`} onClick={() => toggleLike(song.title)}>♥</button>
      <span className="song-duration">3:45</span>
    </div>
  );
}

function SnakeGame() {
  const SIZE = 20;

  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [status, setStatus] = useState("ready");

  const reset = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 5, y: 5 });
    setDirection({ x: 1, y: 0 });
    setScore(0);
    setStatus("playing");
  };

  const changeDirection = useCallback((next) => {
    setDirection(prev => {
      if (next.x === -prev.x && next.y === -prev.y) return prev;
      return next;
    });
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      const keys = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        w: { x: 0, y: -1 },
        s: { x: 0, y: 1 },
        a: { x: -1, y: 0 },
        d: { x: 1, y: 0 },
      };

      const next = keys[e.key] || keys[e.key.toLowerCase()];

      if (next) {
        e.preventDefault();
        changeDirection(next);
      }

      if (e.code === "Space") {
        e.preventDefault();
        setStatus(prev => {
          if (prev === "playing") return "paused";
          if (prev === "paused") return "playing";
          return prev;
        });
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [changeDirection]);

  useEffect(() => {
    if (status !== "playing") return;

    const timer = setInterval(() => {
      setSnake(prev => {
        const head = {
          x: prev[0].x + direction.x,
          y: prev[0].y + direction.y,
        };

        const ate = head.x === food.x && head.y === food.y;
        const body = ate ? prev : prev.slice(0, -1);

        const collision =
          head.x < 0 ||
          head.x >= SIZE ||
          head.y < 0 ||
          head.y >= SIZE ||
          body.some(part => part.x === head.x && part.y === head.y);

        if (collision) {
          setStatus("over");
          return prev;
        }

        const next = [head, ...prev];

        if (ate) {
          setScore(s => {
            const updated = s + 10;
            setBest(b => Math.max(b, updated));
            return updated;
          });

          let newFood;
          do {
            newFood = {
              x: Math.floor(Math.random() * SIZE),
              y: Math.floor(Math.random() * SIZE),
            };
          } while (next.some(part => part.x === newFood.x && part.y === newFood.y));

          setFood(newFood);
        } else {
          next.pop();
        }

        return next;
      });
    }, Math.max(65, 150 - score * 2));

    return () => clearInterval(timer);
  }, [status, direction, food, score]);

  return (
    <div className="snake-page">
      <div className="snake-header">
        <div>
          <span className="eyebrow">APPLE ARCADE</span>
          <h1>Snake<span>.</span></h1>
          <p>Classic game. New experience.</p>
        </div>
        <div className="snake-stats">
          <div className="snake-stat">
            <span>SCORE</span>
            <strong>{score}</strong>
          </div>
          <div className="snake-stat">
            <span>BEST</span>
            <strong>{best}</strong>
          </div>
        </div>
      </div>

      <div className="snake-card">
        <div className="snake-top">
          <span>
            <i className={`live-dot ${status}`} />
            {status === "playing" ? "Game in progress" : status === "paused" ? "Game paused" : status === "over" ? "Game over" : "Ready to play"}
          </span>
          <span>20 × 20</span>
        </div>

        <div className="snake-board">
          {Array.from({ length: SIZE * SIZE }, (_, i) => {
            const x = i % SIZE;
            const y = Math.floor(i / SIZE);
            const index = snake.findIndex(p => p.x === x && p.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`snake-cell ${index === 0 ? "snake-head" : index > 0 ? "snake-body" : isFood ? "snake-food" : ""}`}
              >
                {index === 0 ? "●" : isFood ? "●" : ""}
              </div>
            );
          })}

          {status !== "playing" && (
            <div className="snake-overlay">
              <div className="snake-overlay-content">
                <span>{status === "over" ? "GAME OVER" : status === "paused" ? "PAUSED" : "APPLE ARCADE"}</span>
                <h2>{status === "over" ? "Nice try!" : status === "paused" ? "Take a break." : "Let's play."}</h2>
                <p>{status === "over" ? `Your score: ${score}` : status === "paused" ? "Ready to continue?" : "Eat the food. Don't hit the walls."}</p>
                <button onClick={reset}>{status === "over" ? "Play Again →" : "Start Game →"}</button>
              </div>
            </div>
          )}
        </div>

        <div className="snake-controls">
          <button onClick={() => changeDirection({ x: 0, y: -1 })}>↑</button>
          <div>
            <button onClick={() => changeDirection({ x: -1, y: 0 })}>←</button>
            <button onClick={() => changeDirection({ x: 0, y: 1 })}>↓</button>
            <button onClick={() => changeDirection({ x: 1, y: 0 })}>→</button>
          </div>
        </div>

        <div className="snake-actions">
          <button onClick={() => setStatus(s => s === "playing" ? "paused" : s === "paused" ? "playing" : s)}> {status === "playing" ? "Ⅱ Pause" : "▶ Resume"}</button>
          <button onClick={reset}>↻ Restart</button>
        </div>
      </div>

      <div className="snake-tips">
        <div><strong>⌨ Keyboard</strong><span>Arrow keys / WASD</span></div>
        <div><strong>⏸ Pause</strong><span>Space bar</span></div>
        <div><strong>★ Objective</strong><span>Collect food & beat your record</span></div>
      </div>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("Listen Now");
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState([]);

  const song = songs[current];

  const playSong = (index) => {
    setCurrent(index);
    setPlaying(true);
  };

  const toggleLike = (title) => {
    setLiked(prev =>
      prev.includes(title)
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const filteredSongs = songs.filter(item =>
    `${item.title} ${item.artist}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="apple-logo">●</span>
          <span>Music</span>
        </div>

        <div className="sidebar-section">
          <p className="section-label">Apple Music</p>
          {[
            ["Listen Now", "⌂"],
            ["Browse", "◉"],
            ["Radio", "◉"],
            ["Snake Game", "🐍"],
          ].map(([name, icon]) => (
            <button key={name} className={`nav-item ${active === name ? "active" : ""}`} onClick={() => { setActive(name); setSearch(""); }}>
              <span className="nav-icon">{icon}</span>
              {name}
            </button>
          ))}
        </div>

        <div className="sidebar-section">
          <p className="section-label">Your Library</p>
          {[
            ["Recently Added", "◷"],
            ["Artists", "♙"],
            ["Albums", "▣"],
            ["Songs", "♫"],
            ["Made For You", "♡"],
            ["Favorites", "♥"],
          ].map(([name, icon]) => (
            <button key={name} className={`nav-item ${active === name ? "active" : ""}`} onClick={() => { setActive(name); setSearch(""); }}>
              <span className="nav-icon">{icon}</span>
              {name}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">B</div>
            <div>
              <strong>My Account</strong>
              <small>Apple Music User</small>
            </div>
            <span>···</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="browser-controls">
            <button onClick={() => setActive("Listen Now")}>‹</button>
            <button onClick={() => setActive("Browse")}>›</button>
          </div>

          <div className="search-box">
            <span>⌕</span>
            <input
              placeholder="Search music, artists, albums..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && <button onClick={() => setSearch("")}>×</button>}
          </div>

          <button className="account-button">B</button>
        </header>

        <div className="content">
          {active === "Snake Game" && !search ? (
            <SnakeGame />
          ) : search ? (
            <section>
              <h1>Search Results<span>.</span></h1>
              <p className="subtitle">Discover your favorite music</p>
              <div className="song-list">
                {filteredSongs.map(item => (
                  <SongRow key={item.title} song={item} index={songs.indexOf(item)} playSong={playSong} liked={liked} toggleLike={toggleLike} />
                ))}
                {filteredSongs.length === 0 && <p className="empty-message">No results found.</p>}
              </div>
            </section>
          ) : active === "Listen Now" ? (
            <>
              <div className="greeting">
                <div>
                  <span className="eyebrow">YOUR MUSIC, YOUR WORLD</span>
                  <h1>Listen Now<span>.</span></h1>
                  <p>Your personal soundtrack starts here.</p>
                </div>
                <div className="greeting-icon">♫</div>
              </div>

              <section className="hero">
                <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200" alt="Featured music" />
                <div className="hero-overlay">
                  <span className="eyebrow">APPLE MUSIC EXCLUSIVE</span>
                  <h2>Feel every<br />moment.</h2>
                  <p>Discover music that moves you.</p>
                  <button className="hero-button" onClick={() => playSong(0)}>▶ Listen Now</button>
                </div>
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Made For You <span>›</span></h2>
                    <p>Music picked just for you</p>
                  </div>
                  <button className="see-all" onClick={() => setActive("Made For You")}>See All</button>
                </div>

                <div className="collection-grid">
                  {collections.map((item, i) => (
                    <div className="collection-card" key={item.name} onClick={() => playSong(i)}>
                      <div className="collection-image">
                        <img src={item.image} alt={item.name} />
                        <button className="floating-play">▶</button>
                      </div>
                      <h3>{item.name}</h3>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Top Picks For You <span>›</span></h2>
                    <p>Handpicked tracks for your day</p>
                  </div>
                  <button className="see-all" onClick={() => setActive("Songs")}>See All</button>
                </div>

                <div className="song-list">
                  {songs.map((item, i) => (
                    <SongRow key={item.title} song={item} index={i} playSong={playSong} liked={liked} toggleLike={toggleLike} />
                  ))}
                </div>
              </section>
            </>
          ) : active === "Browse" || active === "Made For You" ? (
            <>
              <h1>{active}<span>.</span></h1>
              <p className="subtitle">Explore the world of music.</p>
              <div className="collection-grid browse-grid">
                {collections.map(item => (
                  <div className="collection-card" key={item.name} onClick={() => playSong(0)}>
                    <div className="collection-image"><img src={item.image} alt={item.name} /></div>
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </>
          ) : active === "Radio" ? (
            <>
              <h1>Radio<span>.</span></h1>
              <p className="subtitle">Live radio. Always on.</p>
              <div className="radio-card">
                <div className="radio-art"><br />MUSIC<br /><b>1</b></div>
                <div>
                  <span className="eyebrow">LIVE RADIO</span>
                  <h2>Apple Music 1</h2>
                  <p>The biggest names in music, interviews and more.</p>
                  <button className="hero-button" onClick={() => setPlaying(!playing)}>▶ Listen Live</button>
                </div>
              </div>
            </>
          ) : active === "Favorites" ? (
            <>
              <h1>Favorites<span>.</span></h1>
              <p className="subtitle">Your favorite tracks.</p>
              <div className="song-list">
                {songs.filter(item => liked.includes(item.title)).map(item => (
                  <SongRow key={item.title} song={item} index={songs.indexOf(item)} playSong={playSong} liked={liked} toggleLike={toggleLike} />
                ))}
                {liked.length === 0 && <p className="empty-message">No favorites yet. Tap ♥ on a song to save it.</p>}
              </div>
            </>
          ) : (
            <>
              <h1>{active}<span>.</span></h1>
              <p className="subtitle">Your music collection.</p>
              <div className="song-list">
                {songs.map(item => (
                  <SongRow key={item.title} song={item} index={songs.indexOf(item)} playSong={playSong} liked={liked} toggleLike={toggleLike} />
                ))}
              </div>
            </>
          )}

          <footer> Music · Made with love for music lovers.</footer>
        </div>
      </main>

      <div className="player">
        <div className="now-playing">
          <img src={song.image} alt={song.title} />
          <div className="track-info">
            <strong>{song.title}</strong>
            <span>{song.artist}</span>
          </div>
          <button className={`like-button ${liked.includes(song.title) ? "liked" : ""}`} onClick={() => toggleLike(song.title)}>♥</button>
        </div>

        <div className="player-center">
          <div className="player-controls">
            <button onClick={() => playSong((current - 1 + songs.length) % songs.length)}>⏮</button>
            <button className="play-button" onClick={() => setPlaying(!playing)}>{playing ? "Ⅱ" : "▶"}</button>
            <button onClick={() => playSong((current + 1) % songs.length)}>⏭</button>
          </div>
          <div className="progress-row">
            <span>0:00</span>
            <div className="progress"><div className={`progress-fill ${playing ? "playing" : ""}`} /></div>
            <span>3:45</span>
          </div>
        </div>

        <div className="player-right">
          <button>♫</button>
          <button>☷</button>
          <span>🔊</span>
          <div className="volume"><div /></div>
        </div>
      </div>
    </div>
  );
}

export default App;
