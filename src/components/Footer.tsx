import { Link } from 'react-router-dom';
import { closing, profile } from '../data/cv';

export function Footer() {
  return (
    <footer id="contato" className="footer">
      <div className="wrap">
        <p className="label" style={{ color: 'var(--accent-soft)' }}>06 / Contato</p>
        <h2 className="footer__title">{closing}</h2>
        <div className="hero__ctas">
          <a className="btn btn--primary" href={`mailto:${profile.email}`}>Mandar mensagem →</a>
          <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/paulojbteixeira ↗</a>
          {profile.github && <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
        </div>
        <p className="footer__email">{profile.email}</p>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="mono">feito com React · deploy na Vercel</span>
        </div>
      </div>
    </footer>
  );
}

export function CompactFooter() {
  return (
    <footer className="footer footer--compact">
      <div className="wrap footer__row">
        <h2>{closing}</h2>
        <div className="hero__ctas" style={{ marginTop: 0 }}>
          <a className="btn btn--primary" href={`mailto:${profile.email}`}>Mandar mensagem →</a>
          <Link className="btn btn--ghost" to="/">Ver currículo completo</Link>
        </div>
      </div>
    </footer>
  );
}
