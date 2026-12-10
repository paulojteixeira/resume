import { usePrefersReducedMotion, useScrollY } from '../hooks/motion';

const rowA = 'JAVA · SPRING BOOT · ANGULAR · REACT · NEXT.JS · NESTJS · PYTHON · .NET · KAFKA · RABBITMQ · ';
const rowB = 'LLMs · RAG · AIOPS · PLAYWRIGHT · CYPRESS · DATADOG · GRAFANA · AZURE · AWS · GCP · ';

export default function Marquee() {
  const reduced = usePrefersReducedMotion();
  const y = useScrollY(reduced);
  return (
    <section className="band" aria-hidden="true">
      <div className="marquee" style={{ transform: `translate3d(${-120 - y * 0.25}px, 0, 0)` }}>{rowA.repeat(3)}</div>
      <div className="marquee marquee--outline" style={{ transform: `translate3d(${-900 + y * 0.25}px, 0, 0)` }}>{rowB.repeat(3)}</div>
    </section>
  );
}
