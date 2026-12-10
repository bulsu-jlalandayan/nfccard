import React, { useEffect, useState } from 'react';
import { Highlight } from '@animate-ui/react/primitives/effects/highlight';
import {
  RippleButton,
  RippleButtonRipples,
} from '@animate-ui/react/primitives/buttons/ripple';
import Ballpit from './components/Ballpit';
import CrystalizedBall from './components/CrystalizedBall';
import FlexCarousel from './components/FlexCarousel';
import FoldText from './components/FoldText';
import GlowCursor from './components/GlowCursor';
import SplashCursor from './components/SplashCursor';
import StarBorder from './components/StarBorder';
import SwipeRow from './components/SwipeRow';
import flowerOne from '../images/flower1.jpg';
import flowerTwo from '../images/flower2.jpg';
import flowerThree from '../images/flower3.jpg';
import profileImage from '../images/profile.jpg';

const flowerItems = [
  {
    src: flowerOne,
    alt: 'A floral arrangement created by Jhanna',
    title: 'A little piece of spring',
    subtitle: 'Floral styling',
  },
  {
    src: flowerTwo,
    alt: 'A close-up of flowers arranged by Jhanna',
    title: 'Petals, gathered',
    subtitle: 'Color and composition',
  },
  {
    src: flowerThree,
    alt: 'A handmade floral piece by Jhanna',
    title: 'Made to bloom',
    subtitle: 'Handmade details',
  },
];

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/alli_buena_31?knvt=MTBudXBqOHd0M3drag==',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/jhannaalliyah.buenaventura.7?mibextid=ZbWKwL',
  },
];

const foldTextOptions = {
  className: 'name-fold',
  foldStyle: 'paper',
  splitBy: 'char',
  hinge: 'top',
  trigger: 'mount',
  foldAngle: 92,
  duration: 0.65,
  stagger: 0.045,
  staggerFrom: 'start',
  ease: 'power3.out',
  loopDelay: 1.4,
  hoverRefold: true,
  refoldRadius: 140,
  refoldAngle: 45,
  perspective: 700,
  creaseShading: 0.55,
  fontSize: 'clamp(30px, 8.5vw, 37px)',
  fontWeight: 500,
};

const LOADER_MIN_DURATION = 5000;
const LOADER_FADE_DURATION = 900;

function ContactLink({ href, children, className = '' }) {
  return (
    <RippleButton asChild className={`contact-button ${className}`}>
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
        {children}
        <RippleButtonRipples />
      </a>
    </RippleButton>
  );
}

function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Portfolio sections">
      <Highlight
        defaultValue="home"
        hover={false}
        exitDelay={180}
        className="nav-highlight"
        itemsClassName="nav-highlight-item"
      >
        <a href="#home" data-value="home">
          <span aria-hidden="true">⌂</span>
          <span>Home</span>
        </a>
        <a href="#about" data-value="about">
          <span aria-hidden="true">✳</span>
          <span>About</span>
        </a>
        <a href="#work" data-value="work">
          <span aria-hidden="true">▧</span>
          <span>Work</span>
        </a>
        <a href="#contact" data-value="contact">
          <span aria-hidden="true">↗</span>
          <span>Contact</span>
        </a>
      </Highlight>
    </nav>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isRevealing, setIsRevealing] = useState(false);

  useEffect(() => {
    let revealTimeout;
    let hideTimeout;
    let cancelled = false;
    const startedAt = performance.now();

    const revealPortfolio = async () => {
      const carouselImages = flowerItems.map(({ src }) => new Promise(resolve => {
        const image = new Image();
        const finish = () => resolve();
        image.addEventListener('load', finish, { once: true });
        image.addEventListener('error', finish, { once: true });
        image.src = src;
        if (image.complete) finish();
      }));

      await Promise.all([document.fonts.ready, ...carouselImages]);
      if (cancelled) return;

      const remainingTime = Math.max(
        0,
        LOADER_MIN_DURATION - LOADER_FADE_DURATION - (performance.now() - startedAt)
      );
      revealTimeout = window.setTimeout(() => {
        setIsRevealing(true);
        hideTimeout = window.setTimeout(() => setIsLoading(false), LOADER_FADE_DURATION);
      }, remainingTime);
    };

    if (document.readyState === 'complete') {
      revealPortfolio();
    } else {
      window.addEventListener('load', revealPortfolio, { once: true });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(revealTimeout);
      window.clearTimeout(hideTimeout);
      window.removeEventListener('load', revealPortfolio);
    };
  }, []);

  useEffect(() => {
    if (!isLoading) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLoading]);

  return (
    <>
      {isLoading && (
        <div className={`intro-loader${isRevealing ? ' is-revealing' : ''}`} role="status" aria-live="polite">
          <div className="intro-loader-content">
            <p className="intro-loader-title">Jhanna Alliyah Buenaventura</p>
            <StarBorder
              as="div"
              aria-hidden="true"
              color="#ffffff"
              trailColor="#ec4899"
              duration={4}
              direction="clockwise"
              stars={1}
              trailLength={0.3}
              thickness={1}
              radius={12}
              glow={0.6}
              hover="lap"
              sparkle={false}
              clickPulse={false}
              theme="dark"
            >
              Preparing your creative world
            </StarBorder>
            <p className="intro-loader-caption">Fashion · Art · Craft</p>
          </div>
        </div>
      )}
      <main className="portfolio-shell" aria-hidden={isLoading} inert={isLoading}>
      <GlowCursor
        className="portfolio-glow"
        color="#ec4899"
        intensity={1.3}
        trailWidth={3}
        linger={1.4}
        glow={1.2}
        clickBurst
        theme="dark"
        quality="low"
        maxDevicePixelRatio={1}
      />
      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="Jhanna Buenaventura, home">
          <CrystalizedBall
            className="brand-crystal"
            preset="plasma"
            color="#F25BD0"
            size={0.7}
            crackle={0.85}
            fill={0.5}
            interactive
            hoverStrength={0.7}
            strands={6}
            flares={0.65}
            glow={0.9}
            sparks={0.6}
            particleCount={15000}
            motion="rise"
            particleShape="square"
            depth={0.6}
            sway={0.5}
            twinkle={0.5}
            haze={0.7}
            dustSpeed={1}
            speed={1}
            intro
            paused={false}
          />
          <span className="brand-initials" aria-hidden="true">
            JB<span className="brand-period">.</span>
          </span>
        </a>
        <div className="header-socials" aria-label="Social profiles">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </header>

      <section className="hero section-pad" id="home">
        <div className="portrait-column">
          <div className="portrait-frame">
            <SplashCursor
              colors={['#c85c74', '#e4a1ae', '#7f3b52']}
              rainbow={false}
              intensity={0.75}
              size={0.55}
              force={0.65}
              swirl={2}
              quality="low"
              contained
              theme="light"
              zIndex={1}
            />
            <img className="profile-photo" src={profileImage} alt="Portrait of Jhanna Alliyah Buenaventura" />
            <span className="portrait-caption">MADE WITH HEART</span>
          </div>
          <div className="portrait-note">
            <span className="note-star" aria-hidden="true">✳</span>
            <span>Curious by nature,<br />hands-on by choice.</span>
          </div>
        </div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A creative soul who loves to make</p>
          <h1 className="hero-name" aria-label="Jhanna Alliyah Buenaventura">
            <span className="name-line">
              <FoldText {...foldTextOptions} text="Jhanna Alliyah" />
            </span>
            <span className="name-line">
              <FoldText {...foldTextOptions} text="Buenaventura" />
            </span>
          </h1>
          <p className="hero-role">Fashion designer <span>·</span> Art designer <span>·</span> Crafter</p>
          <p className="hero-intro">
            I shape ideas with both hands and imagination — creating expressive silhouettes,
            visual worlds, thoughtful flavors, one-of-a-kind pieces, and photographs that hold
            a moment a little longer.
          </p>
          <a className="text-link" href="#work">
            Explore my work <span aria-hidden="true">↓</span>
          </a>
        </div>
        <span className="hero-side-note" aria-hidden="true">DESIGN · MAKE · REPEAT</span>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="section-heading">
          <p className="eyebrow">A little about me</p>
          <span className="section-mark" aria-hidden="true">✳</span>
        </div>
        <div className="about-copy">
          <h2>Many ways to make.<br /><em>One curious mind.</em></h2>
          <p>
            I’m a multi-disciplinary maker who shapes ideas with both hands and imagination.
            I sculpt expressive silhouettes and textures as a fashion designer, compose moods
            and visual worlds as an art designer, and build one-of-a-kind pieces through
            resourceful crafting.
          </p>
          <p>
            I also find joy in baking with precision and warmth, cooking naturally with bold,
            balanced flavors, and capturing light, emotion, and fleeting moments behind the lens.
          </p>
        </div>
        <div className="discipline-list" aria-label="Creative disciplines">
          <span>Fashion</span><span>Art direction</span><span>Craft</span><span>Baking</span><span>Photography</span>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading work-heading">
          <div>
            <p className="eyebrow">A few things I’ve made</p>
            <h2>Made with <em>feeling.</em></h2>
          </div>
          <span className="work-count">01 — 03</span>
        </div>
        <FlexCarousel
          className="flower-carousel"
          items={flowerItems}
          preset="liquid"
          intro="rise"
          cardHeight={0.68}
          gap={12}
          squeeze={0.2}
          focusOnClick
          captions
          fit="natural"
          radius={0}
          lensWidth={0.74}
          lensHeight={1.18}
          tilt={62}
          roundness={1}
          bend={0.34}
          reach={0.38}
          curl="twist"
          dispersion={0.45}
          liquid={0}
          followCursor={false}
          autoplay={false}
          interval={4}
          captureWheel={false}
          style={{ height: '560px' }}
        />
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-ballpit-layer" aria-hidden="true">
          <Ballpit
            count={28}
            colors={['#a64f68', '#d48598', '#f0b5c2']}
            minSize={0.25}
            maxSize={0.55}
            gravity={0.32}
            friction={0.995}
            wallBounce={0.95}
            followCursor={false}
            dpr={1}
          />
        </div>
        <div className="contact-content">
          <p className="eyebrow">Have an idea in mind?</p>
          <h2>Let’s make<br /><em>something lovely.</em></h2>
          <p className="contact-intro">I’d love to hear from you. Find me on social or reach out by phone.</p>
          <div className="contact-actions">
            <SwipeRow
              className="contact-swipe-row"
              actions={[
                { id: 'call', label: 'Call', icon: <span aria-hidden="true">☎</span> },
                { id: 'text', label: 'Text', icon: <span aria-hidden="true">✉</span> },
              ]}
              onAction={action => {
                if (action.id === 'text') window.location.href = 'sms:+639624807519';
              }}
              onCommit={action => {
                if (action.id === 'call') window.location.href = 'tel:+639624807519';
              }}
              actionColor="#542a39"
              drawerColor="#8d5968"
              rowColor="#6f394b"
              textColor="#ffffff"
              height={58}
              radius={12}
              actionWidth={80}
              direction="left"
              fullSwipe={false}
              label="Call or text Jhanna"
            >
              <span className="contact-swipe-icon" aria-hidden="true">☎</span>
              <span className="contact-swipe-copy">
                <span>Call or text</span>
                <span className="contact-swipe-number">0962 480 7519</span>
              </span>
              <span className="contact-swipe-cue" aria-hidden="true">SWIPE ←</span>
            </SwipeRow>
            <ContactLink href={socialLinks[0].href} className="social-button">
              Instagram <span aria-hidden="true">↗</span>
            </ContactLink>
            <ContactLink href={socialLinks[1].href} className="social-button">
              Facebook <span aria-hidden="true">↗</span>
            </ContactLink>
          </div>
        </div>
        <span className="contact-flower" aria-hidden="true">✿</span>
      </section>

      <footer className="site-footer">
        <span>Jhanna Alliyah Buenaventura</span>
        <span>Made with care <span aria-hidden="true">♡</span></span>
      </footer>

      <BottomNav />
      </main>
    </>
  );
}

export default App;
