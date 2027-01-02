import photo from '../assets/images/profile/hero.jpeg'

function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>Jasir A</h1>
        <h2>Software Engineer | Full Stack Developer</h2>
        <p>I build web applications, REST APIs and real-time dashboards.</p>
        <div className="buttons">
          <a className="btn" href="#projects">View Projects</a>
          <a className="btn outline" href="/Jasir-A-CV.pdf" download>Download Resume</a>
          <a className="btn outline" href="#contact">Contact Me</a>
        </div>
      </div>
      <img src={photo} alt="Portrait of Jasir A" />
    </section>
  )
}

export default Hero