import React from 'react'
import { config } from '../config'

export default function App() {
  const heroTitle = `${config.title} ❤️`
  const heroSubtitle = config.subtitle
  const heroQuote = config.heroQuote
  const track = config.musicTracks?.[0] || { title: 'Ambient Romance', artist: 'Dreamy Pad' }

  return (
    <>
      <div className="loading-screen" id="loadingScreen">
        <div className="loading-card glass">
          <div className="heart-float" style={{ top: '24px', left: '20px' }}>💖</div>
          <div className="heart-float" style={{ top: '20px', right: '20px', animationDelay: '.7s' }}>💗</div>
          <h2 className="loading-title">Preparing something made with love ❤️</h2>
          <p>Crafting a dreamy birthday experience just for you.</p>
          <div className="progress-bar">
            <div className="progress-fill" id="progressFill"></div>
          </div>
        </div>
      </div>

      <main id="mainContent" style={{ display: 'none' }}>
        <section className="hero">
          <div className="container">
            <div className="hero-card glass reveal">
              <div className="tag">For {config.name}</div>
              <h1>{heroTitle}</h1>
              <p>{heroSubtitle}</p>
              <p className="hero-quote">{heroQuote}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#letter">Open the letter</a>
                <a className="btn btn-secondary" href="#story">Read our story</a>
              </div>
              <div className="scroll-indicator">
                <div className="dot"></div>
                <span>Scroll to unfold</span>
              </div>
            </div>
          </div>
        </section>

        <section id="letter">
          <div className="container reveal">
            <div className="section-title"><span className="emoji">💌</span><h2>{config.letterTitle}</h2></div>
            <div className="envelope-wrap">
              <div className="envelope" id="envelope">
                <div className="flap"></div>
                <div className="body"></div>
              </div>
              <div className="letter-panel glass" id="letterPanel">
                <div className="typed" id="letterText"></div>
              </div>
            </div>
          </div>
        </section>

        <section id="story">
          <div className="container reveal">
            <div className="section-title"><span className="emoji">💞</span><h2>Our Story Timeline</h2></div>
            <div className="timeline" id="timeline"></div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji">🌍</span><h2>Long Distance Love</h2></div>
            <div className="glass map-shell">
              <svg viewBox="0 0 600 300" role="img" aria-label="India to another country map">
                <rect x="0" y="0" width="600" height="300" fill="rgba(255,255,255,.02)" rx="24"></rect>
                <path d="M140 90 C210 130, 270 160, 340 180 C380 190, 420 190, 460 170" stroke="rgba(255,255,255,.22)" stroke-width="2" fill="none" />
                <path d="M140 90 C180 100, 220 120, 260 150" stroke="rgba(255,255,255,.18)" stroke-width="2" fill="none" strokeDasharray="6 5" />
                <circle cx="140" cy="90" r="8" fill="#ff8fb7" className="marker"></circle>
                <circle cx="460" cy="170" r="8" fill="#b694ff" className="marker"></circle>
                <text x="140" y="70" fill="#f4e7ff" font-size="12" text-anchor="middle">India</text>
                <text x="460" y="150" fill="#f4e7ff" font-size="12" text-anchor="middle">Ireland</text>
                <g className="plane">
                  <path d="M410 170 L435 164 L450 150 L460 158 L442 172 L428 182 Z" fill="#fff"></path>
                </g>
              </svg>
              <div className="map-caption">India → Ireland — distance means nothing when love is this strong.</div>
            </div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji"></span><h2>Reasons I Love You</h2></div>
            <div className="reasons-grid" id="reasonsGrid"></div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji">💫</span><h2>Hidden Love Notes</h2></div>
            <div className="glass notes-field" id="notesField"></div>
            <div className="notes-reveal" id="noteReveal">Tap a hidden note to reveal its message.</div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji">😂</span><h2>Funny Memories</h2></div>
            <div className="carousel">
              <div className="carousel-track" id="carouselTrack"></div>
              <div className="carousel-nav">
                <button id="prevCard">← Previous</button>
                <button id="nextCard">Next →</button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji">✅</span><h2>Future Checklist</h2></div>
            <div className="checklist" id="checklist"></div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji">🗺️</span><h2>Dream Destinations</h2></div>
            <div className="destinations" id="destinations"></div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji">⏳</span><h2>Countdown to Our Next Meeting</h2></div>
            <div className="countdown-grid" id="countdown"></div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji">🩷</span><h2>Catch Falling Hearts</h2></div>
            <div className="glass game-shell">
              <div className="game-area" id="gameArea">
                <div className="catcher" id="catcher">💖</div>
                <div className="game-overlay" id="gameOverlay"></div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji">🌸</span><h2>Digital Flower Bouquet</h2></div>
            <div className="glass bouquet-card">
              <div className="bouquet" id="bouquet"></div>
              <div className="bouquet-message" id="bouquetMessage">Select a flower to see its meaning.</div>
            </div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji">🪄</span><h2>Promise Wall</h2></div>
            <div className="promise-list" id="promiseList"></div>
          </div>
        </section>

        <section>
          <div className="container reveal">
            <div className="section-title"><span className="emoji">⭐</span><h2>Wish Tree</h2></div>
            <div className="glass tree-wrap">
              <svg className="tree-svg" viewBox="0 0 600 700" role="img" aria-label="Magical tree with glowing stars">
                <rect x="0" y="0" width="600" height="700" fill="transparent"></rect>
                <path d="M300 620 C300 540, 280 480, 260 420" stroke="rgba(255,223,170,.65)" stroke-width="20" fill="none" stroke-linecap="round"></path>
                <path d="M300 620 C300 540, 320 480, 340 420" stroke="rgba(255,223,170,.65)" stroke-width="20" fill="none" stroke-linecap="round"></path>
                <path d="M260 420 C240 360, 230 320, 260 280" stroke="rgba(255,255,255,.12)" stroke-width="12" fill="none" stroke-linecap="round"></path>
                <path d="M340 420 C360 360, 370 320, 340 280" stroke="rgba(255,255,255,.12)" stroke-width="12" fill="none" stroke-linecap="round"></path>
                <path d="M260 280 C240 240, 250 190, 290 160" stroke="rgba(255,255,255,.12)" stroke-width="12" fill="none" stroke-linecap="round"></path>
                <path d="M340 280 C360 240, 350 190, 310 160" stroke="rgba(255,255,255,.12)" stroke-width="12" fill="none" stroke-linecap="round"></path>
                <path d="M290 160 C270 120, 280 90, 310 80" stroke="rgba(255,255,255,.12)" stroke-width="10" fill="none" stroke-linecap="round"></path>
                <circle cx="290" cy="140" r="40" fill="rgba(255,255,255,.14)"></circle>
                <circle cx="320" cy="180" r="36" fill="rgba(255,255,255,.12)"></circle>
                <circle cx="260" cy="205" r="34" fill="rgba(255,255,255,.1)"></circle>
                <circle cx="330" cy="228" r="30" fill="rgba(255,255,255,.09)"></circle>
                <circle cx="300" cy="270" r="42" fill="rgba(255,255,255,.1)"></circle>
                <circle cx="280" cy="235" r="18" fill="rgba(255,255,255,.2)"></circle>
                <circle cx="320" cy="250" r="14" fill="rgba(255,255,255,.18)"></circle>
                <g id="treeStars"></g>
              </svg>
              <div className="wish-message" id="wishMessage">Tap a glowing star to make a wish.</div>
            </div>
          </div>
        </section>

        <section className="final-section">
          <div className="container reveal">
            <div className="glass final-card">
              <h2>Happy Birthday ❤️</h2>
              <p>Thank you for existing.<br />Thank you for loving me.<br /><br />Distance may separate us today, but never our hearts.<br />I'll keep finding new ways to make you smile, not just today, but every day.<br /><br />Love,<br />Abhi ❤️</p>
            </div>
          </div>
        </section>
      </main>

      <button className="secret-btn" id="secretBtn">Click only if you're still upset with me</button>
      <div className="secret-modal" id="secretModal">
        <div className="card glass">
          <button className="secret-close" id="secretCloseBtn" aria-label="Close apology dialog">✕</button>
          <h3>My apology</h3>
          <p>I know I missed wishing you at midnight, and I can't turn back time. But I hope I can still make today unforgettable. Thank you for giving me the chance to keep trying. Happy Birthday. ❤️</p>
        </div>
      </div>

      <div className="music-player glass" id="musicPlayer">
        <button id="musicToggle">▶</button>
        <div className="track-meta">
          <div style={{ fontWeight: 600, fontSize: '.95rem' }}>{track.title}</div>
          <div style={{ fontSize: '.8rem', color: '#eee' }}>{track.artist}</div>
        </div>
        <div className="equalizer" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
      </div>
      <audio id="backgroundAudio" preload="auto" src={track.src} loop autoPlay />

      <div className="confetti" id="confettiLayer"></div>
      <canvas id="particle-canvas"></canvas>
    </>
  )
}
