import { createRoot } from 'react-dom/client';
import { useEffect, useRef, useState } from 'react';
import './styles.css';

const REPO = 'https://raw.githubusercontent.com/Smile-Wifi/musify-auto/main/';
const catalog = [
  { title: 'Blayne and the Bandits', file: 'Blayne and the Bandits4.mp4', creator: '@smilewifi', category: 'Night drive', description: 'A little motion, a little noise, a lot of room to breathe.' },
  { title: 'DEATH ELUDED ME', file: 'DEATH ELUDED ME.mp4', creator: '@smilewifi', category: 'Visual diaries', description: 'Somewhere between the signal and the static.' },
  { title: 'Lobo', file: 'Lobo.mp4', creator: '@smilewifi', category: 'Field notes', description: 'Salt air and the last light of the day.' },
  { title: 'MO PANAW NA AKO', file: 'MO PANAW NA AKO.mp4', creator: '@smilewifi', category: 'Local cuts', description: 'For the ones who keep moving, even when it is hard.' },
  { title: 'Quantum World', file: 'Quantum World.mp4', creator: '@smilewifi', category: 'Visual diaries', description: 'Somewhere between the signal and the static.' },
  { title: 'SOULMATE', file: 'SOULMATE.mp4', creator: '@smilewifi', category: 'Close to home', description: 'A soft one for the people who make the noise feel right.' },
];
const knownEmptyFiles = new Set(['American dream.mp4', 'Sea Wall sa Cantilan.mp4', 'Space Time.mp4']);
const titleFromFile = (file) => file.replace(/\.mp4$/i, '').replace(/\s+/g, ' ').trim();
const buildClip = (file, index) => catalog.find((clip) => clip.file === file) || {
  title: titleFromFile(file), file, creator: '@smilewifi', category: index % 2 ? 'Fresh upload' : 'New signal', description: 'A fresh cut from the Musify Auto collection.'
};

function Icon({ name, size = 22, filled = false }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: filled ? 'currentColor' : 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    heart: <path d="M20.8 8.9c0 5.2-8.8 10.1-8.8 10.1S3.2 14.1 3.2 8.9A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.6Z" />,
    comment: <path d="M20 11.5a7.6 7.6 0 0 1-8 7.3 9.7 9.7 0 0 1-3.7-.7L4 20l1.4-3.7A7 7 0 0 1 4 11.5a7.6 7.6 0 0 1 8-7.3 7.6 7.6 0 0 1 8 7.3Z" />,
    share: <path d="m20 4-7.3 16-2.1-6.6L4 11.3 20 4Z M10.6 13.4 20 4" />,
    bookmark: <path d="M6.5 4.3A1.8 1.8 0 0 1 8.3 2.5h7.4a1.8 1.8 0 0 1 1.8 1.8v17.2l-5.5-3.4-5.5 3.4V4.3Z" />,
    volume: <><path d="M4 9.3v5.4h3.2l4.2 3.3V6l-4.2 3.3H4Z" /><path d="M15.2 9.1a4.1 4.1 0 0 1 0 5.8M17.5 6.8a7.4 7.4 0 0 1 0 10.4" /></>,
    muted: <><path d="M4 9.3v5.4h3.2l4.2 3.3V6l-4.2 3.3H4Z" /><path d="m16 9 4 4m0-4-4 4" /></>,
    pause: <><rect x="7" y="5" width="3.2" height="14" rx="1" fill="currentColor" stroke="none" /><rect x="13.8" y="5" width="3.2" height="14" rx="1" fill="currentColor" stroke="none" /></>,
    play: <path d="m8 5 10 7-10 7V5Z" fill="currentColor" stroke="none" />,
    home: <path d="m3.5 10.8 8.5-7 8.5 7v8.7a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-8.7Z" />,
    compass: <><circle cx="12" cy="12" r="8.5" /><path d="m14.8 9.2-1.7 4-3.9 1.6 1.7-4 3.9-1.6Z" /></>,
    plus: <><circle cx="12" cy="12" r="8.3" /><path d="M12 8v8M8 12h8" /></>,
    inbox: <path d="M4 5.5h16v13H4zM4 14h4l1.5 2h5L16 14h4" />,
    user: <><circle cx="12" cy="8" r="3.3" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="19" cy="12" r="1" fill="currentColor" /></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function FeedCard({ clip, index, total, active, onActive, muted, setMuted }) {
  const videoRef = useRef(null);
  const cardRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.65) onActive(index);
    }, { threshold: [0.65] });
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index, onActive]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || error) return;
    video.muted = muted;
    if (active && !paused) video.play().catch(() => setPaused(true));
    else video.pause();
  }, [active, paused, muted, error]);

  const togglePlayback = () => {
    if (error) return;
    setPaused((value) => !value);
  };

  const handleScreenTap = (event) => {
    if (event.target.closest('button')) return;
    togglePlayback();
  };

  return (
    <article ref={cardRef} className="feed-card" onClick={handleScreenTap} style={{ '--hue': `${index * 38 + 5}` }}>
      <div className="video-wash" />
      {error ? (
        <div className="video-fallback"><span className="fallback-kicker">SIGNAL LOST</span><strong>{clip.title}</strong><p>This cut is taking a breath. Try the next one.</p></div>
      ) : (
        <video ref={videoRef} className="feed-video" src={`${REPO}${encodeURIComponent(clip.file)}`} loop playsInline muted={muted} preload={index < 2 ? 'auto' : 'metadata'} onError={() => setError(true)} onTimeUpdate={(event) => setProgress(event.currentTarget.duration ? event.currentTarget.currentTime / event.currentTarget.duration : 0)} />
      )}
      <div className="top-scrim" />
      <header className="feed-topbar">
        <div className="wordmark"><span className="signal-mark"><i /><i /><i /></span><span>musify</span></div>
        <span className="feed-count">{String(index + 1).padStart(2, '0')} <b>/</b> {String(total).padStart(2, '0')}</span>
        <button className="icon-button translucent" aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted((value) => !value)}><Icon name={muted ? 'muted' : 'volume'} size={19} /></button>
      </header>
      <div className="feed-content">
        <div className="metadata">
          <span className="eyebrow"><span className="live-dot" /> {clip.category}</span>
          <h1>{clip.title}</h1>
          <p>{clip.description}</p>
          <div className="creator"><span className="avatar">S</span><span>{clip.creator}</span><span className="verified">✓</span><button>Follow</button></div>
        </div>
        <aside className="action-rail">
          <button className={`rail-button ${liked ? 'active' : ''}`} onClick={() => setLiked((value) => !value)}><span className="rail-icon"><Icon name="heart" filled={liked} /></span><small>{liked ? '1.2K' : '1.1K'}</small></button>
          <button className="rail-button"><span className="rail-icon"><Icon name="comment" /></span><small>86</small></button>
          <button className={`rail-button ${saved ? 'active' : ''}`} onClick={() => setSaved((value) => !value)}><span className="rail-icon"><Icon name="bookmark" filled={saved} /></span><small>Save</small></button>
          <button className="rail-button"><span className="rail-icon"><Icon name="share" /></span><small>Share</small></button>
          <button className="rail-button more-button"><span className="rail-icon"><Icon name="more" /></span></button>
        </aside>
      </div>
      <div className="feed-footer"><span>Swipe for next</span><span className="footer-line" /></div>
      {!error && <div className="progress-track"><span style={{ transform: `scaleX(${progress || (active ? 0.02 : 0)})` }} /></div>}
      <button className={`play-hint ${paused ? 'visible' : ''}`} aria-label={paused ? 'Play' : 'Pause'} onClick={togglePlayback}><Icon name={paused ? 'play' : 'pause'} size={22} /></button>
    </article>
  );
}

function App() {
  const [clips, setClips] = useState(catalog);
  const [active, setActive] = useState(0);
  const [nav, setNav] = useState('Home');
  const [muted, setMuted] = useState(true);
  const touchStartY = useRef(null);
  const handleTouchStart = (event) => { touchStartY.current = event.touches[0].clientY; };
  const handleTouchMove = (event) => {
    if (touchStartY.current === null) return;
    if (Math.abs(event.touches[0].clientY - touchStartY.current) > 12) {
      setMuted(false);
      touchStartY.current = null;
    }
  };
  useEffect(() => {
    let cancelled = false;
    const syncCatalog = async () => {
      try {
        const response = await fetch(`${REPO}videos.json?ts=${Date.now()}`, { cache: 'no-store' });
        if (!response.ok) throw new Error('Catalog unavailable');
        const files = await response.json();
        const discovered = files.filter((file) => typeof file === 'string' && /\.mp4$/i.test(file) && !knownEmptyFiles.has(file));
        if (!cancelled && discovered.length) setClips(discovered.map(buildClip));
      } catch {
        // Keep the curated first paint if GitHub is temporarily unavailable.
      }
    };
    syncCatalog();
    const refresh = window.setInterval(syncCatalog, 5 * 60 * 1000);
    return () => { cancelled = true; window.clearInterval(refresh); };
  }, []);
  return (
    <main className="app-shell">
      <div className="desktop-rail">
        <div className="desktop-brand"><span className="signal-mark"><i /><i /><i /></span><span>musify</span></div>
        <p className="desktop-label">Your daily signal</p>
        <div className="desktop-meta"><span>COLLECTION 01</span><strong>After dark<br />editions</strong><small>Curated by Smile-Wifi</small></div>
      </div>
      <section className="feed" aria-label="Vertical video feed" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove}>
        {clips.map((clip, index) => <FeedCard key={clip.file} clip={clip} index={index} total={clips.length} active={active === index} onActive={setActive} muted={muted} setMuted={setMuted} />)}
      </section>
      <nav className="bottom-nav" aria-label="Primary navigation">
        {[['Home', 'home'], ['Discover', 'compass'], ['Create', 'plus'], ['Inbox', 'inbox'], ['Profile', 'user']].map(([label, icon]) => <button key={label} className={nav === label ? 'selected' : ''} onClick={() => setNav(label)}><Icon name={icon} size={label === 'Create' ? 25 : 21} /><span>{label}</span></button>)}
      </nav>
    </main>
  );
}

export default App;

createRoot(document.getElementById('root')).render(<App />);
