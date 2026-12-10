import { Link } from 'react-router-dom';
import { closing, profile } from '../data/cv';

const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappMessage)}`;

function WhatsAppButton() {
  return (
    <a className="btn btn--primary" href={whatsappUrl} target="_blank" rel="noreferrer">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      </svg>
      Chamar no WhatsApp →
    </a>
  );
}

export function Footer() {
  return (
    <footer id="contato" className="footer">
      <div className="wrap">
        <p className="label" style={{ color: 'var(--accent-soft)' }}>06 / Contato</p>
        <h2 className="footer__title">{closing}</h2>
        <div className="hero__ctas">
          <WhatsAppButton />
          <a className="btn btn--ghost" href={`mailto:${profile.email}`}>Mandar e-mail</a>
          <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/paulojbteixeira ↗</a>
          {profile.github && <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
        </div>
        <p className="footer__email">WhatsApp {profile.whatsappDisplay} · {profile.email}</p>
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
          <WhatsAppButton />
          <a className="btn btn--ghost" href={`mailto:${profile.email}`}>Mandar e-mail</a>
          <Link className="btn btn--ghost" to="/">Ver currículo completo</Link>
        </div>
      </div>
    </footer>
  );
}
