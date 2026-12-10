import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import Shot from '../components/Shot';
import { CompactFooter } from '../components/Footer';
import { internalProjects, projects } from '../data/cv';
import { usePrefersReducedMotion, useScrollY } from '../hooks/motion';

export default function Projects() {
  const reduced = usePrefersReducedMotion();
  const y = useScrollY(reduced);

  useEffect(() => {
    document.title = 'Projetos — Paulo Teixeira';
    return () => { document.title = 'Paulo Teixeira — Desenvolvedor Full Stack Sênior'; };
  }, []);

  return (
    <>
      <Nav active="projetos" />
      <main>
        <section className="phero">
          <div className="hero__dots" aria-hidden="true" style={{ top: -200, bottom: -200, transform: `translate3d(0, ${y * 0.45}px, 0)` }} />
          <div className="phero__word" aria-hidden="true" style={{ transform: `translate3d(${-y * 0.6}px, ${y * 0.3}px, 0)` }}>PROJETOS</div>
          <div className="wrap" style={{ position: 'relative', transform: `translate3d(0, ${y * 0.15}px, 0)` }}>
            <Link className="phero__back" to="/">← Voltar ao currículo</Link>
            <p className="hero__kicker" style={{ marginTop: 24 }}>&gt; ls ./projetos --publicos</p>
            <h1 className="phero__title">Projetos</h1>
            <p className="phero__lead">Sites e plataformas públicas em que trabalhei. A maior parte da minha carreira foi em sistemas internos de grandes empresas, listados mais abaixo.</p>
          </div>
        </section>

        <section className="wrap" style={{ paddingTop: 24 }}>
          {projects.map((p, i) => (
            <article key={p.slug} className={`proj${i % 2 ? ' proj--rev' : ''}`}>
              <div className="stage">
                <div className="shot">
                  <div className="bar"><div className="dots" aria-hidden="true"><span /><span /><span /></div><div className="url">{p.host}</div></div>
                  <Shot project={p} />
                </div>
              </div>
              <div className="info">
                <p className="info__num">{String(i + 1).padStart(2, '0')} · {p.category}</p>
                <h2 className="info__title">{p.name}</h2>
                <p className="info__desc">{p.description}</p>
                <ul className="facts">{p.facts.map((f) => <li key={f.label}><b>{f.label}</b><span>{f.value}</span></li>)}</ul>
                <div className="tags">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                <a className="btn btn--dark" href={p.url} target="_blank" rel="noreferrer">Visitar site ↗</a>
              </div>
            </article>
          ))}
        </section>

        <section className="section">
          <div className="wrap">
            <p className="label">Sistemas internos</p>
            <h2 className="h2">Por trás do login</h2>
            <p style={{ margin: '12px 0 0', maxWidth: 640, fontSize: 17, lineHeight: 1.6, color: 'var(--muted)' }}>Projetos corporativos sem acesso público, descritos sem expor dados dos clientes.</p>
            <div className="grid grid--320">
              {internalProjects.map((p) => (
                <div key={p.title} className="card card--info">
                  <p className="card__meta">{p.meta}</p>
                  <h3>{p.title}</h3>
                  <p>{p.text}{p.link && <> <a href={p.link} target="_blank" rel="noreferrer">inovatorio.org ↗</a></>}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <CompactFooter />
    </>
  );
}
