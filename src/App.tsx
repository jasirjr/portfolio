import type { ReactNode } from 'react'
import { skills, projects, experience, education, links } from './data/content'

// Finds an image by name, whatever its ending (.jpg, .jpeg, .png)
const files = import.meta.glob('./assets/images/**/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const img = (name: string) =>
  Object.entries(files).find(([path]) => path.includes(`/${name}.`))?.[1]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="card project">
      <div className="shots">
        {project.images.map((shot) => (
          <a key={shot.name} href={img(shot.name)} target="_blank" rel="noreferrer">
            <img src={img(shot.name)} alt={shot.alt} loading="lazy" />
          </a>
        ))}
      </div>
      <h3>{project.title}</h3>
      <p>{project.overview}</p>
      <h4>Key features</h4>
      <ul className="list">
        {project.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <h4>My contribution</h4>
      <p>{project.contribution}</p>
      <Tags items={project.tech} />
    </article>
  )
}

function App() {
  return (
    <>
      <nav>
        <a className="logo" href="#home">Jasir A</a>
        <div>
          {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>
          ))}
        </div>
      </nav>

      <main>
        <header id="home" className="split">
          <div>
            <h1>Jasir<span> A.</span></h1>
            <p className="role">Software Engineer | Full Stack Developer</p>
            <Tags items={['Web Applications', 'REST APIs', 'Real-Time Dashboards', 'Industrial Clients', 'Government Clients']} />
            <div className="buttons">
              <a className="btn" href="#projects">View Projects</a>
              <a className="btn outline" href="/Jasir-A-CV.pdf" download>Download Resume</a>
              <a className="btn outline" href="#contact">Contact Me</a>
            </div>
            <dl className="stats">
              <div><dt>1+</dt><dd>year of experience</dd></div>
              <div><dt>300+</dt><dd>energy meters on dashboards</dd></div>
              <div><dt>3</dt><dd>clients delivered for</dd></div>
            </dl>
          </div>
          <img className="portrait" src={img('hero')} alt="Portrait of Jasir A" />
        </header>

        <Section id="about" title="About Me">
          <div className="split reverse">
            <img className="portrait" src={img('about')} alt="Jasir A standing beside a white column" loading="lazy" />
            <div>
              {[
                { title: 'Experience', items: ['1+ Year', 'Full Stack Development', 'Testing', 'Docker', 'Linux Deployment'] },
                { title: 'Core Stack', items: ['React.js', 'Bun.js', 'PHP', 'MySQL'] },
                { title: 'Improving', items: ['TypeScript', 'Python', 'Prisma'] },
                { title: 'Learning', items: ['Grafana Loki', 'Grafana Alloy', 'Log Monitoring'] },
              ].map((g) => (
                <div className="about-row" key={g.title}>
                  <h3>{g.title}</h3>
                  <Tags items={g.items} />
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="grid">
            {skills.map((s) => (
              <div className="card" key={s.group}>
                <h3>{s.group}</h3>
                <Tags items={s.items} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Featured Projects">
          {projects.map((p) => <ProjectCard key={p.title} project={p} />)}
        </Section>

        <Section id="experience" title="Experience">
          <div className="card">
            <h3>Software Engineer · SPowerZ Solution Pvt. Ltd.</h3>
            <p>Tamil Nadu · August 2025 – January 2027</p>
            <ul className="list">
              {experience.map((e) => <li key={e}>{e}</li>)}
            </ul>
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="grid">
            {education.map((e) => (
              <div className="card" key={e.degree}>
                <h3>{e.degree}</h3>
                <p>{e.place}</p>
                <p>{e.years}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="resume" title="Resume">
          <div className="buttons">
            <a className="btn" href="/Jasir-A-CV.pdf" target="_blank" rel="noreferrer">View Resume</a>
            <a className="btn outline" href="/Jasir-A-CV.pdf" download>Download Resume</a>
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="contact">
            <p className="big">Let's build something<br />that works.</p>
            <p>Have a project or a question about my work? Send me a message.</p>
            <div className="contact-grid">
              <a className="card" href={`mailto:${links.email}`}>
                <span>Email</span><strong>{links.email}</strong>
              </a>
              <a className="card" href={links.linkedin} target="_blank" rel="noreferrer">
                <span>LinkedIn</span><strong>Connect with me ↗</strong>
              </a>
              <a className="card" href={links.github} target="_blank" rel="noreferrer">
                <span>GitHub</span><strong>@jasirjr ↗</strong>
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Jasir A</p>
        <p>
          <a href={links.linkedin}>LinkedIn</a> · <a href={links.github}>GitHub</a> · <a href={`mailto:${links.email}`}>Email</a>
        </p>
      </footer>
    </>
  )
}

export default App