import { DIVISION_PAGES } from './divisionPagesData';

const SIDEBAR_LABELS = {
  en: { phone: 'PHONE / WHATSAPP', email: 'EMAIL', hours: 'HOURS' },
  bn: { phone: 'ফোন / হোয়াটসঅ্যাপ', email: 'ইমেইল', hours: 'সময়সূচি' },
  zh: { phone: '电话 / WHATSAPP', email: '电子邮箱', hours: '工作时间' },
  ru: { phone: 'ТЕЛЕФОН / WHATSAPP', email: 'ЭЛ. ПОЧТА', hours: 'ЧАСЫ РАБОТЫ' },
  ar: { phone: 'الهاتف / واتساب', email: 'البريد الإلكتروني', hours: 'ساعات العمل' },
  fr: { phone: 'TÉLÉPHONE / WHATSAPP', email: 'E-MAIL', hours: 'HORAIRES' },
};

const ringStyle = {
  width: '36px',
  height: '36px',
  borderRadius: '50%',
  border: '1px solid #cbd5e1',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#071a38',
  textDecoration: 'none',
  fontWeight: 700,
  fontSize: '13.5px',
  background: '#ffffff',
};

export default function DivisionPage({ pageId, lang, dir, tFooter, logoSrc, onBackHome }) {
  const pageData = DIVISION_PAGES[pageId];
  if (!pageData) return null;

  const content = pageData[lang] || pageData.en;
  const labels = SIDEBAR_LABELS[lang] || SIDEBAR_LABELS.en;
  const accent = pageData.color;
  const isRtl = dir === 'rtl';

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', paddingTop: '72px' }}>
      {/* Clean Single Hero Banner */}
      <section
        style={{
          background: 'linear-gradient(125deg, #06142b 0%, #0b2345 100%)',
          color: '#ffffff',
          padding: '56px 20px 60px',
          borderBottom: `3px solid ${accent}`,
        }}
      >
        <div style={{ maxWidth: '1180px', margin: '0 auto', textAlign: isRtl ? 'right' : 'left' }}>
          <button
            type="button"
            onClick={onBackHome}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#93c5fd',
              fontSize: '13.5px',
              fontWeight: 600,
              cursor: 'pointer',
              padding: 0,
              marginBottom: '18px',
            }}
          >
            {content.backBtn}
          </button>

          <div
            style={{
              fontSize: '11.5px',
              fontWeight: 700,
              letterSpacing: '1.2px',
              color: '#cbd5e1',
              marginBottom: '10px',
              textTransform: 'uppercase',
            }}
          >
            {content.badge}
          </div>

          <h1
            style={{
              fontSize: 'clamp(30px, 4vw, 44px)',
              fontWeight: 800,
              lineHeight: 1.15,
              margin: '0 0 14px',
              color: '#ffffff',
            }}
          >
            {content.title}
          </h1>

          <p
            style={{
              fontSize: '16.5px',
              lineHeight: 1.7,
              color: '#cbd5e1',
              maxWidth: '720px',
              margin: '0 0 26px',
            }}
          >
            {content.subtitle}
          </p>

          <a
            href={pageData.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: accent,
              color: '#ffffff',
              padding: '11px 22px',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            {content.visitBtn}
          </a>
        </div>
      </section>

      {/* Main Formal Editorial Content + Clean Connect Sidebar */}
      <section style={{ maxWidth: '1180px', margin: '0 auto', padding: '48px 20px 76px' }}>
        <div
          className="div-page-layout"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) 300px',
            gap: '48px',
            alignItems: 'start',
          }}
        >
          {/* Left Formal 1-Page Document */}
          <article
            style={{
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: 'clamp(28px, 4vw, 44px)',
              textAlign: isRtl ? 'right' : 'left',
            }}
          >
            <div style={{ marginBottom: '32px' }}>
              <div
                style={{
                  fontSize: '11.5px',
                  fontWeight: 700,
                  letterSpacing: '1px',
                  color: accent,
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                }}
              >
                {content.mainTag}
              </div>
              <h2
                style={{
                  fontSize: '24px',
                  fontWeight: 800,
                  color: '#071a38',
                  margin: '0 0 18px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid #e2e8f0',
                }}
              >
                {content.mainHeader}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {content.cards.map((section, idx) => (
                  <div
                    key={idx}
                    style={{
                      paddingBottom: idx < content.cards.length - 1 ? '18px' : 0,
                      borderBottom: idx < content.cards.length - 1 ? '1px solid #f1f5f9' : 'none',
                    }}
                  >
                    <h3
                      style={{
                        fontSize: '17px',
                        fontWeight: 700,
                        color: '#0f294a',
                        margin: '0 0 6px',
                      }}
                    >
                      {section.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '15px',
                        lineHeight: 1.75,
                        color: '#475569',
                        margin: 0,
                      }}
                    >
                      {section.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ paddingTop: '24px', borderTop: '2px solid #f1f5f9' }}>
              <h2
                style={{
                  fontSize: '20px',
                  fontWeight: 800,
                  color: '#071a38',
                  margin: '0 0 16px',
                }}
              >
                {content.secHeader}
              </h2>

              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '11px',
                }}
              >
                {content.items.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      fontSize: '15px',
                      lineHeight: 1.6,
                      color: '#334155',
                    }}
                  >
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: accent,
                        marginTop: '9px',
                        flexShrink: 0,
                      }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Right Minimal Sticky "Connect With" Sidebar */}
          {/* Right Minimal Sticky "Connect With" Sidebar */}
          {/* Right Minimal Sticky "Connect With" Sidebar */}
          <aside
            style={{
              position: 'sticky',
              top: '96px',
              zIndex: 10,
              paddingLeft: isRtl ? 0 : '28px',
              paddingRight: isRtl ? '28px' : 0,
              borderLeft: isRtl ? 'none' : '1px solid #cbd5e1',
              borderRight: isRtl ? '1px solid #cbd5e1' : 'none',
              textAlign: isRtl ? 'right' : 'left',
            }}
          >
            <img
              src={logoSrc}
              alt={content.title}
              style={{ maxHeight: '30px', width: 'auto', objectFit: 'contain', display: 'block', marginBottom: '20px' }}
            />

            <div
              style={{
                fontSize: '11.5px',
                fontWeight: 800,
                letterSpacing: '1px',
                color: '#071a38',
                marginBottom: '12px',
              }}
            >
              {content.sidebarTitle.toUpperCase()}
            </div>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '22px', position: 'relative', zIndex: 20 }}>
              <a
                href="https://www.facebook.com/profile.php?id=61580150999977"
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...ringStyle, cursor: 'pointer' }}
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href="https://www.youtube.com/@SQUAREMEDTRUST"
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...ringStyle, cursor: 'pointer' }}
                aria-label="YouTube"
              >
                &#9654;
              </a>
              <a
                href="#linkedin"
                onClick={(e) => e.preventDefault()}
                style={{ ...ringStyle, cursor: 'pointer' }}
                aria-label="LinkedIn"
                title="LinkedIn (Coming Soon)"
              >
                in
              </a>
              <a
                href="https://www.jnlsmt.org"
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...ringStyle, cursor: 'pointer' }}
                aria-label="Journal"
              >
                J
              </a>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13.5px', color: '#334155' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: accent, marginBottom: '2px' }}>
                  {labels.phone}
                </div>
                <a href="tel:+8619512736464" dir="ltr" style={{ color: '#071a38', fontWeight: 700, textDecoration: 'none' }}>
                  {pageData.phone}
                </a>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: accent, marginBottom: '2px' }}>
                  {labels.email}
                </div>
                <a href={`mailto:${pageData.email}`} style={{ color: '#071a38', fontWeight: 600, textDecoration: 'none', wordBreak: 'break-all' }}>
                  {pageData.email}
                </a>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: accent, marginBottom: '2px' }}>
                  {labels.hours}
                </div>
                <span>{content.officeHours}</span>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: accent, marginBottom: '2px' }}>
                  {tFooter.chinaLabel}
                </div>
                <span style={{ lineHeight: 1.55, display: 'block' }}>{tFooter.chinaFull}</span>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: accent, marginBottom: '2px' }}>
                  {tFooter.dhakaLabel}
                </div>
                <span style={{ lineHeight: 1.55, display: 'block' }}>{tFooter.dhakaFull}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}