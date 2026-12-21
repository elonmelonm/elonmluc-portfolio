# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Recruteurs et entreprises qui évaluent Elonm Luc Akakpo pour un poste (CDI ou salarié).
- Clients freelance (PME, startups) qui cherchent quelqu'un pour livrer un site ou une app.

Les deux veulent vite savoir : qu'a-t-il livré, avec quoi, et comment le contacter.

## Product Purpose
Portfolio personnel bilingue (FR/EN) d'un développeur full stack basé à Cotonou, Bénin. Succès = un recruteur ou un client ouvre une étude de cas, télécharge le CV ou prend contact.

## Positioning
Un seul développeur qui conçoit l'interface (Figma) et livre à la fois le web (React/Next.js) et le mobile (React Native/Expo).

## Capabilities and Constraints
- Stack : Vite + React 18 + TypeScript, Tailwind CSS 3, Framer Motion, react-router, i18next (FR/EN), Supabase (projets, expériences, CV), admin protégé.
- Site public en thème unique (noir, blanc, rouge) ; thème clair/sombre conservé dans l'admin.
- Pages (à conserver) : Accueil, À propos, Projets, Compétences, Parcours, Contact. Le menu montre Projets, Parcours et Contact ; les autres pages sont liées depuis l'accueil et le pied de page.
- Contenu et textes FR/EN actuels à conserver.
- Design (décembre 2026) : accueil en scènes plein écran animées au défilement (`src/lib/scenes.ts`), page des projets avec filtres. Rouge pour le nom, l'action et l'état actif ; bleu uniquement pour le poste principal actuel. Polices Anton et Instrument Sans.
- Nom, textes courts et captures des projets connus : `src/data/projets.ts`. Un projet ajouté dans l'admin sans fiche s'affiche avec ses propres textes.
- Domaine de production : lucakakpo.com (Vercel).

## Evidence on Hand
- Photo : `src/assets/elonm-luc-akakpo.png` (aussi utilisée comme image OG).
- Captures de projets : `src/assets/projetsImg/` (DEVLAB 2025, Hackathon IA 2025, The French Tototte, budget, e-learning, etc.).
- CV FR/EN géré depuis l'admin.
- Expériences et projets stockés dans Supabase.
- Aucun témoignage client ni métrique de résultat : ne pas en inventer.

## Product Principles
1. Le travail livré passe avant la présentation de soi.
2. Chaque projet dit le rôle réel et ce qui a été livré. Pas de stack ni d'infrastructure par projet en production (sécurité) : les technologies s'affichent globalement (page Compétences).
3. Le contact est toujours à un clic.
4. FR et EN ont la même qualité.
