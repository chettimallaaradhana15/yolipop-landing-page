import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, X, Sparkles, Heart, Leaf, Star, Instagram, ArrowRight } from 'lucide-react';
import './styles.css';

const products = [
  { no: '01', name: 'The Happy Original', note: 'A bright little classic', color: 'peach', tag: 'BESTSELLER', mark: '☺' },
  { no: '02', name: 'Berry Good Day', note: 'A pop of playful colour', color: 'pink', tag: 'FAN FAVOURITE', mark: '✳' },
  { no: '03', name: 'Sunny Side Up', note: 'Made for your sunny moments', color: 'yellow', tag: 'NEW ENERGY', mark: '✦' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="site-shell">
      <div className="announcement">A LITTLE MORE JOY, A LITTLE MORE YOLIPOP <span>✳</span></div>
      <header className="nav-wrap">
        <a className="logo" href="#home" aria-label="YOLIPOP home">YOLI<span>POP</span><i>®</i></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#story" onClick={closeMenu}>OUR STORY</a>
          <a href="#goodness" onClick={closeMenu}>THE GOOD STUFF</a>
          <a href="#products" onClick={closeMenu}>EXPLORE</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>SAY HELLO <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> GOOD VIBES. GREAT DAYS.</div>
            <h1>A little pop<br/>of <em>happy.</em></h1>
            <p className="hero-text">Meet YOLIPOP — bringing a fresh burst of colour, feel-good energy and everyday delight to your world.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#products">GET TO KNOW US <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#story">WHAT'S YOLIPOP? <span>↘</span></a>
            </div>
            <div className="hero-foot"><span className="sparkle">✳</span><span>MADE TO MAKE YOU SMILE</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract colourful YOLIPOP brand illustration">
            <div className="sunburst">✳</div>
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="blob blob-orange"></div><div className="blob blob-pink"></div><div className="blob blob-yellow"></div>
            <div className="pop-card"><span className="pop-small">A LITTLE POP OF</span><strong>YOLI<br/><b>POP!</b></strong><span className="pop-smile">☺</span></div>
            <span className="float-note note-one">OH, HEY!</span><span className="float-note note-two">GOOD THINGS<br/>ARE GROWING</span>
            <span className="tiny-star star-one">✦</span><span className="tiny-star star-two">✳</span>
          </div>
          <div className="hero-bottom"><span>SCROLL TO FEEL THE GOOD</span><span className="scroll-line"></span><span>01 / 04</span></div>
        </section>

        <section className="ticker" aria-label="YOLIPOP brand message"><div>GOOD MOOD FOOD <b>✳</b> BIG LITTLE JOYS <b>✳</b> MADE FOR THE MOMENT <b>✳</b> GOOD MOOD FOOD <b>✳</b> BIG LITTLE JOYS <b>✳</b></div></section>

        <section className="story section-pad" id="story">
          <div className="section-kicker">01 — THE YOLIPOP WAY</div>
          <div className="story-grid">
            <h2>Life's too short<br/>for <em>ordinary.</em></h2>
            <div className="story-copy"><p className="large-copy">We believe the little things can make a big difference.</p><p>YOLIPOP is all about adding a little extra joy to the everyday. We're here for the curious, the colourful, the spontaneous and everyone who believes good things should feel as good as they look.</p><a className="under-link" href="#goodness">GET TO KNOW OUR VIBE <ArrowUpRight size={16}/></a></div>
          </div>
          <div className="story-stamp"><span>STAY</span><b>POP</b><span>POSITIVE</span><i>✳</i></div>
        </section>

        <section className="goodness section-pad" id="goodness">
          <div className="section-kicker">02 — GOODNESS, IN EVERY DETAIL</div>
          <div className="goodness-heading"><h2>Good things.<br/><em>Good feels.</em></h2><p>More than a look. It's a whole little feeling.</p></div>
          <div className="values-grid">
            <article className="value-card value-lilac"><div className="value-icon"><Sparkles/></div><span>01 / THE FEELING</span><h3>Joy is<br/>the point.</h3><p>We put a little extra happy into the everyday.</p><span className="value-doodle">✳</span></article>
            <article className="value-card value-mint"><div className="value-icon"><Heart/></div><span>02 / THE DETAILS</span><h3>Made with<br/>intention.</h3><p>Thoughtful choices, from the first hello to the final detail.</p><span className="value-doodle">♡</span></article>
            <article className="value-card value-yellow"><div className="value-icon"><Leaf/></div><span>03 / THE VIBE</span><h3>Fresh ideas.<br/>Open minds.</h3><p>Always curious. Always finding new ways to make life pop.</p><span className="value-doodle">✦</span></article>
          </div>
        </section>

        <section className="products section-pad" id="products">
          <div className="section-kicker">03 — A TASTE OF YOLIPOP</div>
          <div className="products-head"><h2>Meet the<br/><em>good stuff.</em></h2><p>A few little things we're excited about. Explore the YOLIPOP universe.</p></div>
          <div className="product-grid">{products.map((p) => <article className={`product-card ${p.color}`} key={p.no}><div className="product-top"><span>{p.no} / YP</span><span className="product-tag">{p.tag}</span></div><div className="product-illustration"><div className="product-shape"><span>{p.mark}</span></div><span className="product-spark">✦</span></div><div className="product-info"><div><h3>{p.name}</h3><p>{p.note}</p></div><span className="round-arrow"><ArrowUpRight size={19}/></span></div></article>)}</div>
          <p className="disclaimer">Concept showcase — product names and descriptions are illustrative and can be replaced with YOLIPOP's official range.</p>
        </section>

        <section className="closing" id="contact"><div className="closing-star">✳</div><span>YOUR DAY CALLED.</span><h2>It wants a<br/><em>little more pop.</em></h2><a className="button button-light" href="mailto:hello@yolipop.com">LET'S CONNECT <ArrowUpRight size={17}/></a><p>Have a question, an idea or just want to say hi?</p></section>
      </main>

      <footer className="footer"><a className="logo footer-logo" href="#home">YOLI<span>POP</span><i>®</i></a><span>GOOD THINGS START SMALL. ✳</span><div className="footer-links"><a href="#story">STORY</a><a href="#products">EXPLORE</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a></div><small>© 2026 YOLIPOP. MADE WITH A LITTLE EXTRA JOY.</small></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
