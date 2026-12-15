import Pipeline from "@/components/Pipeline";
import { education, experience, person, projects, skills, smaller } from "@/content";

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>

      <header className="wrap bar">
        <a href="#" style={{ textDecoration: "none", fontWeight: 700 }}>
          {person.name}
        </a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="wrap hero" aria-labelledby="name">
          <h1 id="name">{person.name}</h1>
          <p className="intro">{person.intro}</p>

          <ul className="tree" aria-label="Projects">
            {projects.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`}>
                  <span className="n">{p.name}</span>
                  <span className="l">{p.line}</span>
                </a>
              </li>
            ))}
          </ul>

          <p className="looking">
            {person.looking} <a href={`mailto:${person.email}`}>{person.email}</a>
          </p>
        </section>

        <div id="work">
          {projects.map((p, i) => (
            <article key={p.id} id={p.id} className="wrap project" aria-labelledby={`${p.id}-name`}>
              <div className="project-top">
                <h2 id={`${p.id}-name`}>{p.name}</h2>
                <span className="status">{p.status}</span>
              </div>
              <p className="line">{p.line}</p>

              <div className="project-body">
                <div>
                  <p>{p.about}</p>
                  {p.links.length > 0 && (
                    <div className="links">
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                <ul className="stack" aria-label={`${p.name} is built with`}>
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              <Pipeline id={p.id} stages={p.stages} start={p.start} hint={i === 0} />
            </article>
          ))}
        </div>

        <section className="wrap block" aria-labelledby="smaller">
          <h2 id="smaller">Also built</h2>
          <ul className="rows">
            {smaller.map((s) => (
              <li key={s.name}>
                <span className="name">
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.name}
                    </a>
                  ) : (
                    s.name
                  )}
                </span>
                <span>{s.what}</span>
                <span className="tools">{s.tools}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="wrap block" aria-labelledby="about-h">
          <h2 id="about-h">About</h2>
          <div className="about">
            <div>
              <p>
                I studied data science, then found that the part I enjoy most is everything that happens after the
                notebook: getting a model behind an API, running it on a queue, and keeping it fast and safe when
                real people use it.
              </p>
              <p>
                Most of my projects start with a model or a data problem and end as a working product, like face
                search for event photos or a floor plan you can walk through in VR.
              </p>
              <dl style={{ marginTop: "2rem" }}>
                <dt>Experience</dt>
                <dd>
                  {experience.role}, {experience.org}, {experience.when}. {experience.what}
                </dd>
                <dt>Education</dt>
                <dd>
                  {education.degree}, {education.school}, {education.years}. {education.grade}.
                </dd>
              </dl>
            </div>
            <dl>
              {skills.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Let&apos;s talk about a role.</h2>
          <a className="mail" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <div className="elsewhere">
            <a href={person.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={person.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <p className="foot">Built with Next.js in Mumbai.</p>
        </div>
      </footer>
    </>
  );
}
