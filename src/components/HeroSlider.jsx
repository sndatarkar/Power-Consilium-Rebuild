import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { heroSlides } from '../data/heroSlides';
import './HeroSlider.css';

function HeroSlider({ slidesOverride }) {
  const slides = slidesOverride || heroSlides;
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const count = slides.length;

  const next = useCallback(() => setCurrent((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setCurrent((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (current >= count) setCurrent(0);
  }, [current, count]);

  useEffect(() => {
    if (!count) return;
    const timer = window.setInterval(() => {
      setCurrent((i) => (i + 1) % count);
    }, 8000);
    return () => clearInterval(timer);
  }, [count]);

  const slide = slides[current];
  if (!slide) return null;

  const handleNav = (url) => {
    if (!url) return;
    if (url.startsWith('/')) {
      const [path, hash] = url.split('#');
      if (hash) {
        navigate(path || '/');
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } else {
        navigate(url);
      }
    }
  };

  const badge = (
    <div className="hero-badge-block">
      <span className="hero-badge-number">{slide.badge}</span>
      <span className="hero-badge-text">{slide.badgeText}</span>
    </div>
  );

  return (
    <section id="home" className="hero-section" aria-label="Hero slider">
      <div className="hero-bg" key={current}>
        <img
          src={slide.image}
          alt={slide.title}
          className="hero-bg-img"
          width="1920"
          height="800"
          loading={current === 0 ? 'eager' : 'lazy'}
        />
        <div className="hero-bg-overlay" />
      </div>

      <div className="hero-content-wrap">
          <div className="hero-content" key={`content-${current}`}>
            {slide.badgePosition === 'top' && badge}
            <h1>
              {slide.id === '3' ? (
                <>
                  <span className="hero-title-green hero-title-line">RELIABLE POWER</span>
                  <br />
                  <span className="hero-title-line">BACKUP SOLUTIONS</span>
                </>
              ) : slide.id === '1' ? (
                <>
                  <span className="hero-title-green hero-title-line">EXPERTS IN POWER</span>
                  <br />
                  <span className="hero-title-line">AND UPS SOLUTIONS</span>
                </>
              ) : (
                <>
                  <span className="hero-title-green hero-title-line">{slide.title}</span>
                  <br />
                  <span className="hero-title-line">{slide.titleHighlight}</span>
                </>
              )}
            </h1>
            <p className="hero-subtitle">
              {slide.subtitle}{' '}
              <span className="hero-highlight-inline">{slide.highlightValue}</span>{' '}
              {slide.highlightLabel}
            </p>
            {slide.badgePosition === 'bottom' && badge}
            <div className="hero-buttons">
              {slide.ctaPrimaryText && (
                <a
                  href={slide.ctaPrimaryUrl || '#'}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(slide.ctaPrimaryUrl);
                  }}
                  className="hero-btn-primary"
                >
                  {slide.ctaPrimaryText}
                </a>
              )}
              {slide.ctaSecondaryText && (
                <a
                  href={slide.ctaSecondaryUrl || '#'}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(slide.ctaSecondaryUrl);
                  }}
                  className="hero-btn-secondary"
                >
                  {slide.ctaSecondaryText}
                </a>
              )}
            </div>
          </div>
      </div>

      <button onClick={prev} className="hero-arrow hero-arrow-left" aria-label="Previous slide">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <button onClick={next} className="hero-arrow hero-arrow-right" aria-label="Next slide">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </button>

      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`hero-dot ${i === current ? 'hero-dot-active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroSlider;
