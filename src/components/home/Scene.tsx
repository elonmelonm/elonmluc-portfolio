import type { ReactNode } from 'react';

interface SceneProps {
  id: string;
  fond: 'jour' | 'nuit';
  titre?: string; // id du titre visible
  label?: string; // à défaut de titre visible
  children: ReactNode;
}

// Une section plein écran de l'accueil. lib/scenes.ts anime .scene, .vue et .in : leurs classes ne changent jamais ici.
export default function Scene({ id, fond, titre, label, children }: SceneProps) {
  return (
    <section className={`scene ${fond}`} id={id} aria-labelledby={titre} aria-label={label}>
      <div className="vue"><div className="in">{children}</div></div>
    </section>
  );
}
