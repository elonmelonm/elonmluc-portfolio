// Icônes du site public, regroupées dans public/sprite.svg (« t- » : technologies, « i- » : interface).
export default function Icon({ name, className = 'ic' }: { name: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`/sprite.svg#${name}`} />
    </svg>
  );
}
