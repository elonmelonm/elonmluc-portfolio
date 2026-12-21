// Un tracé étiré à la taille de son conteneur ; le contour garde la même épaisseur.
export default function Nuage({ trace, className = '' }: { trace: { h: number; d: string }; className?: string }) {
  return (
    <svg className={`n ${className}`} viewBox={`0 0 1000 ${trace.h}`} preserveAspectRatio="none" aria-hidden="true">
      <path className="fd" d={trace.d} />
    </svg>
  );
}
