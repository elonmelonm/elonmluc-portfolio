// Une section de l'accueil demandée par un lien « /#parcours » : Layout la réclame, Home s'y rend.
export interface SectionDetail {
  id: string;
  behavior: ScrollBehavior;
}

const NOM = 'aller-section';

export const demanderSection = (id: string, behavior: ScrollBehavior) =>
  window.dispatchEvent(new CustomEvent<SectionDetail>(NOM, { detail: { id, behavior } }));

export function onSection(suite: (detail: SectionDetail) => void) {
  const ecoute = (e: Event) => suite((e as CustomEvent<SectionDetail>).detail);
  window.addEventListener(NOM, ecoute);
  return () => window.removeEventListener(NOM, ecoute);
}
