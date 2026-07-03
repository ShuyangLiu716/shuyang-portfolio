import { useState } from "react";
import { site, hero, whatido, projects, about, contact } from "./data/content";
import SplashCursor from "./components/SplashCursor";
import "./styles/global.css";
import "./styles/hero.css";
import "./styles/whatido.css";
import "./styles/projects.css";
import "./styles/awards.css";
import "./styles/about.css";
import "./styles/contact.css";

/* ─── Hero ─── */
function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="hero" id="home">
      <div className="hero-bg" style={{ backgroundImage: `url(${hero.videoSrc})` }} />
      <div className="hero-fallback" />
      <nav className="hero-nav container">
        <a className="hero-brand" href="#home">
          {site.brand}
          <span className="hero-brand-en">{site.brandEn}</span>
        </a>
        <button
          className={`hero-hamburger${menuOpen ? " active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="菜单"
        >
          <span /><span /><span />
        </button>
        <div className={`hero-links${menuOpen ? " open" : ""}`}>
          {site.navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="hero-cta" href={site.cta.href} onClick={() => setMenuOpen(false)}>
            {site.cta.label}
          </a>
        </div>
      </nav>

      <div className="hero-content container">
        <p className="hero-eyebrow">{hero.eyebrow}</p>
        <h1 className="hero-title">{hero.title}</h1>
        <p className="hero-attitude">{hero.attitude}</p>
        <p className="hero-subtitle">{hero.subtitle}</p>
        <div className="hero-actions">
          {hero.actions.map((action) => (
            <a
              key={action.href}
              href={action.href}
              className={action.primary ? "btn-primary" : "btn-outline"}
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── What I Do ─── */
function WhatIDo() {
  return (
    <section className="section whatido-section" id="whatido">
      <div className="container">
        <p className="kicker">{whatido.kicker}</p>
        <h2 className="section-title">{whatido.title}</h2>
        <div className="whatido-grid">
          {whatido.items.map((item, i) => (
            <article className={`whatido-card${item.primary ? " whatido-card--primary" : ""}`} key={i}>
              <h3>{item.title}<span className="whatido-en">{item.en}</span></h3>
              <p className="whatido-tagline">{item.tagline}</p>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Projects ─── */
function ProjectCard({ item }) {
  const platformTag = item.platform === "xiaohongshu"
    ? <span className="project-platform-xhs">小红书</span>
    : item.link && item.link.includes("bilibili")
      ? <span className="project-platform-bili">B站</span>
      : null;

  return (
    <article className={`project-card${item.link ? " project-card--linked" : ""}`}>
      {item.link ? (
        <a href={item.link} target="_blank" rel="noopener noreferrer" className="project-card-link">
          <div className="img-placeholder project-bg">
            <img src={item.image} alt={item.title} loading="lazy" />
          </div>
          <div className="project-info">
            <div className="project-tag">
              {item.tag}
              {platformTag}
            </div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <span className="project-watch">观看 →</span>
          </div>
        </a>
      ) : (
        <>
          <div className="img-placeholder project-bg">
            <img src={item.image} alt={item.title} loading="lazy" />
          </div>
          <div className="project-info">
            <div className="project-tag">{item.tag}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        </>
      )}
    </article>
  );
}

function Projects() {
  const allProjects = [...projects.items, ...(projects.extras || [])];

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <p className="kicker">{projects.kicker}</p>
        <h2 className="section-title">{projects.title}</h2>
        <div className="project-grid">
          {allProjects.map((item, i) => (
            <ProjectCard item={item} key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── About ─── */
function About() {
  const { story } = about;
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <p className="kicker">{about.kicker}</p>
        <h2 className="section-title">{about.title}</h2>
        <p className="about-tagline">{about.tagline}</p>
        {about.taglineEn && <p className="about-tagline-en">{about.taglineEn}</p>}
        <p className="about-degree">{about.degree}</p>

        {/* 传承谱系 */}
        <div className="about-lineage">
          {about.identity.map((item, i) => (
            <span className="about-lineage-item" key={i}>{item}</span>
          ))}
        </div>

        {/* 三张照片 */}
        <div className="about-photos">
          <div className="about-photo-item">
            <img src={about.image} alt="刘舒扬" />
          </div>
          <div className="about-photo-item">
            <img src={about.imageDaily} alt="刘舒扬" />
          </div>
          <div className="about-photo-item">
            <img src={about.imageSword} alt="刘舒扬" />
          </div>
        </div>

        {/* 故事 */}
        <div className="about-story">
          <div className="about-chapter-text">
            {story.paragraphs.map((p, i) => (
              <p key={i} className={p.length < 28 ? "about-p-emphasis" : ""}>{p}</p>
            ))}
          </div>
          {about.quote && (
            <blockquote className="about-quote">{about.quote}</blockquote>
          )}
        </div>

        {/* 赛场成绩 */}
        {about.awards && about.awards.length > 0 && (
          <div className="about-awards">
            <h3 className="about-subsection-title">赛场成绩</h3>
            <div className="about-awards-grid">
              {about.awards.map((row, i) => (
                <div className="about-award-card" key={i}>
                  <span className="about-award-year">{row.year}</span>
                  <div className="about-award-detail">
                    <span className="about-award-event">{row.event}</span>
                    <span className="about-award-result">{row.result}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 舞台经历 */}
        {about.practice && about.practice.length > 0 && (
          <div className="about-practice">
            <h3 className="about-subsection-title">舞台经历</h3>
            <div className="about-practice-list">
              {about.practice.map((item, i) => (
                <div className="about-practice-item" key={i}>
                  <span className="about-practice-year">{item.year}</span>
                  <span className="about-practice-dot" />
                  <span className="about-practice-project">{item.project}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 资质 */}
        {about.credentials && (
          <div className="about-credentials">
            <div className="about-credential-tier about-credential-tier--professional">
              {about.credentials.professional.map((item, i) => (
                <span className="about-credential-badge about-credential-badge--professional" key={i}>{item}</span>
              ))}
            </div>
            <div className="about-credential-tier about-credential-tier--association">
              {about.credentials.association.map((item, i) => (
                <span className="about-credential-badge about-credential-badge--association" key={i}>{item}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Contact ─── */
function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <p className="kicker">{contact.kicker}</p>
        <h2 className="section-title">{contact.title}</h2>
        <p className="contact-subtitle">{contact.subtitle}</p>
        <div className="contact-scenes">
          {contact.scenes.map((scene, i) => (
            <span className="contact-scene-tag" key={i}>
              {scene}
            </span>
          ))}
        </div>
        <div className="contact-cards">
          {contact.cards.map((card, i) => (
            <a className="contact-card" key={i} href={card.href}>
              <div className="contact-card-label">{card.label}</div>
              <div className="contact-card-value">{card.value}</div>
            </a>
          ))}
        </div>
        <div className="contact-qrcodes">
          {contact.qrCodes.map((qr, i) => (
            <div className="contact-qr-item" key={i}>
              <img className="contact-qr-img" src={qr.image} alt={qr.alt} />
              <div className="contact-qr-label">{qr.label}</div>
            </div>
          ))}
        </div>
        <div className="contact-footer">{contact.copyright}</div>
      </div>
    </section>
  );
}

/* ─── Floating WeChat QR ─── */
function FloatingQR() {
  const [open, setOpen] = useState(false);
  const qr = contact.qrCodes[0];
  if (!qr) return null;

  return (
    <div className="floating-qr">
      {open && (
        <div className="floating-qr-popup">
          <img src={qr.image} alt={qr.alt} />
          <p>扫码加微信</p>
        </div>
      )}
      <button
        className="floating-qr-btn"
        onClick={() => setOpen(!open)}
        aria-label="微信联系"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.5 11C9.32843 11 10 10.3284 10 9.5C10 8.67157 9.32843 8 8.5 8C7.67157 8 7 8.67157 7 9.5C7 10.3284 7.67157 11 8.5 11Z" fill="currentColor"/>
          <path d="M14.5 11C15.3284 11 16 10.3284 16 9.5C16 8.67157 15.3284 8 14.5 8C13.6716 8 13 8.67157 13 9.5C13 10.3284 13.6716 11 14.5 11Z" fill="currentColor"/>
          <path d="M9 16C9 16 10 17 12 17C14 17 15 16 15 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M12 2C6.48 2 2 5.92 2 10.5C2 13.08 3.22 15.37 5.15 16.97L4 21L8.35 19.15C9.56 19.57 10.83 19.75 12 19.75C17.52 19.75 22 15.83 22 11.25C22 6.08 17.52 2 12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

/* ─── App ─── */
function App() {
  return (
    <main>
      <div style={{ position: "relative", overflow: "hidden" }}>
        <SplashCursor
          SIM_RESOLUTION={128}
          DYE_RESOLUTION={1440}
          DENSITY_DISSIPATION={3.5}
          VELOCITY_DISSIPATION={2}
          PRESSURE={0.1}
          PRESSURE_ITERATIONS={20}
          CURL={3}
          SPLAT_RADIUS={0.2}
          SPLAT_FORCE={6000}
          SHADING={true}
          COLOR_UPDATE_SPEED={10}
          RAINBOW_MODE={false}
          COLOR="#1A8A7A"
          TRANSPARENT={true}
        />
        <Hero />
      </div>
      <WhatIDo />
      <Projects />
      <About />
      <Contact />
      <FloatingQR />
    </main>
  );
}

export default App;
