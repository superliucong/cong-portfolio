export default function App() {
  const videoWorks = [
  {
    title: "Reflex 2/3",
    year: "2023",
    description:
      "Original compositions, interdisciplinary collaborations, and music-driven visual storytelling projects.",
    url: "https://www.youtube.com/watch?v=j5BQvrbY_zY&t=46s",
  },
  
    {
      title: "AI Visual Storytelling Cohort",
      year: "2025",
      description:
        "Exploring AI-assisted visual storytelling and media continuity.",
    },
  ];

  const audioWorks = [
    {
      title: "Concert and Media Works",
      year: "2023–2026",
      description:
        "Selected audio-based works including composition, production, and interdisciplinary sound projects.",
    },
    {
      title: "Educational Music Projects",
      year: "Ongoing",
      description:
        "Music, culture, and technology-based educational projects and recordings.",
    },
  ];

  const cvItems = [
    "Ph.D. in Music Composition",
    "University of Minnesota Twin Cities",
    "Composition / Interdisciplinary Practice",
  ];

  return (
    <div className="site">
      <div className="container">
        <header className="hero">
          <div>
            <p className="eyebrow">Portfolio / CV</p>
            <h1>Cong Liu</h1>
            <p className="intro">
              Composer, educator, and interdisciplinary artist. A minimalist
              portfolio focused on selected work, clarity, and structure.
            </p>
          </div>

          <div className="shapes">
  <div className="logo-c">C</div>
</div>
        </header>

        <main className="layout">
          <aside className="sidebar">
            <section>
              <h2>CV</h2>
              <ul className="cv-list">
                {cvItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2>Contact</h2>
              <p>Cong Liu</p>
              <p>congkt618@gmail.com</p>
              <p>Minneapolis / Saint Paul</p>
            </section>
          </aside>

          <section className="content">
            <div className="section-block">
              <h2 className="section-title">Video Works</h2>
              <div className="cards">
                {videoWorks.map((work) => (
                  <article className="card" key={work.title}>
                    <p className="year">{work.year}</p>
                    <h3>{work.title}</h3>
                    <p>{work.description}</p>
                    <a
  className="link-text"
  href={work.url}
  target="_blank"
  rel="noreferrer"
>
  View video →
</a>
                  </article>
                ))}
              </div>
            </div>

            <div className="section-block">
              <h2 className="section-title">Audio Works</h2>
              <div className="cards">
                {audioWorks.map((work) => (
                  <article className="card" key={work.title}>
                    <p className="year">{work.year}</p>
                    <h3>{work.title}</h3>
                    <p>{work.description}</p>
                    <span className="link-text">Listen →</span>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">Minimal / Black / White / Grey</footer>
      </div>
    </div>
  );
}