import { useState, useEffect } from 'react';
import './index.css';

const LOGOS = {
  parent: '/logos/square-medtech.png',
  medtrust: '/logos/square-medtrust.png',
  advisory: '/logos/square-advisory.png',
  journal: '/logos/jismt.png',
  greatsquare: '/logos/great-square.png',
  edutrust: '/logos/square-edutrust.png',
};

/* Automatically Trims Transparent Padding Around Logo PNGs */
function AutoTrimmedLogo({ src, alt, className = '' }) {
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
            const alpha = data[(y * w + x) * 4 + 3];
            if (alpha > 12) {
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

  return <img src={trimmedSrc} alt={alt} className={className} />;
}

/* Converts Dark Navy Text to Pure White While Keeping the Original Red/Burgundy '+' Emblem */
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
            const r = d[i];
            const g = d[i + 1];
            const b = d[i + 2];
            const a = d[i + 3];

            if (a > 12) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
              found = true;
            }

            if (a === 0) continue;
            const isBurgundyAccent = r - g > 35 && r > b;
            if (!isBurgundyAccent) {
              d[i] = 255;
              d[i + 1] = 255;
              d[i + 2] = 255;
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

const slides = [
  {
    kicker: 'PARENT HOLDING & MEDTECH INNOVATION GROUP',
    title: 'UNIFYING FIVE HEALTHCARE VENTURES UNDER ONE VISION',
    desc: 'Governing an integrated ecosystem across cross-border clinical care, medical device R&D, peer-reviewed publishing, certified equipment supply, and global education.',
    btnText: 'Explore Our 5 Divisions →',
    btnLink: '#divisions',
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=85',
  },
  {
    kicker: 'SHENZHEN HQ • DHAKA REGIONAL HUB',
    title: 'BRIDGING CLINICAL EXCELLENCE & GLOBAL MEDTECH',
    desc: 'Founded by specialist physicians and biomedical engineers to connect international patients, hospitals, researchers, and medical innovators.',
    btnText: 'Discover Square MedTech →',
    btnLink: '#about',
    img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1800&q=85',
  },
  {
    kicker: 'OPEN SCIENCE • REGULATORY COMPLIANCE',
    title: 'ADVANCING EVIDENCE-BASED MEDICAL DISCOVERY',
    desc: 'Supporting global clinical trials (ISO 14155) and open-access scientific publishing with 380+ contributing researchers worldwide.',
    btnText: 'Explore Research Wing →',
    btnLink: '#journal',
    img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1800&q=85',
  },
];

const divisions = [
  {
    num: '01',
    id: 'medtrust',
    name: 'SQUARE MEDTRUST',
    logo: LOGOS.medtrust,
    isWideLogo: false,
    color: '#7c3aed',
    img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=700&q=80',
    bullets: [
      'International patient care & overseas treatment',
      'Multi-specialist second opinions in 7 days',
      'International doctors fellowship & training',
    ],
  },
  {
    num: '02',
    id: 'advisory',
    name: 'SQUARE ADVISORY',
    logo: LOGOS.advisory,
    isWideLogo: false,
    color: '#0d59d1',
    img: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=700&q=80',
    bullets: [
      'MedTech & Biotech clinical trials (ISO 14155)',
      'EU MDR, US FDA & China NMPA compliance',
      'QMS implementation & technical writing',
    ],
  },
  {
    num: '03',
    id: 'journal',
    name: 'JNLSMT JOURNAL',
    logo: LOGOS.journal,
    isWideLogo: true,
    color: '#0284c7',
    img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=80',
    bullets: [
      'Double-blind peer-reviewed medical journal',
      '380+ contributing global researchers',
      'Open-access clinical & engineering papers',
    ],
  },
  {
    num: '04',
    id: 'greatsquare',
    name: 'GREAT SQUARE',
    logo: LOGOS.greatsquare,
    isWideLogo: false,
    color: '#d97706',
    img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=700&q=80',
    bullets: [
      'Direct sourcing from Shenzhen manufacturers',
      'Diagnostic imaging & hospital equipment',
      'Strict quality & regulatory verification',
    ],
  },
  {
    num: '05',
    id: 'edutrust',
    name: 'SQUARE EDUTRUST',
    logo: LOGOS.edutrust,
    isWideLogo: false,
    color: '#059669',
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=80',
    bullets: [
      'International medical university admissions',
      'Scholarship & academic mobility advisory',
      'Cross-border institutional partnerships',
    ],
  },
];

const officialWebsites = [
  { label: 'www.squaremedtech.com', url: 'https://www.squaremedtech.com' },
  { label: 'www.squaremedtrust.com', url: 'https://www.squaremedtrust.com' },
  { label: 'www.squareadvisory.com', url: 'https://www.squareadvisory.com' },
  { label: 'www.jnlsmt.org', url: 'https://www.jnlsmt.org' },
  { label: 'www.squareedutrust.com', url: 'https://www.squareedutrust.com' },
  { label: 'www.greatsquare.com', url: 'https://www.greatsquare.com' },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <>
      {/* Top Navbar */}
      <header className={`ug-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container ug-nav-wrap">
          <a href="#" className="ug-brand">
            <WhiteParentLogo className="nav-brand-logo" />
          </a>

          <nav className="ug-nav">
            <a href="#about">About Group</a>
            <div className="ug-drop">
              <a href="#divisions">Our Divisions <span className="arrow">&#9662;</span></a>
              <div className="ug-drop-menu">
                {divisions.map((d) => (
                  <a key={d.id} href={`#${d.id}`}>
                    <span className="c-dot" style={{ background: d.color }}></span>
                    {d.num}. {d.name}
                  </a>
                ))}
              </div>
            </div>
            <a href="#medtrust">MedTrust</a>
            <a href="#advisory">Advisory</a>
            <a href="#journal">Journal</a>
            <a href="#greatsquare">Great Square</a>
            <a href="#edutrust">EduTrust</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Slider */}
      <section className="ug-hero">
        <div className="hero-slides">
          {slides.map((s, idx) => (
            <div
              key={idx}
              className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(5,17,36,0.88) 0%, rgba(7,26,56,0.55) 55%, rgba(5,17,36,0.28) 100%), url('${s.img}')`,
              }}
            >
              <div className="container slide-content">
                <span className="slide-kicker">{s.kicker}</span>
                <h1>{s.title}</h1>
                <p>{s.desc}</p>
                <a href={s.btnLink} className="slide-link">{s.btnText}</a>
              </div>
            </div>
          ))}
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
            <h2>ONE STRATEGIC PARENT GROUP.<br />FIVE SPECIALIZED ENTERPRISES.</h2>
            <p>
              Headquartered in Shenzhen with a regional coordination hub in Dhaka, <strong>Square MedTech</strong> serves as the parent holding organization governing five specialized healthcare and medical technology ventures. Founded by a multidisciplinary board of clinical specialists—spanning Cardiovascular Medicine, Medical Imaging, Orthopedic Surgery, Dentistry—and biomedical engineers, our group unifies clinical precision with global innovation.
            </p>
            <p>
              Rather than operating as a single service desk, Square MedTech empowers five independent portals to serve international patients, hospitals, medical device manufacturers, researchers, and students with dedicated expertise.
            </p>
            <a href="#divisions" className="ug-circle-cta">
              <span className="circle-icon">&rarr;</span>
              <strong>EXPLORE OUR 5 COMPANIES</strong>
            </a>
          </div>

          <div className="about-side">
            <span className="follow-label">CONNECT WITH GROUP</span>
            <div className="social-rings">
              <a href="https://www.facebook.com/profile.php?id=61580150999977" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
              <a href="https://www.youtube.com/@SQUAREMEDTRUST" target="_blank" rel="noopener noreferrer" aria-label="YouTube">&#9654;</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="https://www.jnlsmt.org" target="_blank" rel="noopener noreferrer" aria-label="Journal">J</a>
            </div>
            <div className="hub-mini-note">
              <strong>CHINA HEADQUARTERS</strong>
              <span>Bao&apos;an, Shenzhen, Guangdong (518000)</span>
              <strong style={{ marginTop: '12px' }}>DHAKA REGIONAL OFFICE</strong>
              <span>Medona Tower, Mohakhali C/A, Dhaka-1213</span>
            </div>
          </div>
        </div>
      </section>

      {/* OUR DIVISIONS & SUBSIDIARIES */}
      <section className="ug-divisions" id="divisions">
        <div className="container-wide">
          <div className="div-header">
            <span className="div-eyebrow">PARENT HOLDING PORTFOLIO</span>
            <h2>OUR DIVISIONS &amp; SUBSIDIARIES</h2>
            <p>Five specialized operating companies governed under Square MedTech</p>
          </div>

          <div className="divisions-5-grid">
            {divisions.map((div) => (
              <article key={div.id} className="div-card" style={{ '--wing-color': div.color }}>
                <div className="div-img-box">
                  <img src={div.img} alt={div.name} />
                  <span className="div-num">{div.num}</span>
                </div>
                <div className="div-body">
                  <div className="wing-logo-box">
                    <AutoTrimmedLogo
                      src={div.logo}
                      alt={div.name}
                      className={`wing-logo-img ${div.isWideLogo ? 'wide-logo' : ''}`}
                    />
                  </div>
                  <ul className="wing-bullets">
                    {div.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                  <a href={`#${div.id}`} className="wing-link">View Division Details &darr;</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 01. Square MedTrust */}
      <section className="wing-spotlight" id="medtrust" style={{ '--accent': '#7c3aed' }}>
        <div className="container spotlight-grid">
          <div className="spot-visual">
            <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85" alt="Square MedTrust" />
            <div className="spot-float-tag"><span>DIVISION 01</span><strong>Patients &amp; Physicians</strong></div>
          </div>
          <div className="spot-content">
            <div className="spot-logo-header">
              <AutoTrimmedLogo src={LOGOS.medtrust} alt="Square MedTrust Logo" className="spot-brand-logo" />
              <span className="spot-div-tag">DIVISION 01 &bull; PATIENT CARE &amp; DOCTORS TRAINING</span>
            </div>
            <p className="spot-desc">
              <strong>Square MedTrust</strong> serves both international patients seeking specialized overseas medical treatment and physicians advancing their clinical expertise. We connect patients directly with leading specialist hospitals abroad while organizing structured clinical fellowships and hands-on training programs for doctors.
            </p>
            <div className="spot-pillars">
              <div className="pillar-item"><strong>For International Patients</strong><span>Cross-border hospital coordination, treatment planning, and multi-specialist written second opinions within 7 days.</span></div>
              <div className="pillar-item"><strong>For Medical Professionals</strong><span>International doctors training, clinical observation fellowships, and specialist surgical &amp; diagnostic workshops.</span></div>
            </div>
            <div className="spot-actions">
              <a href="https://www.squaremedtrust.com" target="_blank" rel="noopener noreferrer" className="btn-wing-visit">Visit squaremedtrust.com ↗</a>
              <span className="spot-hint">Explore patient pathways &amp; doctor training programs</span>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Square Advisory */}
      <section className="wing-spotlight bg-tinted" id="advisory" style={{ '--accent': '#0d59d1' }}>
        <div className="container spotlight-grid reverse">
          <div className="spot-visual">
            <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85" alt="Square Advisory" />
            <div className="spot-float-tag"><span>DIVISION 02</span><strong>R&amp;D &amp; Regulatory CRO</strong></div>
          </div>
          <div className="spot-content">
            <div className="spot-logo-header">
              <AutoTrimmedLogo src={LOGOS.advisory} alt="Square Advisory Logo" className="spot-brand-logo" />
              <span className="spot-div-tag">DIVISION 02 &bull; R&amp;D &amp; REGULATORY ADVISORY</span>
            </div>
            <p className="spot-desc">
              <strong>Square Advisory</strong> acts as a specialized Contract Research Organization (CRO) and regulatory consultancy for medical device, SaMD, and biotech innovators—guiding products from early clinical validation to global market authorization.
            </p>
            <div className="spot-pillars">
              <div className="pillar-item"><strong>Clinical Trials &amp; Biostatistics</strong><span>End-to-end clinical investigation management compliant with ISO 14155 and Good Clinical Practice (GCP).</span></div>
              <div className="pillar-item"><strong>Global Regulatory Submissions</strong><span>Quality Management Systems (QMS), technical files, and regulatory strategy for EU MDR, US FDA, and China NMPA.</span></div>
            </div>
            <div className="spot-actions">
              <a href="https://www.squareadvisory.com" target="_blank" rel="noopener noreferrer" className="btn-wing-visit">Visit squareadvisory.com ↗</a>
              <span className="spot-hint">Access CRO &amp; regulatory consulting services</span>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Journal */}
      <section className="wing-spotlight" id="journal" style={{ '--accent': '#0284c7' }}>
        <div className="container spotlight-grid">
          <div className="spot-visual">
            <img src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=85" alt="JNLSMT Journal" />
            <div className="spot-float-tag"><span>DIVISION 03</span><strong>ISSN 2789-1234</strong></div>
          </div>
          <div className="spot-content">
            <div className="spot-logo-header">
              <AutoTrimmedLogo src={LOGOS.journal} alt="JNLSMT Journal Logo" className="spot-brand-logo wide-spot-logo" />
              <span className="spot-div-tag">DIVISION 03 &bull; PEER-REVIEWED OPEN JOURNAL</span>
            </div>
            <p className="spot-desc">
              The <strong>Journal of International Square MedTech (JNLSMT)</strong> is our group&apos;s open-access scientific publishing wing—dedicated to disseminating high-impact clinical studies, biomedical engineering breakthroughs, and translational healthcare research worldwide.
            </p>
            <div className="spot-pillars">
              <div className="pillar-item"><strong>Rigorous Peer Review</strong><span>Double-blind editorial evaluation across Endocrinology, Immunology, Oncology, Biomedical Engineering, and Clinical Sciences.</span></div>
              <div className="pillar-item"><strong>Global Research Network</strong><span>Supported by an international editorial board and 380+ contributing authors across academic and clinical institutions.</span></div>
            </div>
            <div className="spot-actions">
              <a href="https://www.jnlsmt.org" target="_blank" rel="noopener noreferrer" className="btn-wing-visit">Visit jnlsmt.org ↗</a>
              <span className="spot-hint">Read open-access articles or submit a manuscript</span>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Great Square */}
      <section className="wing-spotlight bg-tinted" id="greatsquare" style={{ '--accent': '#d97706' }}>
        <div className="container spotlight-grid reverse">
          <div className="spot-visual">
            <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=85" alt="Great Square" />
            <div className="spot-float-tag"><span>DIVISION 04</span><strong>MedTech Supply Chain</strong></div>
          </div>
          <div className="spot-content">
            <div className="spot-logo-header">
              <AutoTrimmedLogo src={LOGOS.greatsquare} alt="Great Square Logo" className="spot-brand-logo" />
              <span className="spot-div-tag">DIVISION 04 &bull; MEDICAL SOURCING &amp; EQUIPMENT</span>
            </div>
            <p className="spot-desc">
              Leveraging our headquarters in Shenzhen—China&apos;s foremost medical device manufacturing hub—<strong>Great Square</strong> connects hospitals, diagnostic centers, and healthcare distributors with verified, quality-certified medical equipment.
            </p>
            <div className="spot-pillars">
              <div className="pillar-item"><strong>Direct Manufacturer Verification</strong><span>On-site factory audits, technical compliance screening, and direct sourcing without intermediary markups.</span></div>
              <div className="pillar-item"><strong>Hospital &amp; Diagnostic Equipment</strong><span>End-to-end procurement and international logistics for imaging systems, clinical instruments, and medical consumables.</span></div>
            </div>
            <div className="spot-actions">
              <a href="https://www.greatsquare.com" target="_blank" rel="noopener noreferrer" className="btn-wing-visit">Visit greatsquare.com ↗</a>
              <span className="spot-hint">Explore medical equipment catalog &amp; sourcing</span>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Square EduTrust */}
      <section className="wing-spotlight" id="edutrust" style={{ '--accent': '#059669' }}>
        <div className="container spotlight-grid">
          <div className="spot-visual">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85" alt="Square EduTrust" />
            <div className="spot-float-tag"><span>DIVISION 05</span><strong>Global Academic Pathways</strong></div>
          </div>
          <div className="spot-content">
            <div className="spot-logo-header">
              <AutoTrimmedLogo src={LOGOS.edutrust} alt="Square EduTrust Logo" className="spot-brand-logo" />
              <span className="spot-div-tag">DIVISION 05 &bull; INTERNATIONAL EDUCATION CONSULTATION</span>
            </div>
            <p className="spot-desc">
              <strong>Square EduTrust</strong> empowers aspiring medical students, researchers, and healthcare graduates to access top international universities—bridging academic institutions across Asia and global education destinations.
            </p>
            <div className="spot-pillars">
              <div className="pillar-item"><strong>Medical &amp; Health Science Admissions</strong><span>Personalized university selection, MBBS/postgraduate application guidance, and scholarship advisory.</span></div>
              <div className="pillar-item"><strong>Institutional Academic Mobility</strong><span>Facilitating cross-border university collaborations, exchange programs, and pre-departure support.</span></div>
            </div>
            <div className="spot-actions">
              <a href="https://www.squareedutrust.com" target="_blank" rel="noopener noreferrer" className="btn-wing-visit">Visit squareedutrust.com ↗</a>
              <span className="spot-hint">Explore study abroad &amp; scholarship consultation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Elegant Footer with "Our 5 Divisions" + All Office & Official Website Info */}
      <footer className="leaflet-footer" id="contact">
        <div className="container">
          <div className="lf-top-strip">
            <div>
              <span className="lf-eyebrow">SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD</span>
              <h3>One Parent Hub. Five Specialized Healthcare Ventures.</h3>
            </div>
            <div className="lf-cta-group">
              <a href="#divisions" className="btn-royal">Explore All 5 Divisions</a>
              <a href="mailto:product@squaremedtech.com" className="btn-glass-white">product@squaremedtech.com</a>
            </div>
          </div>

          <div className="lf-main-grid-4">
            {/* Column 1: Parent Logo, Legal Name & Social */}
            <div>
              <WhiteParentLogo className="footer-brand-logo" />
              <p className="lf-company-legal">SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD</p>
              <p className="lf-about-text">
                Advancing medical technology, clinical research, and trusted international patient care between China and Bangladesh.
              </p>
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

            {/* Column 2: OUR 5 DIVISIONS */}
            <div>
              <h4>Our 5 Divisions</h4>
              <ul className="lf-links">
                {divisions.map((d) => (
                  <li key={d.id}>
                    <a href={`#${d.id}`}>
                      <span className="dot-sm" style={{ background: d.color }}></span>
                      {d.num}. {d.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Official Websites */}
            <div>
              <h4>Official Websites</h4>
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

            {/* Column 4: Our Offices */}
            <div>
              <h4>Our Offices</h4>
              <ul className="lf-contact-list">
                <li>
                  <span className="lf-ico">&#9742;</span>
                  <a href="tel:+8619811976744">+86 19811976744</a>
                </li>
                <li>
                  <span className="lf-ico">&#9993;</span>
                  <a href="mailto:product@squaremedtech.com">product@squaremedtech.com</a>
                </li>
                <li>
                  <span className="lf-ico">&#9906;</span>
                  <span>
                    <strong>China:</strong> 436, Building D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao&apos;an, Shenzhen, Guangdong, China. ZIP Code: 518000.
                  </span>
                </li>
                <li>
                  <span className="lf-ico">&#9906;</span>
                  <span>
                    <strong>Dhaka:</strong> Room No: 4, Level 11, Medona Tower, 28 Mohakhali C/A, Dhaka, Bangladesh, Postal Code: 1213.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lf-bottom-bar">
            <span>Copyright &copy; Square MedTech | All Rights Reserved</span>
            <span>Parent Holding Portal</span>
          </div>
        </div>
      </footer>
    </>
  );
}