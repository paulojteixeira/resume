import { Link } from 'react-router-dom';
import { profile } from '../data/cv';

type Props = { active?: 'home' | 'projetos' };

export default function Nav({ active = 'home' }: Props) {
  return (
    <header className="nav">
      <nav className="wrap nav__inner" aria-label="Principal">
        <Link to="/" className="nav__brand mono">&lt;paulo.teixeira /&gt;</Link>
        <div className="nav__links">
          <Link className="nav__link" to="/#sobre">Sobre</Link>
          <Link className="nav__link" to="/#stack">Stack</Link>
          <Link className="nav__link" to="/#experiencia">Experiência</Link>
          <Link className={`nav__link${active === 'projetos' ? ' is-active' : ''}`} to="/projetos" aria-current={active === 'projetos' ? 'page' : undefined}>Projetos</Link>
          <Link className="nav__link" to="/#contato">Contato</Link>
          <a className="btn btn--light" href={profile.cvPdf} download>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></svg>
            Baixar CV (PDF)
          </a>
        </div>
      </nav>
    </header>
  );
}
