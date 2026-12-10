import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Shot from '../components/Shot';
import { Footer } from '../components/Footer';
import { about, clients, education, jobs, projects, stack } from '../data/cv';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <section className="clients" aria-label="Clientes">
          <div className="wrap clients__inner">
            <p className="clients__label">PROJETOS PARA</p>
            <ul className="clients__list">{clients.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        <section id="sobre" className="section">
          <div className="wrap about">
            <div className="about__head">
              <p className="label">01 / Sobre</p>
              <h2 className="h2">Do legado à IA, de ponta a ponta.</h2>
            </div>
            <div className="about__body">{about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
          </div>
        </section>

        <section id="stack" className="section">
          <div className="wrap">
            <p className="label">02 / Stack</p>
            <h2 className="h2">Ferramentas que uso em produção</h2>
            <div className="grid grid--320">
              {stack.map((g) => (
                <div key={g.title} className={`card${g.dark ? ' card--dark' : ''}`}>
                  <h3>{g.title}</h3>
                  <div className="tags">{g.items.map((i) => <span key={i} className={`chip${g.dark ? ' chip--dark' : ''}`}>{i}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Marquee />

        <section id="experiencia" className="section">
          <div className="wrap">
            <p className="label">03 / Experiência</p>
            <h2 className="h2" style={{ marginBottom: 32 }}>Onde trabalhei</h2>
            {jobs.map((j) => (
              <article key={j.company + j.period} className="job">
                <div className="job__meta"><p className="job__date">{j.period}</p><p className="job__co">{j.company}</p></div>
                <div className="job__body">
                  <h3 className="job__title">{j.title}</h3>
                  <ul>{j.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  <div className="tags">{j.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projetos" className="section">
          <div className="wrap">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
              <div><p className="label">04 / Projetos</p><h2 className="h2">No ar</h2></div>
              <Link to="/projetos" style={{ fontWeight: 600, fontSize: 15, padding: '12px 0' }}>Ver todos os projetos →</Link>
            </div>
            <div className="grid grid--260">
              {projects.map((p) => (
                <a key={p.slug} className="pcard" href={p.url} target="_blank" rel="noreferrer">
                  <Shot project={p} />
                  <div className="pcard__body"><p className="pcard__host">{p.host.split('/')[0]}</p><h3 className="pcard__name">{p.name}</h3></div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="formacao" className="section">
          <div className="wrap">
            <p className="label">05 / Formação e idiomas</p>
            <div className="grid grid--320" style={{ marginTop: 24 }}>
              {education.map((e) => (
                <div key={e.title} className="card">
                  <p className="card__meta">{e.meta}</p>
                  <h3 className="card__title">{e.title}</h3>
                  <p className="card__sub">{e.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
