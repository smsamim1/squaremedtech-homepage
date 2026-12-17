import { useState, useEffect } from 'react';
import { LANGUAGES, TRANSLATIONS } from './translations';
import DivisionPage from './DivisionPage';
import './index.css';
const LOGOS = {
  parent: '/logos/square-medtech.png',
  medtrust: '/logos/square-medtrust.png',
  advisory: '/logos/square-advisory.png',
  journal: '/logos/jismt.png',
  greatsquare: '/logos/great-square.png',
  edutrust: '/logos/square-edutrust.png',
};

function AutoTrimmedLogo({ src, alt, className = '', style = {} }) {
  const [trimmedSrc, setTrimmedSrc] = useState(src);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const data = ctx.getImageData(0, 0, w, h).data;
        let minX = w, minY = h, maxX = 0, maxY = 0;
        let found = false;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];
            const isNearWhite = r > 245 && g > 245 && b > 245;
            if (a > 80 && !isNearWhite) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
              found = true;
            }
          }
        }

        if (found && maxX > minX && maxY > minY) {
          const trimW = maxX - minX + 1;
          const trimH = maxY - minY + 1;
          const out = document.createElement('canvas');
          out.width = trimW;
          out.height = trimH;
          out.getContext('2d').drawImage(canvas, minX, minY, trimW, trimH, 0, 0, trimW, trimH);
          setTrimmedSrc(out.toDataURL('image/png'));
        }
      } catch {
        setTrimmedSrc(src);
      }
    };
  }, [src]);

  return <img src={trimmedSrc} alt={alt} className={className} style={style} />;
}

function WhiteParentLogo({ className = '' }) {
  const logoPath = LOGOS.parent;
  const [processedSrc, setProcessedSrc] = useState(logoPath);

  useEffect(() => {
    const img = new Image();
    img.src = logoPath;
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;

        let minX = w, minY = h, maxX = 0, maxY = 0;
        let found = false;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const r = d[i], g = d[i + 1], b = d[i + 2], a = d[i + 3];
            if (a > 40) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
              found = true;
            }
            if (a === 0) continue;
            if (!(r - g > 35 && r > b)) {
              d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        if (found && maxX > minX && maxY > minY) {
          const trimW = maxX - minX + 1;
          const trimH = maxY - minY + 1;
          const out = document.createElement('canvas');
          out.width = trimW;
          out.height = trimH;
          out.getContext('2d').drawImage(canvas, minX, minY, trimW, trimH, 0, 0, trimW, trimH);
          setProcessedSrc(out.toDataURL('image/png'));
        } else {
          setProcessedSrc(canvas.toDataURL('image/png'));
        }
      } catch {
        setProcessedSrc(logoPath);
      }
    };
  }, [logoPath]);

  return <img src={processedSrc} alt="SQUARE MEDTECH" className={className} />;
}

const SLIDE_META = [
  { btnLink: '#divisions', accent: '#0d59d1', img: '/image/hero-group.jpg' },
  { btnLink: '#medtrust', accent: '#7c3aed', img: '/image/hero-medtrust.jpg' },
  { btnLink: '#advisory', accent: '#0d59d1', img: '/image/hero-advisory.jpg' },
  { btnLink: '#journal', accent: '#0284c7', img: '/image/hero-journal.jpg' },
  { btnLink: '#greatsquare', accent: '#d97706', img: '/image/hero-greatsquare.jpg' },
  { btnLink: '#edutrust', accent: '#059669', img: '/image/hero-edutrust.jpg' },
];

const DIVISION_META = [
  { num: '01', id: 'medtrust', name: 'SQUARE MEDTRUST', logo: LOGOS.medtrust, color: '#7c3aed', cardImg: '/image/card-medtrust.jpg', spotImg: '/image/spot-medtrust.jpg', url: 'https://www.squaremedtrust.com' },
  { num: '02', id: 'advisory', name: 'SQUARE ADVISORY', logo: LOGOS.advisory, color: '#0d59d1', cardImg: '/image/card-advisory.jpg', spotImg: '/image/spot-advisory.jpg', url: 'https://www.squareadvisory.org' },
  { num: '03', id: 'journal', name: 'JNLSMT JOURNAL', logo: LOGOS.journal, color: '#0284c7', cardImg: '/image/card-journal.jpg', spotImg: '/image/spot-journal.jpg', url: 'https://www.jnlsmt.org' },
  { num: '04', id: 'greatsquare', name: 'GREAT SQUARE', logo: LOGOS.greatsquare, color: '#d97706', cardImg: '/image/card-greatsquare.jpg', spotImg: '/image/spot-greatsquare.jpg', url: 'https://www.greatsquaremed.com' },
  { num: '05', id: 'edutrust', name: 'SQUARE EDUTRUST', logo: LOGOS.edutrust, color: '#059669', cardImg: '/image/card-edutrust.jpg', spotImg: '/image/spot-edutrust.jpg', url: 'https://www.squareedutrust.com' },
];

const officialWebsites = [
  { label: 'www.squaremedtech.com', url: 'https://www.squaremedtech.com' },
  { label: 'www.squaremedtrust.com', url: 'https://www.squaremedtrust.com' },
  { label: 'www.squareadvisory.org', url: 'https://www.squareadvisory.org' },
  { label: 'www.jnlsmt.org', url: 'https://www.jnlsmt.org' },
  { label: 'www.squareedutrust.com', url: 'https://www.squareedutrust.com' },
  { label: 'www.greatsquare.com', url: 'https://www.greatsquaremed.com' },
];
const CONTACT_LABELS = {
  en: { phone: 'PHONE / WHATSAPP', email: 'EMAIL' },
  bn: { phone: 'ফোন / হোয়াটসঅ্যাপ', email: 'ইমেইল' },
  zh: { phone: '电话 / WHATSAPP', email: '电子邮箱' },
  ru: { phone: 'ТЕЛЕФОН / WHATSAPP', email: 'ЭЛ. ПОЧТА' },
  ar: { phone: 'الهاتف / واتساب', email: 'البريد الإلكتروني' },
  fr: { phone: 'TÉLÉPHONE / WHATSAPP', email: 'E-MAIL' },
};
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [manualSelect, setManualSelect] = useState(false);
  const [lang, setLang] = useState('en');
  const [langOpen, setLangOpen] = useState(false);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const activeLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
const VALID_PAGES = ['medtrust', 'advisory', 'journal', 'greatsquare', 'edutrust'];

const getPageFromHash = () => {
  const hash = window.location.hash.replace('#/', '').replace('#', '').trim();
  return VALID_PAGES.includes(hash) && window.location.hash.startsWith('#/') ? hash : null;
};

// App() এর ভেতরে:
const [activePage, setActivePage] = useState(getPageFromHash);

useEffect(() => {
  const onHashChange = () => {
    setActivePage(getPageFromHash());
    if (window.location.hash.startsWith('#/')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  window.addEventListener('hashchange', onHashChange);
  return () => window.removeEventListener('hashchange', onHashChange);
}, []);

const openDivisionPage = (pageId) => {
  window.location.hash = `#/${pageId}`;
  setActivePage(pageId);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const goHomeAndScroll = (sectionId = '') => {
  setActivePage(null);
  if (sectionId) {
    window.location.hash = `#${sectionId}`;
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  } else {
    window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = activeLangObj.dir;
  }, [lang, activeLangObj.dir]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const delay = manualSelect ? 6000 : 3000;
    const timer = setTimeout(() => {
      setManualSelect(false);
      setCurrentSlide((prev) => (prev + 1) % SLIDE_META.length);
    }, delay);

    return () => clearTimeout(timer);
  }, [currentSlide, manualSelect]);

  const nextSlide = () => {
    setManualSelect(true);
    setCurrentSlide((prev) => (prev + 1) % SLIDE_META.length);
  };

  const prevSlide = () => {
    setManualSelect(true);
    setCurrentSlide((prev) => (prev - 1 + SLIDE_META.length) % SLIDE_META.length);
  };

  const goToSlide = (idx) => {
    setManualSelect(true);
    setCurrentSlide(idx);
  };

  return (
    <div dir={activeLangObj.dir}>
      {/* Top Navbar */}
     <header className={`ug-header ${scrolled ? 'scrolled' : ''}`}>
  <div className="container ug-nav-wrap">
    <a
      href="#"
      className="ug-brand"
      onClick={(e) => {
        e.preventDefault();
        goHomeAndScroll('');
      }}
    >
      <WhiteParentLogo className="nav-brand-logo" />
    </a>

          <nav className="ug-nav" style={{ gap: '16px', marginLeft: '20px' }}>
            <a href="#about" onClick={(e) => { e.preventDefault(); goHomeAndScroll('about'); }}>
              {t.nav.about}
            </a>

            <div className="ug-drop">
              <a href="#divisions" onClick={(e) => { e.preventDefault(); goHomeAndScroll('divisions'); }}>
                {t.nav.divisions} <span className="arrow">&#9662;</span>
              </a>
              <div className="ug-drop-menu">
                {DIVISION_META.map((d) => (
                  <a
                    key={d.id}
                    href={`#${d.id}`}
                    onClick={(e) => { e.preventDefault(); goHomeAndScroll(d.id); }}
                  >
                    <span className="c-dot" style={{ background: d.color }}></span>
                    {d.num}. {d.name}
                  </a>
                ))}
              </div>
            </div>

            <a href="#/medtrust" onClick={(e) => { e.preventDefault(); openDivisionPage('medtrust'); }}>
              {t.nav.medtrust}
            </a>
            <a href="#/advisory" onClick={(e) => { e.preventDefault(); openDivisionPage('advisory'); }}>
              {t.nav.advisory}
            </a>
            <a href="#/journal" onClick={(e) => { e.preventDefault(); openDivisionPage('journal'); }}>
              {t.nav.journal}
            </a>
            <a href="#/greatsquare" onClick={(e) => { e.preventDefault(); openDivisionPage('greatsquare'); }}>
              {t.nav.greatsquare}
            </a>
            <a href="#/edutrust" onClick={(e) => { e.preventDefault(); openDivisionPage('edutrust'); }}>
              {t.nav.edutrust}
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); goHomeAndScroll('contact'); }}>
              {t.nav.contact}
            </a>

            {/* Language Switcher */}
            <div style={{ position: 'relative', flexShrink: 0, marginLeft: '6px' }}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-label="Select Language"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  color: '#f8fafc',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  padding: '6px 12px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  outline: 'none',
                }}
              >
                <span>&#127760;</span>
                <span>{activeLangObj.label}</span>
                <span style={{ fontSize: '10px', opacity: 0.85 }}>&#9662;</span>
              </button>

              {langOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 10px)',
                    right: activeLangObj.dir === 'rtl' ? 'auto' : 0,
                    left: activeLangObj.dir === 'rtl' ? 0 : 'auto',
                    minWidth: '155px',
                    background: '#ffffff',
                    borderRadius: '10px',
                    padding: '6px',
                    boxShadow: '0 18px 36px rgba(5, 17, 36, 0.32)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '3px',
                    zIndex: 999,
                  }}
                >
                  {LANGUAGES.map((l) => {
                    const isActive = lang === l.code;
                    return (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          setLang(l.code);
                          setLangOpen(false);
                        }}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          width: '100%',
                          background: isActive ? '#eef4ff' : 'transparent',
                          border: 'none',
                          padding: '8px 12px',
                          borderRadius: '6px',
                          color: isActive ? '#0d59d1' : '#071a38',
                          fontSize: '13px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          textAlign: 'left',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <span>{l.name}</span>
                        <small style={{ color: isActive ? '#0d59d1' : '#64748b', fontSize: '10.5px', fontWeight: 700 }}>
                          {l.label}
                        </small>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>
      {activePage ? (
        <DivisionPage
          pageId={activePage}
          lang={lang}
          dir={activeLangObj.dir}
          tFooter={t.footer}
          logoSrc={LOGOS[activePage]}
          onBackHome={() => goHomeAndScroll('')}
        />
      ) : (
        <>
    {/* Hero Slider */}
      <section
        className="ug-hero"
        
      >
        <div className="hero-slides">
          {SLIDE_META.map((meta, idx) => {
            const s = t.slides[idx];
            return (
              <div
                key={idx}
                className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
                style={{
                  backgroundImage: `linear-gradient(90deg, rgba(5,17,36,0.91) 0%, rgba(7,26,56,0.65) 55%, rgba(5,17,36,0.34) 100%), url('${meta.img}')`,
                }}
              >
                <div
  className="container slide-content"
  style={{
    maxWidth: '100%',
    width: '100%',
    marginLeft: 0,
    marginRight: 0,
    paddingLeft: activeLangObj.dir === 'rtl' ? '24px' : '5%',
    paddingRight: activeLangObj.dir === 'rtl' ? '5%' : '24px',
  }}
>
  <span className="slide-kicker">{s.kicker}</span>
  <h1
    style={{
      fontSize: 'clamp(28px, 3.6vw, 44px)',
      lineHeight: 1.15,
      maxWidth: '640px',
    }}
  >
    {s.title}
  </h1>
  <p style={{ maxWidth: '580px' }}>{s.desc}</p>
  <a href={meta.btnLink} className="slide-link" style={{ background: meta.accent }}>
    {s.btnText}
  </a>
</div>
              </div>
            );
          })}
        </div>

        <div className="container hero-bottom-bar">
          <div className="hero-slide-tabs" role="tablist" aria-label="Hero Slides">
            {SLIDE_META.map((meta, idx) => (
              <button
                key={idx}
                type="button"
                className={`hero-tab-btn ${idx === currentSlide ? 'active' : ''}`}
                style={{ '--tab-accent': meta.accent }}
                onClick={() => goToSlide(idx)}
              >
                <span className="tab-bar"></span>
                <span className="tab-text">{t.slides[idx].shortLabel}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="slider-controls">
          <button id="prevSlide" onClick={prevSlide} aria-label="Previous Slide">&larr;</button>
          <button id="nextSlide" onClick={nextSlide} aria-label="Next Slide">&rarr;</button>
        </div>
      </section>

      {/* About Section */}
      <section className="ug-about" id="about">
        <div className="container ug-about-grid">
          <div className="about-narrative">
            <h2>{t.about.title1}<br />{t.about.title2}</h2>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <a href="#divisions" className="ug-circle-cta">
              <span className="circle-icon">&rarr;</span>
              <strong>{t.about.cta}</strong>
            </a>
          </div>

          <div
            className="about-side"
            style={{
              textAlign: activeLangObj.dir === 'rtl' ? 'right' : 'left',
              paddingLeft: activeLangObj.dir === 'rtl' ? 0 : '32px',
              paddingRight: activeLangObj.dir === 'rtl' ? '32px' : 0,
              borderLeft: activeLangObj.dir === 'rtl' ? 'none' : '1px solid #cbd5e1',
              borderRight: activeLangObj.dir === 'rtl' ? '1px solid #cbd5e1' : 'none',
            }}
          >
            <span className="follow-label">{t.about.connect}</span>
            <div className="social-rings" style={{ marginBottom: '22px' }}>
              <a href="https://www.facebook.com/profile.php?id=61580150999977" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
              <a href="https://www.youtube.com/@SQUAREMEDTRUST" target="_blank" rel="noopener noreferrer" aria-label="YouTube">&#9654;</a>
              <a href="#linkedin" onClick={(e) => e.preventDefault()} aria-label="LinkedIn" title="LinkedIn (Coming Soon)">in</a>
              <a href="https://www.jnlsmt.org" target="_blank" rel="noopener noreferrer" aria-label="Journal">J</a>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13.5px', color: '#334155' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#0d59d1', marginBottom: '2px' }}>
                  PHONE / WHATSAPP
                </div>
                <a href="tel:+8619512736464" dir="ltr" style={{ color: '#071a38', fontWeight: 700, textDecoration: 'none' }}>
                  (+86) 19512736464
                </a>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#0d59d1', marginBottom: '2px' }}>
                  EMAIL
                </div>
                <a href="mailto:info@squaremedtech.com" style={{ color: '#071a38', fontWeight: 600, textDecoration: 'none', wordBreak: 'break-all' }}>
                  info@squaremedtech.com
                </a>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#0d59d1', marginBottom: '2px' }}>
                  {t.footer.chinaLabel}
                </div>
                <span style={{ lineHeight: 1.55, display: 'block' }}>{t.footer.chinaFull}</span>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#0d59d1', marginBottom: '2px' }}>
                  {t.footer.dhakaLabel}
                </div>
                <span style={{ lineHeight: 1.55, display: 'block' }}>{t.footer.dhakaFull}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR DIVISIONS & SUBSIDIARIES */}
      <section className="ug-divisions" id="divisions">
        <div className="container-wide">
          <div className="div-header">
            <span className="div-eyebrow">{t.divisionsHeader.eyebrow}</span>
            <h2>{t.divisionsHeader.title}</h2>
            <p>{t.divisionsHeader.subtitle}</p>
          </div>

          <div className="divisions-5-grid">
            {DIVISION_META.map((div) => {
              const dt = t.divisions[div.id];
              return (
                <article key={div.id} className="div-card" style={{ '--wing-color': div.color }}>
                  <div className="div-img-box">
                    <img src={div.cardImg} alt={div.name} />
                    <span className="div-num">{div.num}</span>
                  </div>
                  <div className="div-body">
                    <div
                      className="wing-logo-box"
                      style={{
                        height: '74px',
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: div.id === 'journal' ? '0 2px' : '0 10px',
                        marginBottom: '16px',
                        borderBottom: '1px solid #e2e8f0',
                        boxSizing: 'border-box',
                        overflow: 'hidden',
                      }}
                    >
                      <AutoTrimmedLogo
                        src={div.logo}
                        alt={div.name}
                        style={{
                          maxHeight: div.id === 'journal' ? '52px' : div.id === 'greatsquare' ? '20px' : '32px',
                          maxWidth: div.id === 'journal' ? '100%' : '86%',
                          width: div.id === 'journal' ? '100%' : 'auto',
                          height: 'auto',
                          objectFit: 'contain',
                          display: 'block',
                          margin: '0 auto',
                        }}
                      />
                    </div>
                    <ul className="wing-bullets">
                      {dt.bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                    <a href={`#${div.id}`} className="wing-link">{t.divisionsHeader.viewDetails}</a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5 Division Spotlight Sections */}
      {DIVISION_META.map((div, idx) => {
        const dt = t.divisions[div.id];
        const isReverse = idx % 2 === 1;
        return (
          <section
            key={div.id}
            className={`wing-spotlight ${isReverse ? 'bg-tinted' : ''}`}
            id={div.id}
            style={{ '--accent': div.color }}
          >
            <div className={`container spotlight-grid ${isReverse ? 'reverse' : ''}`}>
              <div className="spot-visual">
                <img src={div.spotImg} alt={div.name} />
                <div className="spot-float-tag">
                  <span>{div.num}</span>
                  <strong>{dt.floatTag}</strong>
                </div>
              </div>
              <div className="spot-content">
                <div className="spot-logo-header">
                  <AutoTrimmedLogo
                    src={div.logo}
                    alt={`${div.name} Logo`}
                    className={`spot-brand-logo ${div.id === 'journal' ? 'wide-spot-logo' : ''}`}
                  />
                  <span className="spot-div-tag">{dt.divTag}</span>
                </div>
                <p className="spot-desc">{dt.desc}</p>
                <div className="spot-pillars">
                  <div className="pillar-item">
                    <strong>{dt.p1Title}</strong>
                    <span>{dt.p1Desc}</span>
                  </div>
                  <div className="pillar-item">
                    <strong>{dt.p2Title}</strong>
                    <span>{dt.p2Desc}</span>
                  </div>
                </div>
                <div className="spot-actions">
                  <a href={div.url} target="_blank" rel="noopener noreferrer" className="btn-wing-visit">
                    {dt.visitBtn}
                  </a>
                  <span className="spot-hint">{dt.hint}</span>
                </div>
              </div>
            </div>
          </section>
        );
      })}
</>
      )}
      {/* Footer */}
      <footer className="leaflet-footer" id="contact">
        <div className="container">
          <div className="lf-top-strip">
            <div>
              <span className="lf-eyebrow">SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD</span>
              <h3>{t.footer.ctaTitle}</h3>
            </div>
            <div className="lf-cta-group">
              <a href="#divisions" className="btn-royal">{t.footer.exploreBtn}</a>
              <a href="mailto:info@squaremedtech.com" className="btn-glass-white">info@squaremedtech.com</a>
            </div>
          </div>

          <div className="lf-main-grid-4">
            <div>
              <WhiteParentLogo className="footer-brand-logo" />
              <p className="lf-company-legal">SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD</p>
              <p className="lf-about-text">{t.footer.aboutText}</p>
              <div className="lf-follow-row">
                <a href="https://www.facebook.com/profile.php?id=61580150999977" target="_blank" rel="noopener noreferrer" className="lf-social-pill">
                  <span className="s-badge fb">f</span>
                  <span>Square MedTech</span>
                </a>
                <a href="https://www.youtube.com/@SQUAREMEDTRUST" target="_blank" rel="noopener noreferrer" className="lf-social-pill">
                  <span className="s-badge yt">&#9654;</span>
                  <span>@SQUAREMEDTECH</span>
                </a>
              </div>
            </div>

            <div>
              <h4>{t.footer.colDivisions}</h4>
              <ul className="lf-links">
                {DIVISION_META.map((d) => (
                  <li key={d.id}>
                    <a href={`#${d.id}`}>
                      <span className="dot-sm" style={{ background: d.color }}></span>
                      {d.num}. {d.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4>{t.footer.colWebsites}</h4>
              <ul className="lf-links">
                {officialWebsites.map((site) => (
                  <li key={site.label}>
                    <a href={site.url} target="_blank" rel="noopener noreferrer">
                      <span className="globe-dot">&#127760;</span>
                      {site.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4>{t.footer.colOffices}</h4>
              <ul className="lf-contact-list">
                <li>
                  <span className="lf-ico">&#9742;</span>
                  <a href="tel:+8619512736464" dir="ltr">(+86) 19512736464</a>
                </li>
                <li>
                  <span className="lf-ico">&#9993;</span>
                  <a href="mailto:info@squaremedtech.com">info@squaremedtech.com</a>
                </li>
                <li>
                  <span className="lf-ico">&#9906;</span>
                  <span><strong>{t.footer.chinaLabel}</strong> {t.footer.chinaFull}</span>
                </li>
                <li>
                  <span className="lf-ico">&#9906;</span>
                  <span><strong>{t.footer.dhakaLabel}</strong> {t.footer.dhakaFull}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lf-bottom-bar">
            <span>{t.footer.copyright}</span>
            <span>{t.footer.portal}</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/8619512736464"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
        title={t.waTitle}
      >
        <svg viewBox="0 0 24 24" width="32" height="32" fill="#ffffff" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
        </svg>
      </a>
    </div>
  );
}