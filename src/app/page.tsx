import Image from "next/image";

const skills = [
  { number: "01", name: "Desarrollo web", detail: "React · Next.js" },
  { number: "02", name: "Interfaces responsive", detail: "Web para móvil y escritorio" },
  { number: "03", name: "Sistemas de escritorio", detail: "Pantallas claras · flujos simples" },
  { number: "04", name: "Diseño de interfaces", detail: "Componentes · paneles · formularios" },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Carolina Gutiérrez, inicio">
          CG<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#proyectos">Lo que hago</a>
          <a href="#formacion">Formación</a>
          <a className="nav-contact" href="#contacto">
            Hablemos <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Estudiante · creando en digital</p>
            <h1>
              Carolina
              <br />
              <span>Gutiérrez.</span>
            </h1>
            <p className="hero-role">Estudiante de Ingeniería de Sistemas</p>
            <p className="hero-intro">
              Curso el cuarto semestre en la Universidad del Valle. Creo páginas con
              React y Next.js, y desarrollo interfaces para sistemas de escritorio.
            </p>
            <div className="hero-tags" aria-label="Áreas principales">
              <span>React</span>
              <span>Next.js</span>
              <span>Sistemas de escritorio</span>
            </div>
            <div className="hero-actions">
              <a className="button button-dark" href="#proyectos">
                Mira lo que hago <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="mailto:evacarla740@gmail.com">
                Escríbeme <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>Aprendiendo, probando y construyendo.</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <Image
                className="portrait"
                src="/carolina-portrait.jpg"
                alt="Retrato de Carolina Gutiérrez"
                width={530}
                height={530}
                priority
                sizes="(max-width: 760px) 76vw, 36vw"
              />
            </div>
            <div className="portrait-caption">
              <span className="caption-mark" aria-hidden="true">✳</span>
              <span>Ideas que conectan<br />personas y tecnología</span>
            </div>
            <span className="visual-index" aria-hidden="true">01 / 04</span>
          </div>
          <span className="hero-stamp" aria-hidden="true">APRENDER · DISEÑAR · PROGRAMAR</span>
        </section>

        <section className="intro-section" id="sobre-mi">
          <div className="section-wrap intro-grid">
            <div>
              <p className="eyebrow section-eyebrow">01 — Sobre mí</p>
              <h2>Estoy aprendiendo<br />a crear cosas <em>útiles.</em></h2>
            </div>
            <div className="intro-copy">
              <p>
                Soy estudiante de Ingeniería de Sistemas y actualmente curso el cuarto
                semestre. Me gusta llevar lo que aprendo a proyectos web y a interfaces
                para sistemas de escritorio.
              </p>
              <p>
                Disfruto ordenar ideas, pensar en cómo las personas usarán un sistema y
                convertir una necesidad en una experiencia clara y sencilla.
              </p>
              <a className="text-link" href="#contacto">
                Conversemos <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="project-section section-wrap" id="proyectos">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">02 — Desarrollo</p>
              <h2>Lo que estoy creando</h2>
            </div>
            <p className="heading-aside">Práctica personal y académica,<br />con enfoque en personas.</p>
          </div>

          <div className="project-grid">
            <article className="project-card">
              <div className="project-preview web-preview" aria-hidden="true">
                <div className="browser-bar">
                  <span /><span /><span />
                  <div className="browser-address">mi-sitio.dev</div>
                </div>
                <div className="web-demo">
                  <div className="web-demo-nav"><b>estudio.</b><span>Inicio　 Proyectos　 Contacto</span></div>
                  <div className="web-demo-copy">
                    <span className="demo-kicker">DISEÑO · IDEAS · WEB</span>
                    <b>Una web para<br />tu próxima idea.</b>
                    <i>Explora algo hecho con intención.</i>
                    <span className="demo-button">Conocer más　↗</span>
                  </div>
                  <div className="web-demo-shape" />
                </div>
                <span className="preview-label">VISTA DE EJEMPLO</span>
              </div>
              <div className="project-info">
                <div className="project-title-line">
                  <span className="project-number">01</span>
                  <span className="project-type">DESARROLLO WEB</span>
                </div>
                <h3>Páginas con React y Next.js</h3>
                <p>
                  Diseño y desarrollo páginas web actuales, organizadas y adaptables
                  a diferentes tamaños de pantalla.
                </p>
                <div className="project-tags"><span>React</span><span>Next.js</span><span>Responsive</span></div>
              </div>
            </article>

            <article className="project-card">
              <div className="project-preview desktop-preview" aria-hidden="true">
                <div className="desktop-window">
                  <div className="desktop-titlebar">
                    <span className="window-lights"><i /><i /><i /></span>
                    <span>Panel de gestión</span>
                    <span className="window-avatar">CG</span>
                  </div>
                  <div className="desktop-layout">
                    <div className="desktop-sidebar">
                      <b>◈　 Mi sistema</b>
                      <span className="sidebar-selected">▦　 Resumen</span>
                      <span>▤　 Registros</span>
                      <span>⚙　 Ajustes</span>
                    </div>
                    <div className="desktop-content">
                      <span className="desktop-greeting">PANEL DE CONTROL</span>
                      <b className="desktop-heading">Resumen</b>
                      <div className="desktop-stats">
                        <div><i>ELEMENTO A</i><b>Información</b><span>Actualizado hoy</span></div>
                        <div><i>ELEMENTO B</i><b>Organizada</b><span>Vista general</span></div>
                      </div>
                      <div className="desktop-table">
                        <span>ACTIVIDAD RECIENTE</span><i /><i /><i />
                      </div>
                    </div>
                  </div>
                </div>
                <span className="preview-label">INTERFAZ DE ESCRITORIO</span>
              </div>
              <div className="project-info">
                <div className="project-title-line">
                  <span className="project-number">02</span>
                  <span className="project-type">SISTEMAS</span>
                </div>
                <h3>Sistemas para escritorio</h3>
                <p>
                  Me enfoco en interfaces de escritorio con navegación clara,
                  información organizada y flujos sencillos de usar.
                </p>
                <div className="project-tags"><span>Paneles</span><span>Formularios</span><span>Experiencia de usuario</span></div>
              </div>
            </article>
          </div>
          <p className="projects-note">
            Las vistas son demostraciones visuales de mi enfoque; iré agregando aquí
            proyectos propios a medida que los publique.
          </p>
        </section>

        <section className="skills-section">
          <div className="section-wrap skills-grid">
            <div>
              <p className="eyebrow section-eyebrow">03 — Habilidades</p>
              <h2>Tecnología con<br /><em>intención.</em></h2>
              <p className="skills-description">
                Mis áreas actuales de práctica. Sigo aprendiendo y ampliando mis
                herramientas en cada proyecto.
              </p>
            </div>
            <div className="skill-list">
              {skills.map((skill) => (
                <div className="skill-item" key={skill.number}>
                  <span className="skill-index">{skill.number}</span>
                  <span>{skill.name}</span>
                  <span className="skill-detail">{skill.detail}</span>
                </div>
              ))}
              <div className="language-row">
                <span className="language-label">Idiomas</span>
                <div className="language-tags">
                  <span>Español · Nativo</span>
                  <span>Quechua · Nativo</span>
                  <span>Inglés · Intermedio</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="education-section section-wrap" id="formacion">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">04 — Formación</p>
              <h2>En construcción.</h2>
            </div>
            <p className="heading-aside">Cada semestre suma<br />una nueva herramienta.</p>
          </div>
          <div className="education-list">
            <article className="education-item current-education">
              <span className="education-years">EN CURSO</span>
              <div>
                <h3>Universidad del Valle</h3>
                <p>Ingeniería en Sistemas Informáticos · 4.º semestre</p>
              </div>
              <span className="education-type">Universitaria</span>
            </article>
            <article className="education-item">
              <span className="education-years">FORMACIÓN PREVIA</span>
              <div>
                <h3>San Juanillo</h3>
                <p>Educación secundaria</p>
              </div>
              <span className="education-type">Secundaria</span>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="section-wrap contact-inner">
            <p className="eyebrow contact-eyebrow">¿Hablamos de una idea?</p>
            <h2>Siempre hay algo<br /><em>nuevo que aprender.</em></h2>
            <a className="contact-email" href="mailto:evacarla740@gmail.com">
              evacarla740@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-meta">
              <a href="tel:72826084">72826084</a>
              <span>Capinota · esquina Mojotoro</span>
              <span>Nadar · piano · bailar</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-mark" href="#inicio">CG<span>.</span></a>
        <span>Carolina Gutiérrez · Estudiante de Ingeniería de Sistemas</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </>
  );
}
