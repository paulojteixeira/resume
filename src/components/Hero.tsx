import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { profile, stats } from '../data/cv';
import { usePrefersReducedMotion, useScrollY } from '../hooks/motion';

const cubeFaces = [
  ['01 / back-end', 'Java'],
  ['02 / front-end', 'React'],
  ['03 / front-end', 'Angular'],
  ['04 / back-end', 'NestJS'],
  ['05 / dados', 'Python'],
  ['06 / ia', 'RAG'],
];

const snippets = [
  { text: '@SpringBootApplication', left: '4%', top: '6%' },
  { text: 'await NestFactory.create(AppModule)', left: '46%', top: '4%' },
  { text: 'rag.retrieve(context, k=5)', left: '70%', top: '88%' },
  { text: 'SELECT * FROM faturas WHERE pendente = 1', left: '6%', top: '92%' },
  { text: 'ng build --configuration production', left: '40%', top: '96%' },
];

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const y = useScrollY(reduced);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <section id="topo" className="hero" onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
      <div className="hero__dots" aria-hidden="true" style={{ transform: `translate3d(0, ${y * 0.45}px, 0)` }} />
      <div className="hero__code" aria-hidden="true" style={{ transform: `translate3d(0, ${y * 0.28}px, 0)` }}>
        {snippets.map((s) => (
          <span key={s.text} style={{ left: s.left, top: s.top }}>{s.text}</span>
        ))}
      </div>

      <div className="wrap hero__inner" style={{ transform: `translate3d(0, ${y * 0.12}px, 0)` }}>
        <div className="hero__text">
          <p className="hero__kicker">&gt; {profile.role}</p>
          <h1 className="hero__title">{profile.name}</h1>
          <p className="hero__lead">{profile.summary}</p>
          <div className="hero__ctas">
            <Link className="btn btn--primary" to="/projetos">Ver projetos</Link>
            <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            {profile.github && <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
          </div>
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
            ))}
          </dl>
        </div>

        <div className="scene-wrap" aria-hidden="true">
          <div className="scene" style={{ transform: `rotateX(${-tilt.y * 16}deg) rotateY(${tilt.x * 22}deg)` }}>
            <div className="ring" />
            <div className="ring ring--inner" />
            <div className="cube">
              {cubeFaces.map(([label, name], i) => (
                <div key={name} className={`face f${i + 1}`}><span>{label}</span><strong>{name}</strong></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
