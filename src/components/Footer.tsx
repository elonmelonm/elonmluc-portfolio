import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const lien = 'inline-flex min-h-11 items-center rounded underline-offset-[6px] hover:underline focus-ring';
  const externe = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <footer className="site nuit">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-rule px-5 py-6 md:px-[5vw] xl:px-[72px]">
        <span className="text-[0.95rem] text-muted">© {new Date().getFullYear()} Elonm Luc Akakpo</span>
        <div className="flex flex-wrap gap-x-6 text-[0.95rem] font-semibold">
          <Link to="/about" className={lien}>{t('site.nav.about')}</Link>
          <Link to="/services" className={lien}>{t('site.nav.services')}</Link>
          <Link to="/skills" className={lien}>{t('site.nav.skills')}</Link>
          <Link to="/journey" className={lien}>{t('site.nav.journey')}</Link>
          <Link to="/contact" className={lien}>{t('site.nav.contact')}</Link>
          <a href="https://github.com/elonmelonm" {...externe} className={lien}>GitHub</a>
          <a href="https://linkedin.com/in/luc-elonm-akakpo/" {...externe} className={lien}>LinkedIn</a>
          <button type="button" onClick={() => window.dispatchEvent(new Event('open-terminal'))} aria-controls="terminal" className={lien}>{t('terminal.title')}</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
