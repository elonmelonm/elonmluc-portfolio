import SiteNav from './SiteNav';

// En-tête des pages intérieures (l'accueil et la page des projets placent eux-mêmes leur menu).
export default function Header() {
  return (
    <header>
      <SiteNav
        className="-mx-3 flex items-center gap-1 py-3.5 text-[0.95rem] font-semibold md:gap-3 md:text-base [&>*:first-child]:mr-auto [&>*:first-child]:text-lg
          [&>*]:inline-flex [&>*]:min-h-11 [&>*]:items-center [&>*]:rounded [&>*]:px-1.5 md:[&>*]:px-3 [&>*]:underline-offset-[6px] hover:[&>*]:underline focus-visible:[&>*]:outline focus-visible:[&>*]:outline-[3px]"
      />
    </header>
  );
}
