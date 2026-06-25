import { site, hero, whatido, projects, awards, practice, about, contact } from "./data/content";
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
  return (
    <section className="hero" id="home">
      <div className="hero-bg" style={{ backgroundImage: `url(${hero.videoSrc})` }} />
      <div className="hero-fallback" />

      <nav className="hero-nav container">
        <a className="hero-brand" href="#home">
          {site.brand}
        </a>
        <div className="hero-links">
          {site.navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="hero-cta" href={site.cta.href}>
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
            <article className="whatido-card" key={i}>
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
function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <p className="kicker">{projects.kicker}</p>
        <h2 className="section-title">{projects.title}</h2>
        <div className="project-grid">
          {projects.items.map((item, i) => (
            <article className="project-card" key={i}>
              <div className="img-placeholder project-bg">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="project-info">
                <div className="project-tag">{item.tag}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Awards ─── */
function Awards() {
  return (
    <section className="section awards-section" id="awards">
      <div className="container">
        <p className="kicker">{awards.kicker}</p>
        <h2 className="section-title">{awards.title}</h2>
        <table className="awards-table">
          <tbody>
            {awards.rows.map((row, i) => (
              <tr key={i}>
                <td className="awards-year">{row.year}</td>
                <td className="awards-event">{row.event}</td>
                <td className="awards-result">{row.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ─── Practice ─── */
function Practice() {
  return (
    <section className="section" id="practice">
      <div className="container">
        <p className="kicker">{practice.kicker}</p>
        <h2 className="section-title">{practice.title}</h2>
        <div className="practice-list">
          {practice.items.map((item, i) => (
            <div className="practice-item" key={i}>
              <span className="practice-year">{item.year}</span>
              <span className="practice-dot" />
              <span className="practice-project">{item.project}</span>
            </div>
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
        <p className="about-name">{about.subtitle}</p>
        <div className="about-layout">
          <div className="about-portrait">
            <img src={about.image} alt="刘舒扬" />
          </div>
          <div className="about-story">
            {[story.root, story.turn, story.give].map((chapter, i) => (
              <div className="about-chapter" key={i}>
                <span className="about-chapter-label">{chapter.label}<span className="about-chapter-en">{chapter.en}</span></span>
                <div className="about-chapter-text">
                  {chapter.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="credentials-strip">
          {about.credentials.map((cred, i) => (
            <div className="credential-badge" key={i}>
              <span className="credential-title">{cred.title}</span>
              <span className="credential-org">{cred.org}</span>
            </div>
          ))}
        </div>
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
      <Awards />
      <Practice />
      <About />
      <Contact />
    </main>
  );
}

export default App;
