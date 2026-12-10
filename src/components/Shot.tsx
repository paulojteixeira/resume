import type { Project } from '../data/cv';

/** Print do site, ou um espaço reservado enquanto o print não existe. */
export default function Shot({ project }: { project: Project }) {
  if (project.image) {
    return <img className="shot-img" src={project.image} alt={`Página inicial do site ${project.name}`} loading="lazy" />;
  }
  return <div className="shot-empty" style={{ background: project.tint }}>Print em breve</div>;
}
